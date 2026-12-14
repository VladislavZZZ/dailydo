import { useState } from 'react'
import { NetworkStatus } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import { FEED_QUERY } from '../graphql/posts'
import { PostCard } from '../components/PostCard'
import { FullPageSpinner } from '../components/FullPageSpinner'
import { CreatePostForm } from '../components/CreatePostForm'


const PAGE_SIZE = 2

export function FeedPage() {
  const { data, error, fetchMore, networkStatus } = useQuery(FEED_QUERY, {
    variables: { first: PAGE_SIZE },
  })
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null)

  if (!data) {
    if (error) {
      return <p className="text-red-600">Failed to load feed.</p>
    }
    return <FullPageSpinner />
  }

  const { edges, pageInfo } = data.feed
  const isFetchingMore = networkStatus === NetworkStatus.fetchMore

  async function handleLoadMore() {
    setLoadMoreError(null)
    try {
      await fetchMore({ variables: { after: pageInfo.endCursor } })
    } catch {
      setLoadMoreError('Failed to load more posts.')
    }
  }

  return (
    <div className="space-y-4">
      <CreatePostForm />
      {edges.length === 0 ? (
        <p className="text-center text-gray-500">No posts yet. Write your first one!</p>
      ) : (
        edges.map(({ node }) => <PostCard key={node.id} post={node} />)
      )}

      {loadMoreError && <p className="text-center text-sm text-red-600">{loadMoreError}</p>}

      {pageInfo.hasNextPage && (
        <button
          onClick={handleLoadMore}
          disabled={isFetchingMore}
          className="w-full rounded-md border bg-white py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {isFetchingMore ? 'Loading…' : 'Load more'}
        </button>
      )}
    </div>
  )
}