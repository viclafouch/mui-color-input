export const KEYBOARD_KEY = {
  up: 'ArrowUp',
  down: 'ArrowDown',
  left: 'ArrowLeft',
  right: 'ArrowRight'
} as const satisfies Record<string, KeyboardEvent['key']>

type ArrowColorSpace = Record<
  (typeof KEYBOARD_KEY)[keyof typeof KEYBOARD_KEY],
  {
    type: 's' | 'v'
    value: 1 | -1
  }
>

export const ARROW_COLOR_SPACE: ArrowColorSpace = {
  ArrowUp: {
    type: 'v',
    value: 1
  },
  ArrowDown: {
    type: 'v',
    value: -1
  },
  ArrowLeft: {
    type: 's',
    value: -1
  },
  ArrowRight: {
    type: 's',
    value: 1
  }
}
