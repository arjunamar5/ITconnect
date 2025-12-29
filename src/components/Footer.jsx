import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="glass-strong border-t border-dark-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-mono font-bold text-gradient mb-4">
              ITconnect
            </h3>
            <p className="text-gray-400 text-sm">
              Connect with tech enthusiasts. Discover events. Share knowledge.
            </p>
          </div>
          
          <div>
            <h4 className="font-mono font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/events" className="hover:text-neon-cyan transition-colors">Browse Events</a></li>
              <li><a href="/host" className="hover:text-neon-cyan transition-colors">Host an Event</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-dark-border text-center text-sm text-gray-500">
          <p>&copy; 2024 ITconnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

