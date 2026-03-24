import { useEffect, useState } from 'react'

function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
          throw new Error(`API request failed (${response.status})`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message || 'Unable to load API users.')
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return (
    <section className="panel">
      <h2>Users API (JSONPlaceholder)</h2>

      {loading && <p className="status">Loading users from API...</p>}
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

export default UserList
