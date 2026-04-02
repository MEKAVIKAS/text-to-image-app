# Deployment Checklist

## Pre-Deployment Verification ✅

- [x] App builds successfully (`npm run build`)
- [x] No console errors
- [x] No linting errors (`npm run lint`)
- [x] API integration working (Hugging Face endpoint configured)
- [x] UI properly aligned and responsive
- [x] Environment variables configured (.env.local)

## Application Details

- **Build Output:** `dist/` folder
- **Entry Point:** `dist/index.html`
- **Environment Variables Needed:** `VITE_HF_API_KEY`

## Deployment Instructions

### Option A: Deploy with Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/text-to-image-app.git
   git branch -M main
   git push -u origin main
   ```

2. **Create Vercel Project:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Select "Add Framework Preset" → "Vite"
   - Click "Deploy"

3. **Add Environment Variables:**
   - In Vercel dashboard, go to your project
   - Settings → "Environment Variables"
   - Add: `VITE_HF_API_KEY` = your Hugging Face token
   - Click "Save"
   - Redeploy from "Deployments" tab

4. **Get Live URL:**
   - Your app will be live at the provided Vercel URL

### Option B: Deploy with Netlify

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Deploy manually"
   - Drag and drop the `dist` folder
   - Wait for deployment to complete

3. **Add Environment Variables:**
   - Go to Site Settings → Build & Deploy → Environment
   - Click "Edit variables"
   - Add: `VITE_HF_API_KEY` = your Hugging Face token
   - Redeploy by going to Deploys → Trigger deploy

4. **Get Live URL:**
   - Your live URL will be shown in the Netlify dashboard

## Testing After Deployment

1. Visit the live URL
2. Test the image generation with a simple prompt (e.g., "a cat wearing a hat")
3. Verify the image displays correctly
4. Test error handling by submitting an empty prompt
5. Check that all UI elements are styled correctly

## Troubleshooting Deployment Issues

**"API key not configured" error:**
- Ensure environment variable is set correctly in deployment platform
- Check variable name is exactly `VITE_HF_API_KEY`
- Redeploy after adding/updating environment variables

**Images not generating on production:**
- Verify your Hugging Face token is valid
- Make sure your HF account has sufficient API quota
- Check browser console for CORS or network errors

**Styling looks broken:**
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Check that CSS files are loading (200 status in Network tab)

## Performance Notes

- Production build size: ~193KB (uncompressed), ~61KB (gzipped)
- Cold start should be < 5 seconds
- Image generation time depends on HF model availability (usually 10-30 seconds)
