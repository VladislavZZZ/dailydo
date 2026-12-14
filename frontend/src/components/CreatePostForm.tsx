import { useState, type FormEvent } from 'react'
import type { Reference } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import { CREATE_POST_MUTATION } from '../graphql/posts'
import { NO_ERRORS, parseFormErrors, type FormErrors } from '../graphql/errors'
import type { PageInfo } from '../types/post'
import { TextAreaField } from './TextAreaField'
import { TextField } from './TextField'

// Так лента лежит в кэше: node — это ссылка { __ref: "Post:<id>" }, а не сам объект
interface StoredFeed {
  edges: { __typename: 'PostEdge'; cursor: string; node: Reference }[]
  pageInfo: PageInfo
}

function todayLocal(): string {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

function parseLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export function CreatePostForm() {
  const [content, setContent] = useState('')
  const [linksText, setLinksText] = useState('')
  const [postDate, setPostDate] = useState(todayLocal)
  const [errors, setErrors] = useState<FormErrors>(NO_ERRORS)

  const [createPost, { loading }] = useMutation(CREATE_POST_MUTATION, {
    update(cache, { data }) {
      const newPost = data?.createPost
      if (!newPost) return

      cache.modify<{ feed: StoredFeed }>({
        fields: {
          feed(existing, { toReference, isReference }) {
            if (!existing || isReference(existing)) return existing
            const newRef = toReference({ __typename: 'Post', id: newPost.id })
            if (!newRef) return existing
            const newEdge = { __typename: 'PostEdge' as const, cursor: '', node: newRef }
            return { ...existing, edges: [newEdge, ...existing.edges] }
          },
        },
      })
    },
  })

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors(NO_ERRORS)
    try {
      await createPost({
        variables: { input: { content, links: parseLines(linksText), postDate } },
      })
      setContent('')
      setLinksText('')
      setPostDate(todayLocal())
    } catch (err) {
      setErrors(parseFormErrors(err))
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3 rounded-lg border bg-white p-4 shadow-sm">
      {errors.form && (
        <div role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{errors.form}</div>
      )}

      <TextAreaField
        label="What happened today?"
        name="content"
        rows={3}
        maxLength={5000}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        error={errors.fields.content}
        required
      />

      <TextAreaField
        label="Links"
        name="links"
        rows={2}
        hint="One URL per line"
        value={linksText}
        onChange={(e) => setLinksText(e.target.value)}
        error={errors.fields.links}
      />

      <div className="flex items-end justify-between gap-4">
        <div className="w-48">
          <TextField
            label="Date"
            name="postDate"
            type="date"
            value={postDate}
            onChange={(e) => setPostDate(e.target.value)}
            error={errors.fields.postDate}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !content.trim()}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Posting…' : 'Post'}
        </button>
      </div>
    </form>
  )
}