import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setApiStatus(`✅ Connected: ${data.message}`)
      })
      .catch(() => {
        setApiStatus('❌ Backend not running (run: php artisan serve)')
      })
  }, [])

  return (
    <div className="app">
      <h1>📦 Company Inventory</h1>
      <p className="subtitle">Full-Stack Application</p>
      
      <div className="card">
        <h2>Stack</h2>
        <ul>
          <li><strong>Frontend:</strong> React + Vite</li>
          <li><strong>Backend:</strong> Laravel PHP</li>
        </ul>
      </div>

      <div className="card">
        <h2>API Status</h2>
        <p>{apiStatus}</p>
      </div>

      <div className="card">
        <h2>Quick Start</h2>
        <code>
          <p>Frontend: cd frontend && npm run dev</p>
          <p>Backend: cd backend && php artisan serve</p>
        </code>
      </div>
    </div>
  )
}

export default App
