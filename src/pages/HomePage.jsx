import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ParticlesBackground from '../components/ParticlesBackground'
import ThreeDScene from '../components/ThreeDScene'
import { Calendar, Users, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { supabase } from '../config/supabase'

export default function HomePage() {
  const [featuredEvents, setFeaturedEvents] = useState([])

  useEffect(() => {
    fetchFeaturedEvents()
  }, [])

  const fetchFeaturedEvents = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*')
        .eq('is_cancelled', false)
        .gte('start_at', new Date().toISOString())
        .order('start_at', { ascending: true })
        .limit(3)
      
      if (data) setFeaturedEvents(data)
    } catch (error) {
      console.error('Error fetching events:', error)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticlesBackground />
      <ThreeDScene />
      
      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-mono font-bold mb-6 text-gradient">
            ITconnect
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Connect with tech enthusiasts. Discover events. Share knowledge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events" className="btn-primary text-lg">
              Browse Events
            </Link>
            <Link to="/host" className="btn-secondary text-lg">
              Host an Event
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-mono font-bold text-center mb-12 text-gradient">
            Why ITconnect?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-lg card-glow"
            >
              <Calendar className="w-12 h-12 text-neon-cyan mb-4" />
              <h3 className="text-xl font-mono font-semibold mb-2">Discover Events</h3>
              <p className="text-gray-400">
                Find tech talks, workshops, and seminars tailored to your interests.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass p-6 rounded-lg card-glow"
            >
              <Users className="w-12 h-12 text-neon-purple mb-4" />
              <h3 className="text-xl font-mono font-semibold mb-2">Network</h3>
              <p className="text-gray-400">
                Connect with like-minded professionals and expand your tech network.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-lg card-glow"
            >
              <Zap className="w-12 h-12 text-neon-green mb-4" />
              <h3 className="text-xl font-mono font-semibold mb-2">Share Knowledge</h3>
              <p className="text-gray-400">
                Host events and share your expertise with the community.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="relative z-10 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-mono font-bold text-center mb-12 text-gradient">
              Featured Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-6 rounded-lg card-glow cursor-pointer"
                >
                  <h3 className="text-xl font-mono font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{event.description?.substring(0, 100)}...</p>
                  <p className="text-neon-cyan text-sm font-mono">
                    {new Date(event.start_at).toLocaleDateString()}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/events" className="btn-secondary">
                View All Events
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

