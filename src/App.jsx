import { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

// Main app component that handles routing based on auth state
function AppContent() {
  const { user, loading } = useAuth()
  const [showSignup, setShowSignup] = useState(false)

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // If user is authenticated, show Dashboard
  if (user) {
    return <Dashboard />
  }

  // If not authenticated, show Login or Signup
  return showSignup ? (
    <Signup onToggleMode={() => setShowSignup(false)} />
  ) : (
    <Login onToggleMode={() => setShowSignup(true)} />
  )
}

// Root component that provides auth context
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
