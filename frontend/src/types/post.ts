export interface Post {
    id: string
    content: string
    mediaUrls: string[]
    links: string[]
    postDate: string   // "yyyy-MM-dd"
    createdAt: string  // ISO timestamp
  }
  
  export interface PageInfo {
    hasNextPage: boolean
    endCursor: string | null
  }
  
  export interface PostEdge {
    cursor: string
    node: Post
  }
  
  export interface PostConnection {
    edges: PostEdge[]
    pageInfo: PageInfo
  }
  
  export interface CreatePostInput {
    content: string
    mediaUrls?: string[]
    links?: string[]
    postDate?: string
  }