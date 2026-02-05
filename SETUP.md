# Quick Setup Guide

Follow these steps to get your Digital Library PWA up and running.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create Supabase Project

1. Go to https://supabase.com
2. Sign up for a free account
3. Click "New Project"
4. Fill in:
   - **Name**: Digital Library
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to you
5. Click "Create new project"
6. Wait ~2 minutes for setup to complete

## Step 3: Get Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

## Step 4: Configure Environment Variables

Create a file named `.env` in the root directory:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual values from Step 3.

## Step 5: Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the contents of `supabase/schema.sql`
4. Click "Run" (or press Ctrl+Enter)
5. Repeat for `supabase/rls-policies.sql`
6. Repeat for `supabase/storage-setup.sql`

## Step 6: Create Storage Bucket (Alternative Method)

If the SQL method didn't work:

1. Go to **Storage** in Supabase dashboard
2. Click "Create a new bucket"
3. Name: `materials`
4. Public bucket: **Yes** (toggle ON)
5. Click "Create bucket"

## Step 7: Create Test Course (Optional)

Run this SQL in SQL Editor:

```sql
INSERT INTO public.courses (name, year, semester)
VALUES 
  ('Computer Science 101', 'Year 1', 'Semester 1'),
  ('Data Structures', 'Year 2', 'Semester 1'),
  ('Database Systems', 'Year 2', 'Semester 2');
```

## Step 8: Create Lecturer Account

1. Go to **Authentication** → **Users** in Supabase dashboard
2. Click **Add User** → **Create New User**
3. Enter:
   - **Email**: lecturer@test.com
   - **Password**: (choose a strong password)
   - **Auto Confirm User**: Yes (toggle ON)
4. Click "Create user"

The user will automatically be added to the `users` table with role 'lecturer'.

## Step 9: Test Locally

```bash
npm run dev
```

Visit http://localhost:3000

### Test Student Access:
- Click "Academic Library"
- Select Year → Semester → Course
- You should see an empty list (no materials yet)

### Test Lecturer Access:
- Click "Lecturer Login"
- Login with the credentials from Step 8
- You should see the Lecturer Dashboard

## Step 10: Create PWA Icons (Required for Production)

Create these icon files in the `public` folder:

- `pwa-192x192.png` (192x192 pixels)
- `pwa-512x512.png` (512x512 pixels)

You can:
1. Use any image editor to create simple icons
2. Use online tools:
   - https://www.pwabuilder.com/imageGenerator
   - https://favicon.io/favicon-generator/
3. Or temporarily use placeholder icons (they'll be replaced later)

**Quick Placeholder**: Create simple colored squares with the text "DL" (Digital Library) for now.

## Step 11: Build and Deploy

See `DEPLOYMENT.md` for detailed deployment instructions.

## Troubleshooting

### "Supabase credentials not found"
- Make sure `.env` file exists in root directory
- Restart dev server after creating `.env`
- Check that variable names start with `VITE_`

### "Permission denied" when browsing
- Run `supabase/rls-policies.sql` again
- Check that RLS is enabled on tables (SQL Editor → check table policies)

### Can't upload files
- Verify storage bucket 'materials' exists (Storage tab)
- Run `supabase/storage-setup.sql` again
- Check file size (free tier: max 50MB per file)

### Can't login as lecturer
- Check that user exists in Authentication → Users
- Verify user has role 'lecturer' in database:
  ```sql
  SELECT * FROM public.users WHERE email = 'lecturer@test.com';
  ```

## Next Steps

1. ✅ Test the app locally
2. ✅ Create PWA icons
3. ✅ Deploy to Vercel/Netlify (see DEPLOYMENT.md)
4. ✅ Share the link with users
5. ✅ Users can install as PWA on their devices

## Support

If you encounter issues:
1. Check browser console (F12) for errors
2. Check Supabase logs (Dashboard → Logs)
3. Verify all SQL files were run successfully
4. Ensure environment variables are correct
