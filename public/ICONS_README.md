# PWA Icons Required

You need to create two icon files for the PWA to work properly:

## Required Files:
1. **pwa-192x192.png** - 192x192 pixels
2. **pwa-512x512.png** - 512x512 pixels

## Where to Place:
Place both files in the `public/` folder (same directory as this file).

## How to Create Icons:

### Option 1: Online Tools (Easiest)
1. Go to https://www.pwabuilder.com/imageGenerator
2. Upload any square image (logo, icon, etc.)
3. Download the generated icons
4. Rename to `pwa-192x192.png` and `pwa-512x512.png`
5. Place in `public/` folder

### Option 2: Manual Creation
Use any image editor (Photoshop, GIMP, Canva, etc.):
1. Create a square image (192x192 for small, 512x512 for large)
2. Add your library logo or text (e.g., "DL" for Digital Library)
3. Use a professional color scheme (e.g., blue #1e40af)
4. Save as PNG
5. Place in `public/` folder

### Option 3: Simple Placeholder
For quick testing, you can create simple colored squares:
- Solid color background (e.g., #1e40af for blue)
- White text "DL" centered
- Save as PNG in required sizes

## Icon Design Tips:
- Keep it simple and recognizable
- Use high contrast colors
- Ensure text/icons are visible at small sizes
- Square format required
- PNG format with transparency if needed

## After Creating:
1. Place both files in `public/` folder
2. Restart dev server: `npm run dev`
3. Build for production: `npm run build`
4. Icons will be included automatically

## Verification:
After building, check `dist/` folder - you should see the icons there.
