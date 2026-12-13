import { useCurrentUser } from '../hooks/useCurrentUser'

export function FeedPage() {
  const { user } = useCurrentUser()
  return <h1 className="text-2xl font-bold">Hello, {user?.username}!</h1>
}