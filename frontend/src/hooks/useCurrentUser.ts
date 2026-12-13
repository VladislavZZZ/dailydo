import { useQuery } from '@apollo/client/react'
import { ME_QUERY } from '../graphql/auth'
import { useAuthStore } from '../store/authStore'

export function useCurrentUser() {
  const token = useAuthStore((s) => s.token)
  const { data, loading } = useQuery(ME_QUERY, { skip: !token })

  return {
    user: token ? (data?.me ?? null) : null,
    loading: Boolean(token) && loading,
  }
}