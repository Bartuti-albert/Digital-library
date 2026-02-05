# Quick Start - 5 Minutes to Running

## Step 1: Install (1 min)
```bash
npm install
```

## Step 2: Get Supabase Credentials (2 min)
1. Go to https://supabase.com → Sign up → New Project
2. Wait ~2 min for setup
3. Go to Settings → API
4. Copy: Project URL and anon key

## Step 3: Create .env File (30 sec)
Create `.env` in root:
```env
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
```

## Step 4: Run SQL Files (1 min)
In Supabase SQL Editor, run these 3 files in order:
1. `supabase/schema.sql`
2. `supabase/rls-policies.sql`
3. `supabase/storage-setup.sql`

## Step 5: Create Storage Bucket (30 sec)
- Go to Storage → Create bucket
- Name: `materials`
- Public: Yes

## Step 6: Create Test Lecturer (30 sec)
- Authentication → Users → Add User
- Email: test@test.com
- Password: (your choice)
- Auto Confirm: Yes

## Step 7: Run!
```bash
npm run dev
```

Visit http://localhost:3000

**Test Login**: Use test@test.com with your password

## Optional: Create Test Course
In SQL Editor:
```sql
INSERT INTO courses (name, year, semester)
VALUES ('Computer Science 101', 'Year 1', 'Semester 1');
```

## Next: Create PWA Icons
See README.md for icon creation instructions

## Deploy
See DEPLOYMENT.md for free hosting options

---

**Total Time**: ~5 minutes to get running locally! 🚀
