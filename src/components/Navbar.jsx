import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-mono font-bold text-gradient">
              ITconnect
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/events"
              className="text-gray-300 hover:text-neon-cyan transition-colors font-medium"
            >
              Events
            </Link>
            {user && (
              <>
                <Link
                  to="/host"
                  className="text-gray-300 hover:text-neon-cyan transition-colors font-medium"
                >
                  Host Event
                </Link>
                <Link
                  to="/my-events"
                  className="text-gray-300 hover:text-neon-cyan transition-colors font-medium"
                >
                  My Events
                </Link>
              </>
            )}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">{user.email}</span>
                <button
                  onClick={handleSignOut}
                  className="btn-secondary text-sm py-2 px-4"
                >
                  <LogOut className="w-4 h-4 inline mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-neon-cyan transition-colors"
                >
                  Login
                </Link>
                <Link to="/signup" className="btn-primary text-sm py-2 px-4">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 hover:text-neon-cyan"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-dark-border"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/events"
                className="block text-gray-300 hover:text-neon-cyan"
                onClick={() => setMobileMenuOpen(false)}
              >
                Events
              </Link>
              {user && (
                <>
                  <Link
                    to="/host"
                    className="block text-gray-300 hover:text-neon-cyan"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Host Event
                  </Link>
                  <Link
                    to="/my-events"
                    className="block text-gray-300 hover:text-neon-cyan"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Events
                  </Link>
                </>
              )}
              {user ? (
                <button
                  onClick={() => {
                    handleSignOut()
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full text-left text-gray-300 hover:text-neon-cyan"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block text-gray-300 hover:text-neon-cyan"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="block btn-primary text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

