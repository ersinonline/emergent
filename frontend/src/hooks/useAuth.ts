import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@services/firebase'
import { useUserStore } from '@store/userStore'

export const useAuthListener = () => {
  const setUser = useUserStore(s => s.setUser)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u?.uid || null, u?.email || null)
    })
    return unsub
  }, [setUser])
}
