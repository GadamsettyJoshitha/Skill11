import { useEffect, useState } from 'react'

function LocalUserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('/users.json')
        if (!response.ok) {
          throw new Error(`Failed to load local users (${response.status})`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message || 'Unable to load local users.')
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return (
    <section className="panel">
      <h2>Local Users (public/users.json)</h2>

      {loading && <p className="status">Loading local user data...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <article key={user.id} className="data-card">
              <h3>{user.name}</h3>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default LocalUserList
