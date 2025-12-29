import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../config/supabase'
import { motion } from 'framer-motion'
import { Calendar, Users } from 'lucide-react'
import ParticlesBackground from '../components/ParticlesBackground'

export default function MyEventsPage() {
  const { user } = useAuth()
  const [hostedEvents, setHostedEvents] = useState([])
  const [attendingEvents, setAttendingEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchMyEvents()
    }
  }, [user])

  const fetchMyEvents = async () => {
    // Fetch hosted events
    const { data: hosted } = await supabase
      .from('events')
      .select('*')
      .eq('host_id', user.id)
      .order('start_at', { ascending: true })

    if (hosted) setHostedEvents(hosted)

    // Fetch attending events
    const { data: rsvps } = await supabase
      .from('event_attendees')
      .select('event_id, events(*)')
      .eq('user_id', user.id)
      .eq('status', 'RSVP')

    if (rsvps) {
      const events = rsvps.map((r) => r.events).filter(Boolean)
      setAttendingEvents(events)
    }

    setLoading(false)
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400">Please log in to view your events.</p>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-mono font-bold mb-8 text-gradient">My Events</h1>

        {/* Hosted Events */}
        <section className="mb-12">
          <h2 className="text-2xl font-mono font-semibold mb-6">Events I'm Hosting</h2>
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-neon-cyan"></div>
            </div>
          ) : hostedEvents.length === 0 ? (
            <p className="text-gray-400">You haven't hosted any events yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hostedEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass p-6 rounded-lg card-glow"
                >
                  <h3 className="text-xl font-mono font-semibold mb-2">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-300 mb-4">
                    <Calendar className="w-4 h-4 mr-2 text-neon-cyan" />
                    {new Date(event.start_at).toLocaleDateString()}
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="block w-full btn-secondary text-center text-sm py-2"
                  >
                    View Event
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Attending Events */}
        <section>
          <h2 className="text-2xl font-mono font-semibold mb-6">Events I'm Attending</h2>
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-neon-cyan"></div>
            </div>
          ) : attendingEvents.length === 0 ? (
            <p className="text-gray-400">You're not attending any events yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attendingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass p-6 rounded-lg card-glow"
                >
                  <h3 className="text-xl font-mono font-semibold mb-2">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-300 mb-4">
                    <Calendar className="w-4 h-4 mr-2 text-neon-cyan" />
                    {new Date(event.start_at).toLocaleDateString()}
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="block w-full btn-primary text-center text-sm py-2"
                  >
                    View Event
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

