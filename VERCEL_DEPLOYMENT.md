# Vercel Deployment Guide

This guide covers deploying the Next.js frontend to Vercel while keeping the Django backend on a separate hosting service.

## Prerequisites

1. Vercel account (free tier works)
2. Django backend deployed (Railway, Render, AWS, DigitalOcean, etc.)
3. PostgreSQL database accessible from your backend
4. Google OAuth credentials configured for production URLs

## Step 1: Deploy Django Backend First

Before deploying to Vercel, deploy your Django backend to a service like:
- **Railway** (recommended for beginners)
- **Render**
- **DigitalOcean App Platform**
- **AWS Elastic Beanstalk**
- **Heroku**

Make note of your backend URL (e.g., `https://your-app.railway.app`)

## Step 2: Update Backend CORS Settings

Update `backend/core/settings.py`:

```python
# Production CORS settings
CORS_ALLOWED_ORIGINS = [
    'https://your-app.vercel.app',  # Your Vercel domain
    'http://localhost:3000',         # Keep for local dev
]

# Add your Vercel domain to CSRF trusted origins
CSRF_TRUSTED_ORIGINS = [
    'https://your-app.vercel.app',
    'http://localhost:3000',
]
```

## Step 3: Update Google OAuth Credentials

In [Google Cloud Console](https://console.cloud.google.com/):

1. Add to **Authorized JavaScript origins**:
   - `https://your-app.vercel.app`
   - `https://your-backend.railway.app` (or your backend URL)

2. Add to **Authorized redirect URIs**:
   - `https://your-backend.railway.app/api/auth/google/`

## Step 4: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend directory
cd frontend

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (Select your account)
# - Link to existing project? No
# - Project name? (Accept default or customize)
# - Directory? ./
# - Override settings? No
```

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your Git repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

## Step 5: Configure Environment Variables

In Vercel Dashboard → Your Project → Settings → Environment Variables:

Add these variables:

```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
```

**Important**: Make sure these match across:
- Production values in Vercel
- Development values in your local `.env`

## Step 6: Redeploy

After adding environment variables:

```bash
# Trigger a new deployment
vercel --prod
```

Or use the Vercel Dashboard → Deployments → Redeploy

## Verifying Deployment

1. **Check frontend**: Visit `https://your-app.vercel.app`
2. **Test API calls**: Open browser DevTools → Network tab
3. **Verify Google OAuth**: Try logging in with Google
4. **Check backend logs**: Ensure CORS isn't blocking requests

## Common Issues & Solutions

### Issue: API calls fail with CORS errors

**Solution**: Verify `CORS_ALLOWED_ORIGINS` in Django includes your Vercel URL

```python
CORS_ALLOWED_ORIGINS = [
    'https://your-app.vercel.app',
    'https://www.your-app.vercel.app',  # Add www variant if using
]
```

### Issue: Google OAuth fails

**Solution**: 
1. Check Google Console has correct redirect URIs
2. Verify `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in Vercel matches Google Console
3. Ensure backend `/api/auth/google/` endpoint is accessible

### Issue: Environment variables not working

**Solution**: 
1. All client-side variables MUST start with `NEXT_PUBLIC_`
2. Redeploy after adding variables
3. Check Vercel logs for build errors

### Issue: 404 errors on page refresh

**Solution**: This shouldn't happen with Next.js App Router, but if it does:
- Check `next.config.js` doesn't have conflicting settings
- Verify routes are in `src/app/` directory with `page.tsx` files

## Custom Domain (Optional)

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain (e.g., `myapp.com`)
3. Follow DNS configuration instructions
4. Update Google OAuth and Django CORS with new domain

## Production Checklist

- [ ] Backend deployed and accessible
- [ ] Database migrated (`python manage.py migrate`)
- [ ] Django `DEBUG=False` in production
- [ ] Django `SECRET_KEY` is secure (not the default)
- [ ] `ALLOWED_HOSTS` includes backend domain
- [ ] `CORS_ALLOWED_ORIGINS` includes Vercel domain
- [ ] Google OAuth credentials updated
- [ ] Environment variables set in Vercel
- [ ] Frontend deployed successfully
- [ ] Test login/register flows
- [ ] Test Google OAuth
- [ ] Test protected routes
- [ ] Test dark mode toggle
- [ ] Check browser console for errors
- [ ] Test on mobile devices

## Monitoring & Logs

**Vercel Logs:**
```bash
vercel logs your-app.vercel.app
```

**Or in Dashboard:**
Vercel → Your Project → Deployments → Click deployment → Runtime Logs

## Updating Your App

When you push to your Git repository's main branch, Vercel will automatically:
1. Pull the latest code
2. Install dependencies
3. Build the Next.js app
4. Deploy to production

For manual deployments:
```bash
cd frontend
vercel --prod
```

## Cost Considerations

**Vercel Free Tier includes:**
- Unlimited deployments
- 100GB bandwidth/month
- Serverless function execution
- Custom domains
- SSL certificates

**Upgrades needed for:**
- Higher bandwidth
- Team collaboration
- Advanced analytics
- Edge middleware (if you add it later)

## Alternative: Full Stack on Single Platform

If you prefer everything on one platform:

**Option 1: Deploy both to Railway**
- Deploy Django backend
- Deploy Next.js frontend
- Single platform, easier management

**Option 2: Deploy both to Render**
- Web service for Django
- Static site or web service for Next.js
- Free tier available

**Option 3: Vercel + Vercel Postgres**
- Use Vercel's database
- Convert backend to Next.js API routes
- All-in-one Vercel deployment

## Environment Files Summary

**Local Development:**
- Root `.env` → Docker Compose
- `frontend/.env.local` → Local `npm run dev`

**Vercel Production:**
- Configure in Vercel Dashboard
- No `.env` files needed in repository

**Backend Production:**
- Configure in your hosting platform (Railway, Render, etc.)
- Set `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `DATABASE_URL`

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Support](https://vercel.com/support)
