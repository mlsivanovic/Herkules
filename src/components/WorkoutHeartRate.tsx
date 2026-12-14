import { useT } from '../lib/i18n'
import type { WorkoutHeartRateState } from '../lib/useWorkoutHeartRate'
import { Modal } from './ui'

function PulseIcon({ width = 18, height = 18 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12h5l3-7 4 14 3-7h5" />
    </svg>
  )
}

export function WorkoutHeartRateButton({ hr }: { hr: WorkoutHeartRateState }) {
  const { t } = useT()
  if (!hr.supported || hr.status !== 'idle' || hr.message || hr.devices.length > 0) {
    return null
  }
  return (
    <button
      type="button"
      className="btn btn--icon workout-tool"
      aria-label={t('heartRate.connect')}
      title={t('heartRate.connect')}
      onClick={hr.onPrimaryAction}
    >
      <PulseIcon width={24} height={24} />
    </button>
  )
}

export function WorkoutHeartRateBar({ hr }: { hr: WorkoutHeartRateState }) {
  const { t } = useT()
  if (!hr.supported || (hr.status === 'idle' && !hr.message && hr.devices.length === 0)) {
    return null
  }
  return (
    <div className={`workout-heart-rate${hr.connected ? ' workout-heart-rate--connected' : ''}`}>
      <div className="workout-heart-rate__bar">
        <PulseIcon width={18} height={18} />
        <span className="workout-heart-rate__value">
          {hr.reading !== null && hr.connected
            ? t('heartRate.bpm', { bpm: hr.reading })
            : t(hr.connected ? 'heartRate.waiting' : 'heartRate.label')}
        </span>
        <button
          type="button"
          className="btn workout-heart-rate__action"
          disabled={hr.busy}
          aria-label={t(hr.connected ? 'heartRate.disconnect' : 'heartRate.connect')}
          onClick={hr.onPrimaryAction}
        >
          {t(
            hr.connected
              ? 'heartRate.disconnectShort'
              : hr.busy
                ? 'heartRate.connecting'
                : 'heartRate.connectShort',
          )}
        </button>
      </div>
      {hr.message ? (
        <p className="workout-heart-rate__message" role="status">
          {t(hr.message)}
        </p>
      ) : null}
      {hr.devices.length > 0 && !hr.connected ? (
        <Modal title={t('heartRate.pick')} onClose={hr.onCloseDevices}>
          <div className="stack">
            {hr.devices.map((device) => (
              <button
                key={device.id}
                type="button"
                className="btn btn--block"
                onClick={() => hr.onSelectDevice(device)}
              >
                {device.name || device.id}
              </button>
            ))}
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
