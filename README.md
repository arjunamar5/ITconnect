# ITconnect - Tech Events & Knowledge Sharing Platform

A modern, full-stack web application for tech enthusiasts to discover events, share knowledge, and network.
Access my website: 1) https://itconnect-azure.vercel.app/

## Tech Stack

- **Frontend**: React (Vite), React Router
- **Styling**: Tailwind CSS with custom dark/neon theme
- **Animations**: Framer Motion
- **3D Graphics**: React Three Fiber (@react-three/fiber)
- **Particles**: TSParticles (react-tsparticles)
- **UI Components**: Material UI
- **Icons**: Lucide React
- **Backend**: Supabase (Auth + Database)

## Features

- User authentication (signup/login)
- Browse and filter tech events
- RSVP for events
- Host your own events
- View events you're hosting or attending
- Beautiful dark mode UI with neon accents
- Animated 3D backgrounds and particle effects

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Set up Supabase database tables:
   - Run the SQL scripts in `supabase-setup.sql` in your Supabase SQL editor

4. Start the development server:
```bash
npm run dev
```

## Database Schema

The application uses the following Supabase tables:
- `profiles` - User profile information
- `events` - Event listings
- `event_attendees` - RSVP records

See `supabase-setup.sql` for the complete schema.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── context/       # React context providers
├── config/        # Configuration files
└── index.css      # Global styles
```

