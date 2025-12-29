import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../config/supabase'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'
import ParticlesBackground from '../components/ParticlesBackground'

export default function EventsPage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchEvents()
  }, [filter])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('events')
        .select('*')
        .eq('is_cancelled', false)
        .order('start_at', { ascending: true })

      if (filter !== 'all') {
        query = query.eq('category', filter)
      }

      const { data, error } = await query
      
      if (error) {
        console.error('Error fetching events:', error)
      } else if (data) {
        setEvents(data)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', 'AI/ML', 'Web Dev', 'Cybersecurity', 'Cloud', 'Blockchain']

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-mono font-bold mb-8 text-gradient">Upcoming Events</h1>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                filter === cat
                  ? 'bg-neon-cyan text-dark-bg'
                  : 'glass border border-dark-border hover:border-neon-cyan'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No events found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="glass p-6 rounded-lg card-glow"
              >
                <h2 className="text-xl font-mono font-semibold mb-3">{event.title}</h2>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {event.description}
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-300">
                    <Calendar className="w-4 h-4 mr-2 text-neon-cyan" />
                    {new Date(event.start_at).toLocaleString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-300">
                    <MapPin className="w-4 h-4 mr-2 text-neon-purple" />
                    {event.location_type === 'virtual' ? 'Virtual' : event.location_details}
                  </div>
                  <div className="flex items-center text-sm text-gray-300">
                    <Users className="w-4 h-4 mr-2 text-neon-green" />
                    {event.capacity} spots
                  </div>
                </div>
                {event.category && (
                  <span className="inline-block px-2 py-1 bg-neon-purple/20 text-neon-purple text-xs font-mono rounded mb-4">
                    {event.category}
                  </span>
                )}
                <Link
                  to={`/events/${event.id}`}
                  className="block w-full btn-primary text-center text-sm py-2 mt-4"
                >
                  View Details
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

