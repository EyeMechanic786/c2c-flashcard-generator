# Supabase Setup Guide

This guide will help you set up Supabase for the C2C Flashcard Generator.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `c2c-flashcard-generator` (or your preferred name)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to you
6. Click "Create new project"

## Step 2: Get Your Project Credentials

1. Once your project is created, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 3: Set Up the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the contents of `backend/supabase-schema.sql`
4. Click "Run" to execute the SQL

This will create:
- `flashcards` table for storing flashcard data
- `flashcard_sets` table for organizing flashcards
- `flashcard_set_items` table for many-to-many relationships
- Sample data for testing

## Step 4: Configure Environment Variables

1. Open `backend/env.local`
2. Replace the placeholder values:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 5: Test the Setup

1. Restart your backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. You should see:
   ```
   ✅ Supabase database configured
   🚀 Backend server running on http://localhost:3001
   ```

3. Test the API endpoints:
   - Generate flashcards: `POST /api/generate-flashcards`
   - Save flashcards: `POST /api/flashcards/save`
   - Get flashcards: `GET /api/flashcards`

## Step 6: Verify Database Connection

You can verify the setup by:

1. **Check the Supabase dashboard** → **Table Editor** → **flashcards**
2. **Generate flashcards** in the frontend and save them
3. **Refresh the Supabase table** to see your saved flashcards

## Troubleshooting

### Common Issues:

1. **"Supabase not configured" message**
   - Check that `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set correctly
   - Make sure there are no extra spaces or quotes in the values

2. **Database connection errors**
   - Verify your project URL and API key are correct
   - Check that the database schema was created successfully

3. **Permission errors**
   - The default schema includes permissive policies for development
   - For production, you'll want to implement proper Row Level Security

### Getting Help:

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- Check the backend console logs for detailed error messages

## Next Steps

Once Supabase is configured:
1. ✅ Flashcards will be saved to the database
2. ✅ Data persists between browser sessions
3. ✅ Multiple users can share flashcards (if needed)
4. ✅ Ready for production deployment

The app will gracefully fall back to local storage if Supabase isn't configured, so you can continue development without it.
