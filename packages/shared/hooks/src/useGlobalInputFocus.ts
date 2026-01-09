import { useEffect } from 'react'

export function useGlobalInputFocus(callback: (isFocus: boolean) => void) {
  useEffect(() => {
    const handleFocus = () => callback(true)
    const handleBlur = () => callback(false)

    window.addEventListener('focus', handleFocus)
    window.addEventListener('blur', handleBlur)

    return () => {
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('blur', handleBlur)
    }
  }, [callback])
}
