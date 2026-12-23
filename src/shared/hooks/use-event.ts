import React from 'react'

export function useEvent<TArgs extends unknown[]>(
  handler: (...args: TArgs) => void
) {
  const handlerRef = React.useRef<typeof handler>(undefined)

  React.useLayoutEffect(() => {
    handlerRef.current = handler
  })

  return React.useCallback((...args: TArgs) => {
    handlerRef.current?.(...args)
  }, [])
}
