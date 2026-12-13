import { useApolloClient } from '@apollo/client/react'
import { useAuthStore } from '../store/authStore'

export function useLogout() {
  const client = useApolloClient()
  const clearToken = useAuthStore((s) => s.clearToken)

  return async () => {
    clearToken()
    await client.clearStore()
  }
}