import type { Post } from '../types/post'

const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' })

function formatPostDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return dateFormatter.format(new Date(year, month - 1, day))
}

function hostname(url: string) {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="space-y-3 rounded-lg border bg-white p-4 shadow-sm">
      <time dateTime={post.postDate} className="block text-xs text-gray-500">
        {formatPostDate(post.postDate)}
      </time>

      <p className="whitespace-pre-wrap text-gray-900">{post.content}</p>

      {post.mediaUrls.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {post.mediaUrls.map((url) => (
            <img key={url} src={url} alt="" loading="lazy" className="rounded-md object-cover" />
          ))}
        </div>
      )}

      {post.links.length > 0 && (
        <ul className="space-y-1">
          {post.links.map((link) => (
            <li key={link}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-indigo-600 hover:underline"
              >
                {hostname(link)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}