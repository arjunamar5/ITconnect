import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import ParticlesBackground from '../components/ParticlesBackground'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: signInError } = await signIn(email, password)
    
    if (signInError) {
      // Provide more helpful error messages
      let errorMessage = signInError.message
      
      if (signInError.message.includes('Invalid login credentials')) {
        errorMessage = 'Invalid email or password. Please check your credentials.'
      } else if (signInError.message.includes('Email not confirmed')) {
        errorMessage = 'Please check your email and confirm your account before logging in.'
      } else if (signInError.message.includes('400')) {
        errorMessage = 'Authentication error. Please check your Supabase configuration or try signing up first.'
      }
      
      setError(errorMessage)
      console.error('Login error:', signInError)
    } else {
      navigate('/events')
    }
    setLoading(false)
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <ParticlesBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 glass p-8 rounded-lg max-w-md w-full mx-4"
      >
        <h1 className="text-3xl font-mono font-bold mb-6 text-gradient text-center">Login</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-neon-cyan hover:text-neon-purple">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

