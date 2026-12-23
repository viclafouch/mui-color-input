import type React from 'react'
import { matchIsObject } from './object'

export function assocRefToPropRef<TElement extends Element | null>(
  ref: TElement,
  propRef: React.Ref<TElement> | undefined
): void {
  if (typeof propRef === 'function') {
    propRef(ref)
  } else if (propRef && matchIsObject(propRef) && 'current' in propRef) {
    propRef.current = ref
  }
}
