# Digital Library PWA

A Progressive Web App (PWA) for educational institutions to manage and access academic materials. Built with React, Vite, Tailwind CSS, and Supabase (100% free tier).

## Features

### For Students (No Login Required)
- Browse materials by Year → Semester → Course
- Search materials by course name, book title, or description
- View and download academic materials
- Offline access to previously viewed content
- Installable as a PWA on phones, tablets, and computers

### For Lecturers (Login Required)
- Secure email/password authentication
- Upload academic materials (PDFs, DOCs, PPTs, etc.)
- Organize materials by Year, Semester, and Course
- Edit or delete their own uploads
- View all their uploaded materials

### PWA Features
- Installable on home screen
- Offline support with service workers
- App-like experience (fullscreen, standalone)
- Works on all devices (phones, tablets, computers)
- No app store required

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Storage + Auth)
- **PWA**: vite-plugin-pwa with Workbox
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to initialize (takes ~2 minutes)

### 3. Get Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy your **Project URL** and **anon/public key**
3. Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Run the SQL files in this order:
   - `supabase/schema.sql` - Creates tables and indexes
   - `supabase/rls-policies.sql` - Sets up security policies
   - `supabase/storage-setup.sql` - Creates storage bucket for files

### 5. Create Initial Course (Optional)

You can create courses manually or let lecturers create them. To create via SQL:

```sql
INSERT INTO public.courses (name, year, semester)
VALUES ('Computer Science 101', 'Year 1', 'Semester 1');
```

### 6. Create Lecturer Account

1. Go to **Authentication** → **Users** in Supabase dashboard
2. Click **Add User** → **Create New User**
3. Enter email and password for a lecturer
4. The user will automatically be created in the `users` table with role 'lecturer'

To make a user an admin, update their role:

```sql
UPDATE public.users
SET role = 'admin'
WHERE email = 'admin@institution.edu';
```

### 7. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### 8. Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Deployment (100% Free)

### Option 1: Supabase Hosting (Recommended)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Link your project:
```bash
supabase link --project-ref your-project-ref
```

3. Deploy:
```bash
supabase functions deploy
```

Or use the Supabase dashboard → Hosting → Deploy

### Option 2: Vercel (Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy

### Option 3: Netlify (Free)

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Add environment variables in Site settings → Environment variables

### Option 4: GitHub Pages

See [Vite deployment guide](https://vitejs.dev/guide/static-deploy.html#github-pages)

## PWA Icons

You need to create PWA icons:

1. Create icons:
   - `public/pwa-192x192.png` (192x192 pixels)
   - `public/pwa-512x512.png` (512x512 pixels)

2. You can use any image editor or online tools like:
   - [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)

3. Place them in the `public` folder

## Project Structure

```
digital-library-pwa/
├── public/                 # Static assets and PWA icons
├── src/
│   ├── lib/
│   │   └── supabase.js    # Supabase client configuration
│   ├── pages/
│   │   ├── Home.jsx       # Landing page
│   │   ├── Library.jsx    # Student library view
│   │   ├── LecturerLogin.jsx
│   │   └── LecturerDashboard.jsx
│   ├── App.jsx            # Main app component with routing
│   ├── App.css
│   ├── index.css          # Tailwind imports
│   └── main.jsx           # App entry point
├── supabase/
│   ├── schema.sql         # Database schema
│   ├── rls-policies.sql   # Security policies
│   └── storage-setup.sql  # Storage bucket setup
├── vite.config.js         # Vite and PWA configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── package.json
└── README.md
```

## Database Schema

### Tables

- **users**: Stores lecturer/admin information
- **courses**: Stores course/class information (Year, Semester, Name)
- **materials**: Stores uploaded materials with file URLs

### Relationships

- `materials.course_id` → `courses.id`
- `materials.uploaded_by` → `users.id`
- `users.id` → `auth.users.id` (Supabase Auth)

## Security

- Row Level Security (RLS) enabled on all tables
- Students: Read-only access (no authentication required)
- Lecturers: Can create, read, update, and delete their own materials
- Admins: Can delete any materials

## Offline Support

The PWA uses service workers to cache:
- App shell (HTML, CSS, JS)
- Previously viewed pages
- API responses (with network-first strategy)

Users can install the app and use it offline after the first visit.

## Troubleshooting

### "Supabase credentials not found"
- Make sure you created a `.env` file with correct credentials
- Restart the development server after creating `.env`

### "Permission denied" errors
- Make sure you ran all SQL setup files
- Check that RLS policies are enabled
- Verify user role in the `users` table

### Upload fails
- Check that the storage bucket 'materials' exists
- Verify storage policies are set up correctly
- Check file size limits (Supabase free tier: 50MB per file)

### PWA not installing
- Make sure you're using HTTPS (required for PWA)
- Check browser console for errors
- Verify manifest.json is generated in `dist` folder

## Cost Breakdown

✅ **100% Free**:
- Supabase: Free tier (500MB database, 1GB storage, 50MB file limit)
- Vercel/Netlify: Free tier hosting
- No app store fees (it's a PWA)
- No domain required (use provided subdomain)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase documentation
3. Check browser console for errors

## License

MIT License - Feel free to use for educational purposes.

## Credits

Built with:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com)
- [Lucide Icons](https://lucide.dev)
