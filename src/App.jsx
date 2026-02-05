import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './pages/Home'
import Library from './pages/Library'
import LecturerDashboard from './pages/LecturerDashboard'
import LecturerLogin from './pages/LecturerLogin'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for changes on auth state
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route 
          path="/lecturer/login" 
          element={!user ? <LecturerLogin /> : <Navigate to="/lecturer/dashboard" />} 
        />
        <Route 
          path="/lecturer/dashboard" 
          element={user ? <LecturerDashboard user={user} /> : <Navigate to="/lecturer/login" />} 
        />
      </Routes>
    </Router>
  )
}

export default App
