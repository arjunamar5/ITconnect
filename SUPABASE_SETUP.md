# Supabase Setup Guide for ITconnect

Follow these steps to connect your ITconnect app to Supabase:

## Step 1: Create a Supabase Account & Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign Up"**
3. Sign up with GitHub, Google, or email
4. Once logged in, click **"New Project"**
5. Fill in the project details:
   - **Name**: `itconnect` (or any name you prefer)
   - **Database Password**: Create a strong password (save it somewhere safe!)
   - **Region**: Choose the closest region to you
   - **Pricing Plan**: Free tier is perfect for development
6. Click **"Create new project"**
7. Wait 2-3 minutes for your project to be set up

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, click on the **Settings** icon (gear icon) in the left sidebar
2. Click on **"API"** in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (a long string starting with `eyJ...`)

## Step 3: Create Environment File

1. In your project root folder (`D:\Cursor-ITCONNECT`), create a new file named `.env`
2. Open the `.env` file and add these two lines (replace with YOUR actual values):

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Example:**
```
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzODk2NzI4MCwiZXhwIjoxOTU0NTQzMjgwfQ.example-key-here
```

3. **Save the file**

⚠️ **Important**: Make sure `.env` is in your `.gitignore` file (it should already be there) to keep your keys secure!

## Step 4: Set Up Database Tables

1. In your Supabase dashboard, click on **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `supabase-setup.sql` from your project folder
4. Copy **ALL** the contents from `supabase-setup.sql`
5. Paste it into the SQL Editor in Supabase
6. Click **"Run"** (or press `Ctrl+Enter`)
7. You should see a success message: "Success. No rows returned"

This will create:
- `profiles` table (user profiles)
- `events` table (event listings)
- `event_attendees` table (RSVP records)
- Security policies (Row Level Security)
- Automatic profile creation trigger

## Step 5: Verify Setup

1. In Supabase dashboard, click on **"Table Editor"** in the left sidebar
2. You should see three tables:
   - `profiles`
   - `events`
   - `event_attendees`

If you see these tables, your database is set up correctly! ✅

## Step 6: Test Your Connection

1. Make sure your dev server is running:
   ```bash
   npm run dev
   ```

2. Open your browser to `http://localhost:5173`

3. Try signing up:
   - Click **"Sign Up"** in the navbar
   - Fill in your details
   - Submit the form
   - You should be redirected to the events page

4. Check Supabase:
   - Go to **"Authentication"** → **"Users"** in Supabase dashboard
   - You should see your new user account
   - Go to **"Table Editor"** → **"profiles"**
   - You should see your profile record

## Troubleshooting

### Issue: "Missing Supabase environment variables"
- **Solution**: Make sure your `.env` file exists in the project root and has both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Issue: "Failed to fetch" errors
- **Solution**: Check that your Supabase URL and key are correct (no extra spaces, quotes, or typos)

### Issue: "relation does not exist" error
- **Solution**: Make sure you ran the SQL script from `supabase-setup.sql` in the SQL Editor

### Issue: Can't sign up/login
- **Solution**: 
  - Check Supabase dashboard → **"Authentication"** → **"Providers"**
  - Make sure **"Email"** provider is enabled
  - Check **"Settings"** → **"Auth"** → **"Site URL"** is set (can be `http://localhost:5173` for development)

## Next Steps

Once connected:
- ✅ Users can sign up and log in
- ✅ Users can create events
- ✅ Users can RSVP to events
- ✅ All data is stored securely in Supabase

## Security Notes

- Never commit your `.env` file to Git
- The `anon` key is safe to use in frontend code (it's public)
- Row Level Security (RLS) policies protect your data
- Each user can only modify their own data

---

**Need help?** Check the [Supabase Documentation](https://supabase.com/docs) or the [Supabase Discord](https://discord.supabase.com)

