import { useEffect } from 'react'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'

export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined
    lockScroll()
    return unlockScroll
  }, [active])
}
