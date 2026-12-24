import { clampFromZero } from './number'

export function getNewThumbPosition(
  colorSpace: HTMLDivElement,
  clientX: number,
  clientY: number
) {
  const boundingClientRect = colorSpace.getBoundingClientRect()
  const positionX = clientX - boundingClientRect.left
  const positionY = clientY - boundingClientRect.top

  return {
    x: clampFromZero(positionX / boundingClientRect.width, 1),
    y: clampFromZero(1 - positionY / boundingClientRect.height, 1)
  }
}
