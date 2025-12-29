/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00ffff',
          blue: '#0066ff',
          purple: '#9d4edd',
          green: '#39ff14',
          pink: '#ff10f0',
        },
        dark: {
          bg: '#0a0a0f',
          card: '#151520',
          border: '#1a1a2e',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 255, 255, 0.5)',
        'glow-purple': '0 0 20px rgba(157, 78, 221, 0.5)',
        'glow-green': '0 0 20px rgba(57, 255, 20, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-tech': 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      }
    },
  },
  plugins: [],
}

