import { useEffect, useState } from 'react'

const VARIANT = 9 // номер у журналі групи

function Reviews() {
  const [comments, setComments] = useState([])
  const [status, setStatus] = useState('loading') // loading | done | error

  useEffect(() => {
    const controller = new AbortController()

    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`,
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        setComments(await response.json())
        setStatus('done')
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Помилка завантаження відгуків:', error)
          setStatus('error')
        }
      }
    }

    loadComments()
    return () => controller.abort()
  }, [])

  return (
    <section id="reviews">
      <h2>Відгуки колишніх роботодавців</h2>
      {status === 'loading' && <p>Завантаження відгуків…</p>}
      {status === 'error' && <p>Не вдалося завантажити відгуки.</p>}
      {comments.map((comment) => (
        <article className="review-card" key={comment.id}>
          <h3>{comment.name}</h3>
          <p className="review-email">{comment.email}</p>
          <p>{comment.body}</p>
        </article>
      ))}
    </section>
  )
}

export default Reviews
