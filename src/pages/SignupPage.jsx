import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import ParticlesBackground from '../components/ParticlesBackground'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: signUpError } = await signUp(email, password, fullName)
    
    if (signUpError) {
      // Provide more helpful error messages
      let errorMessage = signUpError.message
      
      if (signUpError.message.includes('User already registered')) {
        errorMessage = 'An account with this email already exists. Please log in instead.'
      } else if (signUpError.message.includes('Password')) {
        errorMessage = 'Password must be at least 6 characters long.'
      } else if (signUpError.message.includes('400')) {
        errorMessage = 'Signup error. Please check your Supabase configuration.'
      }
      
      setError(errorMessage)
      console.error('Signup error:', signUpError)
    } else {
      // Check if email confirmation is required
      if (data?.user && !data.session) {
        setError('Please check your email to confirm your account before logging in.')
      } else {
        navigate('/events')
      }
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
        <h1 className="text-3xl font-mono font-bold mb-6 text-gradient text-center">Sign Up</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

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
              minLength={6}
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-neon-cyan hover:text-neon-purple">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

