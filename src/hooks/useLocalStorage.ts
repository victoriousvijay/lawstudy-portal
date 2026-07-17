import { useCallback, useState } from 'react'
import { storage } from '../services/storage'

export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => storage.get(key, fallback))

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === 'function' ? (next as (prev: T) => T)(prev) : next
        storage.set(key, resolved)
        return resolved
      })
    },
    [key],
  )

  return [value, update] as const
}
