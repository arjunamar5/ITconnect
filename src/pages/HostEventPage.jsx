import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../config/supabase'
import { motion } from 'framer-motion'
import ParticlesBackground from '../components/ParticlesBackground'

export default function HostEventPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Dev',
    start_at: '',
    end_at: '',
    location_type: 'virtual',
    location_details: '',
    capacity: 50,
  })

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400">Please log in to host an event.</p>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase
      .from('events')
      .insert({
        ...formData,
        host_id: user.id,
        start_at: new Date(formData.start_at).toISOString(),
        end_at: new Date(formData.end_at).toISOString(),
      })
      .select()
      .single()

    if (data) {
      navigate(`/events/${data.id}`)
    } else {
      alert('Error creating event: ' + error?.message)
    }
    setLoading(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-mono font-bold mb-8 text-gradient">Host an Event</h1>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="glass p-8 rounded-lg space-y-6"
        >
          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Event Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            >
              <option>AI/ML</option>
              <option>Web Dev</option>
              <option>Cybersecurity</option>
              <option>Cloud</option>
              <option>Blockchain</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-mono font-semibold mb-2">Start Date & Time</label>
              <input
                type="datetime-local"
                name="start_at"
                value={formData.start_at}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-mono font-semibold mb-2">End Date & Time</label>
              <input
                type="datetime-local"
                name="end_at"
                value={formData.end_at}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Location Type</label>
            <select
              name="location_type"
              value={formData.location_type}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            >
              <option value="virtual">Virtual</option>
              <option value="physical">Physical</option>
            </select>
          </div>

          {formData.location_type === 'physical' && (
            <div>
              <label className="block text-sm font-mono font-semibold mb-2">Location Details</label>
              <input
                type="text"
                name="location_details"
                value={formData.location_details}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-mono font-semibold mb-2">Capacity</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-cyan text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary text-lg"
          >
            {loading ? 'Creating...' : 'Create Event'}
          </button>
        </motion.form>
      </div>
    </div>
  )
}

