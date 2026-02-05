# Deployment Guide

This guide covers deploying the Digital Library PWA using free-tier hosting services.

## Prerequisites

- Supabase project set up and configured
- Environment variables ready
- Code pushed to a Git repository (GitHub recommended)

## Option 1: Vercel (Recommended - Easiest)

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-github-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Configure:
     - Framework Preset: Vite
     - Root Directory: `./`
   - Add Environment Variables:
     - `VITE_SUPABASE_URL` = your Supabase project URL
     - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
   - Click "Deploy"

3. **Done!** Your app will be live at `your-project.vercel.app`

### Custom Domain (Optional):
   - Go to Project Settings → Domains
   - Add your domain (free)

---

## Option 2: Netlify

### Steps:

1. **Push to GitHub** (same as Vercel)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Advanced" → "New variable":
     - `VITE_SUPABASE_URL` = your Supabase project URL
     - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
   - Click "Deploy site"

3. **Done!** Your app will be live at `your-project.netlify.app`

---

## Option 3: GitHub Pages

### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update vite.config.js**
   ```js
   export default defineConfig({
     base: '/your-repo-name/', // Replace with your GitHub repo name
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: gh-pages branch
   - Save

Your app will be at: `https://your-username.github.io/your-repo-name/`

---

## Option 4: Supabase Hosting (Beta)

### Steps:

1. **Install Supabase CLI**
   ```bash
   npm install -g supabase
   ```

2. **Login**
   ```bash
   supabase login
   ```

3. **Link Project**
   ```bash
   supabase link --project-ref your-project-ref
   ```
   Find project ref in Supabase dashboard → Settings → General

4. **Build**
   ```bash
   npm run build
   ```

5. **Deploy** (if available in your region)
   ```bash
   supabase functions deploy
   ```
   Or use the Supabase dashboard → Hosting

---

## Environment Variables

All hosting platforms need these environment variables:

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anon/public key

**Important**: These start with `VITE_` so they're included in the build.

---

## Post-Deployment Checklist

- [ ] App loads without errors
- [ ] Supabase connection works (check browser console)
- [ ] Students can browse materials
- [ ] Lecturers can login
- [ ] File uploads work
- [ ] PWA can be installed (HTTPS required)
- [ ] Offline mode works after first visit
- [ ] Mobile responsive design works

---

## Testing PWA Installation

1. Visit your deployed site on mobile
2. Open browser menu
3. Look for "Add to Home Screen" or "Install App"
4. Install and verify it opens fullscreen

---

## Custom Domain Setup

### Vercel:
1. Project Settings → Domains
2. Add your domain
3. Follow DNS instructions

### Netlify:
1. Domain Settings → Add custom domain
2. Configure DNS records
3. SSL auto-provisioned

### GitHub Pages:
1. Repository Settings → Pages
2. Enter custom domain
3. Configure DNS (A/CNAME records)

---

## Free Tier Limits

### Vercel:
- 100GB bandwidth/month
- Unlimited requests
- Automatic HTTPS

### Netlify:
- 100GB bandwidth/month
- 300 build minutes/month
- Automatic HTTPS

### GitHub Pages:
- 1GB storage
- 100GB bandwidth/month
- Automatic HTTPS

### Supabase:
- 500MB database
- 1GB file storage
- 50MB max file size

All free tiers are sufficient for MVP and small-to-medium usage.

---

## Troubleshooting Deployment

### Build fails:
- Check build logs for errors
- Ensure all dependencies are in package.json
- Verify Node.js version (18+)

### Environment variables not working:
- Verify they're set in hosting platform settings
- Restart deployment after adding variables
- Check variable names start with `VITE_`

### PWA not installing:
- Must use HTTPS (automatic on all platforms above)
- Check manifest.json in `dist` folder
- Verify service worker is registered

### Supabase connection fails:
- Check CORS settings in Supabase dashboard
- Verify project URL and keys are correct
- Check browser console for specific errors
