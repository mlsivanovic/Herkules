import { useCallback, useEffect, useRef, useState } from 'react'
import { recordHeartRate } from './db'
import { flushNativeHeartRate } from './flushHeartRate'
import {
  connectHeartRateDevice,
  isNativeApp,
  nativeHeartRateState,
  scanHeartRateDevices,
  stopHeartRateDevice,
  type HeartRateDevice,
  type NativeHeartRateState,
} from './herkulesHealth'
import { useT } from './i18n'

interface WebHeartRateCharacteristic extends EventTarget {
  value?: DataView
  startNotifications(): Promise<unknown>
}

interface WebHeartRateDevice extends EventTarget {
  gatt?: {
    connect(): Promise<{
      getPrimaryService(service: string): Promise<{
        getCharacteristic(name: string): Promise<WebHeartRateCharacteristic>
      }>
    }>
    disconnect(): void
  }
}

interface HeartRateBluetooth {
  requestDevice(options: { filters: { services: string[] }[] }): Promise<WebHeartRateDevice>
}

export type HeartRateStatus = 'idle' | 'scanning' | 'connecting' | 'connected' | 'failed' | 'lost'

export interface WorkoutHeartRateState {
  supported: boolean
  status: HeartRateStatus
  connected: boolean
  busy: boolean
  reading: number | null
  message: 'heartRate.noneFound' | 'heartRate.failed' | 'heartRate.lost' | 'heartRate.saveFailed' | null
  devices: HeartRateDevice[]
  onPrimaryAction(): void
  onSelectDevice(device: HeartRateDevice): void
  onCloseDevices(): void
}

/**
 * Single controller hook for heart-rate sensor state during an active workout.
 * Call once in the workout screen so native polling and BLE listeners never duplicate.
 */
export function useWorkoutHeartRate(sessionId: string): WorkoutHeartRateState {
  const { t } = useT()
  const native = isNativeApp()
  const bluetooth =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & { bluetooth?: HeartRateBluetooth }).bluetooth
      : undefined

  const [status, setStatus] = useState<HeartRateStatus>('idle')
  const [devices, setDevices] = useState<HeartRateDevice[]>([])
  const [reading, setReading] = useState<number | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const [scanEmpty, setScanEmpty] = useState(false)
  const alive = useRef(true)
  const webCleanup = useRef<(() => void) | null>(null)

  // Reset transient state if sessionId changes.
  useEffect(() => {
    setStatus('idle')
    setDevices([])
    setReading(null)
    setSaveFailed(false)
    setScanEmpty(false)
  }, [sessionId])

  // Native service owns the sensor connection across screen exits.
  useEffect(() => {
    if (!native || !sessionId) return
    alive.current = true
    void nativeHeartRateState()
      .then((state) => {
        if (!alive.current) return
        if (state.state === 'connecting' || state.state === 'connected' || state.state === 'lost') {
          setStatus(state.state)
        }
      })
      .catch(() => {})
    return () => {
      alive.current = false
      void flushNativeHeartRate(sessionId).catch(() => {})
    }
  }, [native, sessionId])

  const nativePolling =
    native && Boolean(sessionId) && (status === 'connecting' || status === 'connected' || status === 'lost')
  useEffect(() => {
    if (!nativePolling) return
    const timer = setInterval(() => {
      void flushNativeHeartRate(sessionId)
        .then(({ latest, state }: { latest: number | null; state: NativeHeartRateState }) => {
          if (!alive.current) return
          if (state === 'connected') {
            if (latest !== null) setReading(latest)
          } else {
            setReading(null)
          }
          setScanEmpty(false)
          setStatus(state)
          setSaveFailed(false)
        })
        .catch(() => {
          if (alive.current) setSaveFailed(true)
        })
    }, 2000)
    return () => clearInterval(timer)
  }, [nativePolling, sessionId])

  // Web BLE cleanup on unmount or session change.
  useEffect(() => {
    if (native) return
    return () => webCleanup.current?.()
  }, [native, sessionId])

  const scanNative = useCallback(async () => {
    setStatus('scanning')
    setDevices([])
    setSaveFailed(false)
    try {
      const found = await scanHeartRateDevices()
      if (!alive.current) return
      setDevices(found)
      setScanEmpty(found.length === 0)
      setStatus(found.length === 0 ? 'failed' : 'idle')
    } catch {
      if (!alive.current) return
      setScanEmpty(false)
      setStatus('failed')
    }
  }, [])

  const connectNative = useCallback(
    async (device: HeartRateDevice) => {
      setStatus('connecting')
      setDevices([])
      try {
        const result = await connectHeartRateDevice(device, t('heartRate.notification'))
        if (!alive.current) return
        setScanEmpty(false)
        setStatus(result.state)
      } catch {
        if (alive.current) setStatus('failed')
      }
    },
    [t],
  )

  const disconnectNative = useCallback(async () => {
    await flushNativeHeartRate(sessionId).catch(() => null)
    await stopHeartRateDevice()
    setReading(null)
    setStatus('idle')
  }, [sessionId])

  const connectWeb = useCallback(async () => {
    if (!bluetooth) return
    setStatus('connecting')
    setReading(null)
    setSaveFailed(false)
    let device: WebHeartRateDevice | undefined
    let characteristic: WebHeartRateCharacteristic | undefined
    let timeout: ReturnType<typeof setTimeout> | undefined

    function stop() {
      webCleanup.current = null
      clearTimeout(timeout)
      characteristic?.removeEventListener('characteristicvaluechanged', onReading)
      device?.removeEventListener('gattserverdisconnected', onDisconnect)
      device?.gatt?.disconnect()
    }

    function onDisconnect() {
      stop()
      setStatus('lost')
    }

    function onReading() {
      const value = characteristic?.value
      if (!value || value.byteLength < 2) return
      const flags = value.getUint8(0)
      const wide = (flags & 1) !== 0
      if (wide && value.byteLength < 3) return
      if ((flags & 0x06) === 0x04) return
      const bpm = wide ? value.getUint16(1, true) : value.getUint8(1)
      setReading(bpm)
      clearTimeout(timeout)
      timeout = setTimeout(() => setReading(null), 5000)
      void recordHeartRate(sessionId, Date.now(), bpm).catch(() => {
        if (webCleanup.current === stop) setSaveFailed(true)
      })
    }

    webCleanup.current = stop
    try {
      device = await bluetooth.requestDevice({ filters: [{ services: ['heart_rate'] }] })
      if (webCleanup.current !== stop) return
      if (!device.gatt) throw new Error('GATT unavailable')
      device.addEventListener('gattserverdisconnected', onDisconnect)
      const server = await device.gatt.connect()
      if (webCleanup.current !== stop) {
        device.gatt.disconnect()
        return
      }
      const service = await server.getPrimaryService('heart_rate')
      characteristic = await service.getCharacteristic('heart_rate_measurement')
      if (webCleanup.current !== stop) return
      characteristic.addEventListener('characteristicvaluechanged', onReading)
      await characteristic.startNotifications()
      if (webCleanup.current === stop) setStatus('connected')
    } catch (error) {
      if (webCleanup.current !== stop) return
      stop()
      setStatus(error instanceof DOMException && error.name === 'NotFoundError' ? 'idle' : 'failed')
    }
  }, [bluetooth, sessionId])

  const supported = native || Boolean(bluetooth)
  const connected = native ? status === 'connected' || status === 'lost' : status === 'connected'
  const busy = status === 'scanning' || status === 'connecting'
  const message: WorkoutHeartRateState['message'] =
    native && status === 'failed' && scanEmpty
      ? 'heartRate.noneFound'
      : status === 'failed'
        ? 'heartRate.failed'
        : status === 'lost'
          ? 'heartRate.lost'
          : saveFailed
            ? 'heartRate.saveFailed'
            : null

  const onPrimaryAction = useCallback(() => {
    if (native) {
      void (connected ? disconnectNative() : scanNative())
      return
    }
    if (connected) {
      webCleanup.current?.()
      setStatus('idle')
    } else {
      void connectWeb()
    }
  }, [native, connected, disconnectNative, scanNative, connectWeb])

  const onSelectDevice = useCallback(
    (device: HeartRateDevice) => {
      void connectNative(device)
    },
    [connectNative],
  )

  const onCloseDevices = useCallback(() => {
    setDevices([])
  }, [])

  return {
    supported,
    status,
    connected,
    busy,
    reading,
    message,
    devices,
    onPrimaryAction,
    onSelectDevice,
    onCloseDevices,
  }
}
