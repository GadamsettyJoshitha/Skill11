import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

function FakePostList() {
  const [posts, setPosts] = useState([])
  const [selectedUserId, setSelectedUserId] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadPosts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get('https://dummyjson.com/posts?limit=30')
      setPosts(response.data.posts || [])
    } catch (err) {
      setError(err.message || 'Unable to load fake API posts.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const userIdOptions = useMemo(() => {
    const uniqueUserIds = [...new Set(posts.map((post) => post.userId))]
    return uniqueUserIds.sort((a, b) => a - b)
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (selectedUserId === 'all') {
      return posts
    }
    return posts.filter((post) => String(post.userId) === selectedUserId)
  }, [posts, selectedUserId])

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Fake API Posts (DummyJSON + Axios)</h2>
        <button type="button" className="refresh-btn" onClick={loadPosts}>
          Refresh
        </button>
      </div>

      <div className="filter-row">
        <label htmlFor="user-filter">Filter by userId:</label>
        <select
          id="user-filter"
          value={selectedUserId}
          onChange={(event) => setSelectedUserId(event.target.value)}
        >
          <option value="all">All Users</option>
          {userIdOptions.map((userId) => (
            <option key={userId} value={String(userId)}>
              User {userId}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status">Loading posts from fake API...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="data-card">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <p className="meta">userId: {post.userId}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default FakePostList
