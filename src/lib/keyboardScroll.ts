import { useEffect, useState, type RefObject } from 'react'

export interface FocusedScrollInput {
  rowTop: number
  rowBottom: number
  viewportTop: number
  viewportHeight: number
  obstacleTop: number
  obstacleBottom: number
  margin?: number
}

/**
 * Estimate the soft keyboard height occluded below the visual viewport.
 * Returns 0 when the viewport already resizes or no keyboard is open.
 */
export function computeKeyboardInset(
  windowInnerHeight: number,
  vvHeight: number,
  vvOffsetTop: number,
): number {
  return Math.max(0, Math.round(windowInnerHeight - vvHeight - vvOffsetTop))
}

/**
 * Compute the vertical scroll delta needed to keep a focused set row within
 * the unobstructed band between sticky/fixed header and dock/keyboard.
 */
export function computeFocusedScrollDelta(input: FocusedScrollInput): number {
  const margin = input.margin ?? 12
  const visibleTop = Math.max(input.viewportTop, input.obstacleTop) + margin
  const visibleBottom = Math.min(input.viewportTop + input.viewportHeight, input.obstacleBottom) - margin
  if (visibleBottom <= visibleTop) return 0
  if (input.rowTop >= visibleTop && input.rowBottom <= visibleBottom) return 0
  const rowHeight = input.rowBottom - input.rowTop
  const bandHeight = visibleBottom - visibleTop
  if (rowHeight >= bandHeight) return Math.round(input.rowTop - visibleTop)
  const targetTop = visibleTop + (bandHeight - rowHeight) / 2
  return Math.round(input.rowTop - targetTop)
}

function isEditableInStation(node: EventTarget | Element | null, page: HTMLElement | null): node is HTMLElement {
  if (!page || !(node instanceof HTMLElement)) return false
  if (!page.contains(node)) return false
  if (!node.closest('.workout-station')) return false
  return node.matches('input, textarea, select')
}

/**
 * Track keyboard editing inside the workout logger and keep the focused set row
 * scrolled into the visible area above the mobile keyboard and bottom dock.
 */
export function useKeepFocusedVisible(
  pageRef: RefObject<HTMLElement | null>,
  headerRef: RefObject<HTMLElement | null>,
  dockRef: RefObject<HTMLElement | null>,
): boolean {
  const [isKeyboardEditing, setIsKeyboardEditing] = useState(false)

  useEffect(() => {
    const page = pageRef.current
    if (!page) return

    let blurTimer: number | null = null
    let rafId: number | null = null
    const delayedTimers: number[] = []

    function updateKeyboardInset() {
      if (!page) return
      const vv = window.visualViewport
      const inset = vv ? computeKeyboardInset(window.innerHeight, vv.height, vv.offsetTop) : 0
      page.style.setProperty('--workout-kb-h', `${inset}px`)
    }

    function clearDelayed() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
      while (delayedTimers.length > 0) {
        const id = delayedTimers.pop()
        if (id !== undefined) window.clearTimeout(id)
      }
    }

    function ensureVisible() {
      const activeEl = document.activeElement
      if (!isEditableInStation(activeEl, pageRef.current)) return
      const row = activeEl.closest('.set-row') ?? activeEl
      const rowRect = row.getBoundingClientRect()
      const vv = window.visualViewport
      const viewportTop = vv ? vv.offsetTop : 0
      const viewportHeight = vv ? vv.height : window.innerHeight

      let obstacleTop = viewportTop
      const header = headerRef.current
      if (header) {
        const pos = window.getComputedStyle(header).position
        if (pos === 'sticky' || pos === 'fixed') {
          obstacleTop = header.getBoundingClientRect().bottom
        }
      }

      let obstacleBottom = viewportTop + viewportHeight
      const dock = dockRef.current
      if (dock && dock.offsetHeight > 0) {
        obstacleBottom = dock.getBoundingClientRect().top
      }

      const delta = computeFocusedScrollDelta({
        rowTop: rowRect.top,
        rowBottom: rowRect.bottom,
        viewportTop,
        viewportHeight,
        obstacleTop,
        obstacleBottom,
      })
      if (Math.abs(delta) > 2) {
        window.scrollBy({ top: delta, behavior: 'auto' })
      }
    }

    function scheduleEnsureVisible() {
      clearDelayed()
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        ensureVisible()
      })
      delayedTimers.push(window.setTimeout(ensureVisible, 180))
      delayedTimers.push(window.setTimeout(ensureVisible, 380))
    }

    function onFocusIn(event: FocusEvent) {
      if (!isEditableInStation(event.target, page)) return
      if (blurTimer !== null) {
        window.clearTimeout(blurTimer)
        blurTimer = null
      }
      setIsKeyboardEditing(true)
      updateKeyboardInset()
      scheduleEnsureVisible()
    }

    function onFocusOut() {
      if (blurTimer !== null) window.clearTimeout(blurTimer)
      blurTimer = window.setTimeout(() => {
        blurTimer = null
        if (!isEditableInStation(document.activeElement, page)) {
          setIsKeyboardEditing(false)
          page?.style.setProperty('--workout-kb-h', '0px')
          clearDelayed()
        }
      }, 50)
    }

    function onViewportChange() {
      updateKeyboardInset()
      if (isEditableInStation(document.activeElement, page)) {
        ensureVisible()
      }
    }

    page.addEventListener('focusin', onFocusIn)
    page.addEventListener('focusout', onFocusOut)
    const vv = window.visualViewport
    vv?.addEventListener('resize', onViewportChange)
    vv?.addEventListener('scroll', onViewportChange)

    return () => {
      if (blurTimer !== null) window.clearTimeout(blurTimer)
      clearDelayed()
      page.removeEventListener('focusin', onFocusIn)
      page.removeEventListener('focusout', onFocusOut)
      vv?.removeEventListener('resize', onViewportChange)
      vv?.removeEventListener('scroll', onViewportChange)
      page.style.removeProperty('--workout-kb-h')
    }
  }, [pageRef, headerRef, dockRef])

  return isKeyboardEditing
}
