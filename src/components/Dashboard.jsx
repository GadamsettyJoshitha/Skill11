import { useState } from 'react'
import LocalUserList from './LocalUserList'
import UserList from './UserList'
import FakePostList from './FakePostList'

const tabs = [
  { id: 'local-users', label: 'Local Users' },
  { id: 'users-api', label: 'Users API' },
  { id: 'fake-api-posts', label: 'Fake API Posts' },
]

function Dashboard() {
  const [activeTab, setActiveTab] = useState('local-users')

  return (
    <main className="dashboard">
      <header className="hero">
        <p className="badge">Skill 11: React API Integration</p>
        <h1>News Portal Data Dashboard</h1>
        <p className="subtitle">
          Explore local JSON, public APIs, and fake APIs using useState, useEffect,
          fetch(), and axios.
        </p>
      </header>

      <nav className="nav-links" aria-label="Data sources">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
            href={`#${tab.id}`}
            onClick={(event) => {
              event.preventDefault()
              setActiveTab(tab.id)
            }}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {activeTab === 'local-users' && <LocalUserList />}
      {activeTab === 'users-api' && <UserList />}
      {activeTab === 'fake-api-posts' && <FakePostList />}
    </main>
  )
}

export default Dashboard
