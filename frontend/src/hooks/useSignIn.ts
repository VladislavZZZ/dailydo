import { useApolloClient } from '@apollo/client/react'
import { ME_QUERY } from '../graphql/auth'
import { useAuthStore } from '../store/authStore'
import type { User } from '../types/user'

export function useSignIn() {
  const client = useApolloClient()
  const setToken = useAuthStore((s) => s.setToken)

  return (token: string, user: User) => {
    client.writeQuery({ query: ME_QUERY, data: { me: user } })
    setToken(token)
  }
}