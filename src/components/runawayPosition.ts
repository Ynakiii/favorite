export type Point = { x: number; y: number }
type Edges = Pick<DOMRectReadOnly, 'left' | 'right' | 'top' | 'bottom'>

function axisInterval(from: number, to: number, min: number, max: number) {
  const delta = to - from
  if (delta === 0) return from > min && from < max ? [-Infinity, Infinity] : [Infinity, -Infinity]
  const first = (min - from) / delta
  const last = (max - from) / delta
  return [Math.min(first, last), Math.max(first, last)]
}

function crosses(from: Point, to: Point, box: Edges) {
  const [enterX, leaveX] = axisInterval(from.x, to.x, box.left, box.right)
  const [enterY, leaveY] = axisInterval(from.y, to.y, box.top, box.bottom)
  return Math.max(enterX, enterY, 0) < Math.min(leaveX, leaveY, 1)
}

export function findRunawayPosition(
  slot: HTMLElement,
  scrollArea: HTMLElement,
  yes: HTMLButtonElement,
  from: Point,
  pointer: Point,
  previous: Point[],
) {
  const viewport = window.visualViewport
  const area = scrollArea.getBoundingClientRect()
  const insets = getComputedStyle(slot)
  const safeLeft = parseFloat(insets.getPropertyValue('--runaway-safe-left')) || 0
  const safeRight = parseFloat(insets.getPropertyValue('--runaway-safe-right')) || 0
  const safeTop = parseFloat(insets.getPropertyValue('--runaway-safe-top')) || 0
  const safeBottom = parseFloat(insets.getPropertyValue('--runaway-safe-bottom')) || 0
  const viewportX = viewport?.offsetLeft ?? 0
  const viewportY = viewport?.offsetTop ?? 0
  const visibleLeft = Math.max(area.left, viewportX + safeLeft)
  const visibleRight = Math.min(area.left + scrollArea.clientWidth, viewportX + (viewport?.width ?? window.innerWidth) - safeRight)
  const visibleTop = Math.max(area.top, viewportY + safeTop)
  const visibleBottom = Math.min(area.top + scrollArea.clientHeight, viewportY + (viewport?.height ?? window.innerHeight) - safeBottom)
  const halfWidth = slot.offsetWidth / 2
  const halfHeight = slot.offsetHeight / 2
  // Reserve space for the rotation, stretch, and the focus outline.
  const radiusX = halfWidth + 4.5
  const radiusY = halfHeight + 11
  const left = visibleLeft + radiusX + 7
  const right = visibleRight - radiusX - 7
  const top = visibleTop + radiusY + 5
  const bottom = visibleBottom - radiusY - 5

  if (left >= right || top >= bottom || from.x - halfWidth < visibleLeft - 0.5 ||
    from.x + halfWidth > visibleRight + 0.5 || from.y - halfHeight < visibleTop - 0.5 ||
    from.y + halfHeight > visibleBottom + 0.5) return

  // Test the whole path against each control, using the button's full animated footprint.
  const controls = [yes, ...document.querySelectorAll<HTMLElement>('.music-settings, .egg-message > span')]
  const obstacles = controls.map((control) => {
    const box = control.getBoundingClientRect()
    const beatX = control === yes ? Math.max(0, yes.offsetWidth * 1.035 - box.width) / 2 : 0
    const beatY = control === yes ? Math.max(0, yes.offsetHeight * 1.035 - box.height) / 2 : 0
    return {
      left: box.left - radiusX - beatX - 1,
      right: box.right + radiusX + beatX + 1,
      top: box.top - radiusY - beatY - 1,
      bottom: box.bottom + radiusY + beatY + 1,
    }
  })
  const choices: Point[] = []
  const columns = 5
  const rows = 5
  const crossesControl = (to: Point) => obstacles.some((obstacle) => crosses(from, to, obstacle))

  for (let column = 0; column < columns; column++) {
    const x = left + (right - left) * (column + Math.random()) / columns
    for (let row = 0; row < rows; row++) {
      const y = top + (bottom - top) * (row + Math.random()) / rows
      choices.push({ x, y })
    }
  }
  // Vertical routes are also useful when the original choices sit close together.
  for (const y of [top, (top + bottom) / 2, bottom]) choices.push({ x: from.x, y })

  const reachable = choices.filter((to) => {
    const distance = Math.hypot(to.x - from.x, to.y - from.y)
    return distance >= 52 && distance <= 430 &&
      (Math.abs(to.x - pointer.x) > radiusX + 10 || Math.abs(to.y - pointer.y) > radiusY + 15) &&
      !crossesControl(to)
  })
  const fresh = reachable.filter((to) => previous.every((point) => Math.hypot(to.x - point.x, to.y - point.y) >= 32))
  const distinct = fresh.length ? fresh : reachable
  const content = slot.closest('.proposal')?.querySelectorAll('.proposal-portrait, .proposal-bunny, h1, .chapter-lead')
  const artwork = Array.from(content ?? [], (element) => element.getBoundingClientRect())
  const clear = distinct.filter((to) => artwork.every((box) =>
    to.x + radiusX <= box.left || to.x - radiusX >= box.right ||
    to.y + radiusY <= box.top || to.y - radiusY >= box.bottom,
  ))
  const destinations = clear.length ? clear : distinct
  const destination = destinations[Math.floor(Math.random() * destinations.length)]
  if (destination) {
    return {
      destination,
      canTilt: from.x - radiusX >= visibleLeft && from.x + radiusX <= visibleRight &&
        from.y - radiusY >= visibleTop && from.y + radiusY <= visibleBottom,
    }
  }
}
