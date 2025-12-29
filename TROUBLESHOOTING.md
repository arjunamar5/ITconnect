# Troubleshooting Guide - 400 Error on Login

If you're getting a **400 Bad Request** error when trying to log in, follow these steps:

## Common Causes & Solutions

### 1. Email Provider Not Enabled (MOST COMMON)

**Problem**: Supabase Email authentication is disabled by default in some projects.

**Solution**:
1. Go to your Supabase Dashboard
2. Click **"Authentication"** in the left sidebar
3. Click **"Providers"** tab
4. Find **"Email"** in the list
5. Make sure the toggle is **ON** (enabled)
6. Click **"Save"**

### 2. Site URL Not Configured

**Problem**: Supabase needs to know which URLs are allowed for authentication.

**Solution**:
1. In Supabase Dashboard → **Settings** → **Auth**
2. Scroll down to **"Site URL"**
3. Set it to: `http://localhost:5173` (for development)
4. In **"Redirect URLs"**, add: `http://localhost:5173/**`
5. Click **"Save"**

### 3. User Doesn't Exist

**Problem**: You're trying to log in with an account that hasn't been created.

**Solution**:
- Try signing up first instead of logging in
- Or check if the user exists in Supabase Dashboard → **Authentication** → **Users**

### 4. Email Confirmation Required

**Problem**: Supabase requires email confirmation before login.

**Solution**:
1. Check your email inbox (and spam folder) for a confirmation email from Supabase
2. Click the confirmation link
3. Then try logging in again

**OR** disable email confirmation (for development only):
1. Supabase Dashboard → **Authentication** → **Settings**
2. Under **"Email Auth"**, toggle **"Enable email confirmations"** to OFF
3. Click **"Save"**

### 5. Wrong Credentials

**Problem**: Incorrect email or password.

**Solution**:
- Double-check your email and password
- Try resetting your password if needed
- Or create a new account with signup

### 6. Environment Variables Not Loaded

**Problem**: Your `.env` file isn't being read properly.

**Solution**:
1. Make sure `.env` file exists in project root (`D:\Cursor-ITCONNECT\.env`)
2. Check the file has no extra spaces or quotes:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-key-here
   ```
3. **Restart your dev server** after creating/modifying `.env`:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

### 7. Check Browser Console for Detailed Errors

**Solution**:
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Look for detailed error messages
4. Check **Network** tab → find the failed request → check the response

## Quick Checklist

Before asking for help, verify:

- [ ] Email provider is enabled in Supabase
- [ ] Site URL is set to `http://localhost:5173`
- [ ] `.env` file exists with correct values
- [ ] Dev server was restarted after creating `.env`
- [ ] You're using the correct email/password
- [ ] User account exists (try signup first)

## Testing Your Supabase Connection

Run this in your browser console (F12) to test:

```javascript
// Check if Supabase is configured
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('Has Key:', !!import.meta.env.VITE_SUPABASE_ANON_KEY)
```

## Still Having Issues?

1. **Check Supabase Dashboard**:
   - Go to **Authentication** → **Users** → See if your user exists
   - Check **Logs** tab for authentication errors

2. **Verify API Keys**:
   - Settings → API → Make sure you copied the correct URL and anon key

3. **Test in Supabase Dashboard**:
   - Try creating a user manually in Dashboard → Authentication → Users
   - Then try logging in with that user

4. **Check Network Tab**:
   - Open DevTools → Network tab
   - Try logging in
   - Click on the failed request
   - Check the **Response** tab for detailed error message

---

**Most Common Fix**: Enable Email provider in Supabase Dashboard → Authentication → Providers → Email → Toggle ON → Save

