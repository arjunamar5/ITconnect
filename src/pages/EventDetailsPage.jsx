import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../config/supabase'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react'
import ParticlesBackground from '../components/ParticlesBackground'

export default function EventDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [rsvpCount, setRsvpCount] = useState(0)
  const [hasRsvped, setHasRsvped] = useState(false)

  useEffect(() => {
    fetchEvent()
    fetchRsvpCount()
    if (user) checkRsvp()
  }, [id, user])

  const fetchEvent = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single()

    if (data) {
      setEvent(data)
    }
    setLoading(false)
  }

  const fetchRsvpCount = async () => {
    const { count } = await supabase
      .from('event_attendees')
      .select('*', { count: 'exact', head: true })
      .eq('event_id', id)
      .eq('status', 'RSVP')

    if (count !== null) setRsvpCount(count)
  }

  const checkRsvp = async () => {
    const { data } = await supabase
      .from('event_attendees')
      .select('*')
      .eq('event_id', id)
      .eq('user_id', user.id)
      .single()

    setHasRsvped(!!data)
  }

  const handleRSVP = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (hasRsvped) {
      // Cancel RSVP
      await supabase
        .from('event_attendees')
        .delete()
        .eq('event_id', id)
        .eq('user_id', user.id)
      setHasRsvped(false)
      setRsvpCount(rsvpCount - 1)
    } else {
      // RSVP
      await supabase
        .from('event_attendees')
        .insert({
          event_id: id,
          user_id: user.id,
          status: 'RSVP',
        })
      setHasRsvped(true)
      setRsvpCount(rsvpCount + 1)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400">Event not found.</p>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/events"
          className="inline-flex items-center text-neon-cyan hover:text-neon-purple mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-lg"
        >
          <h1 className="text-4xl font-mono font-bold mb-4 text-gradient">{event.title}</h1>
          
          {event.category && (
            <span className="inline-block px-3 py-1 bg-neon-purple/20 text-neon-purple text-sm font-mono rounded mb-6">
              {event.category}
            </span>
          )}

          <div className="space-y-4 mb-8">
            <div className="flex items-center text-gray-300">
              <Calendar className="w-5 h-5 mr-3 text-neon-cyan" />
              <span className="font-mono">
                {new Date(event.start_at).toLocaleString()} - {new Date(event.end_at).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center text-gray-300">
              <MapPin className="w-5 h-5 mr-3 text-neon-purple" />
              <span>{event.location_type === 'virtual' ? 'Virtual Event' : event.location_details}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Users className="w-5 h-5 mr-3 text-neon-green" />
              <span>{rsvpCount} / {event.capacity} attendees</span>
            </div>
          </div>

          <div className="prose prose-invert max-w-none mb-8">
            <h2 className="text-2xl font-mono font-semibold mb-4">Description</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{event.description}</p>
          </div>

          <button
            onClick={handleRSVP}
            className={`w-full ${hasRsvped ? 'btn-secondary' : 'btn-primary'}`}
          >
            {hasRsvped ? 'Cancel RSVP' : 'RSVP Now'}
          </button>
        </motion.div>
      </div>
    </div>
  )
}

