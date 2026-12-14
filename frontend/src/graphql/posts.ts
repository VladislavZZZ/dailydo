import { gql, type TypedDocumentNode } from '@apollo/client'
import type { CreatePostInput, Post, PostConnection } from '../types/post'

export const POST_FIELDS = gql`
  fragment PostFields on Post {
    id
    content
    mediaUrls
    links
    postDate
    createdAt
  }
`

export const FEED_QUERY: TypedDocumentNode<
  { feed: PostConnection },
  { first: number; after?: string | null }
> = gql`
  query Feed($first: Int!, $after: String) {
    feed(first: $first, after: $after) {
      edges {
        cursor
        node {
          ...PostFields
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
  ${POST_FIELDS}
`

export const CREATE_POST_MUTATION: TypedDocumentNode<
  { createPost: Post },
  { input: CreatePostInput }
> = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      ...PostFields
    }
  }
  ${POST_FIELDS}
`