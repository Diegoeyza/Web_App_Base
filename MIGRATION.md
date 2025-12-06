# Migration from Create React App to Next.js 14

This document outlines the migration from Create React App (CRA) to Next.js 14 for improved scalability and performance.

## Why Next.js?

- **Better Performance**: Server-side rendering (SSR) and static generation
- **Improved SEO**: Better crawlability with SSR
- **Smaller Bundle Sizes**: Automatic code splitting and optimization
- **Better Developer Experience**: Fast refresh, built-in routing, API routes
- **Production Ready**: Optimized for production out of the box
- **Active Development**: CRA is deprecated, Next.js is actively maintained

## What Changed

### 1. Project Structure

**Old (CRA):**
```
frontend/
├── src/
│   ├── App.tsx
│   ├── index.tsx
│   ├── pages/
│   ├── components/
│   └── contexts/
└── public/
```

**New (Next.js):**
```
frontend/
├── src/
│   ├── app/              # App Router (Next.js 14)
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── providers.tsx
│   │   ├── login/
│   │   ├── register/
│   │   └── profile/
│   ├── components/
│   ├── contexts/
│   ├── lib/
│   ├── theme/
│   └── types/
└── public/
```

### 2. Routing

**Old (React Router):**
```tsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
  </Routes>
</BrowserRouter>
```

**New (App Router):**
- File-based routing in `src/app/` directory
- Each folder with `page.tsx` becomes a route
- Automatic code splitting per route

### 3. Components

**Client Components:**
- Components using hooks, browser APIs, or event handlers need `'use client'` directive
- Examples: AuthContext, ThemeProvider, Navbar, all page components

**Server Components (default):**
- Components that don't need client-side interactivity
- Better performance, smaller bundle size

### 4. Environment Variables

**Old (CRA):**
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_GOOGLE_CLIENT_ID=...
```

**New (Next.js):**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=...
```

All client-side env vars must start with `NEXT_PUBLIC_`

### 5. Configuration

**package.json scripts:**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

**next.config.js:**
- Standalone output for Docker optimization
- API rewrites to proxy Django backend
- React strict mode enabled

### 6. Docker Configuration

**Development Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

**Production Dockerfile:**
- Multi-stage build (Dockerfile.prod)
- Optimized standalone output
- Smaller final image size

### 7. Material-UI Integration

**Added Emotion integration:**
```json
"@mui/material-nextjs": "^5.14.20"
```

This ensures proper SSR with Material-UI and Next.js.

## Key Files Migrated

### Pages
- ✅ `Home` → `src/app/page.tsx`
- ✅ `Login` → `src/app/login/page.tsx`
- ✅ `Register` → `src/app/register/page.tsx`
- ✅ `Profile` → `src/app/profile/page.tsx`

### Components
- ✅ `Navbar` → Client component with `'use client'`
- ✅ `ProtectedRoute` → Client component using Next.js router
- ✅ `ThemeProvider` → Client component with localStorage

### Contexts
- ✅ `AuthContext` → Client context with Next.js navigation
- ✅ `ThemeContext` → Client context for dark mode

### Services
- ✅ `api.ts` → Updated with SSR-safe token handling
- ✅ `authService.ts` → No changes needed

## Breaking Changes & Fixes

### 1. Navigation
**Old:**
```tsx
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/profile');
```

**New:**
```tsx
import { useRouter } from 'next/navigation';
const router = useRouter();
router.push('/profile');
```

### 2. Client-Side Only Code
```tsx
'use client';

useEffect(() => {
  // Browser APIs only run client-side
  const token = localStorage.getItem('authToken');
}, []);
```

### 3. SSR-Safe API Client
```tsx
// Check if running in browser before accessing localStorage
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('authToken');
}
```

## Testing the Migration

1. **Start the services:**
   ```bash
   docker-compose up --build
   ```

2. **Verify functionality:**
   - ✅ Home page loads
   - ✅ Login/Register work
   - ✅ Google OAuth integration
   - ✅ Protected routes redirect
   - ✅ Dark mode toggle persists
   - ✅ Profile page updates
   - ✅ Navigation works
   - ✅ API calls succeed

3. **Check performance:**
   ```bash
   npm run build
   # Check bundle size and build stats
   ```

## Performance Improvements

### Bundle Size Reduction
- Automatic code splitting per route
- Optimized image loading (use `next/image` for images)
- Tree shaking of unused code

### Loading Performance
- Server-side rendering for initial page load
- Automatic static optimization
- Prefetching of linked pages on hover

### Developer Experience
- Faster hot reload
- Better error messages
- Built-in TypeScript support

## Rollback Plan

If you need to rollback to CRA:

1. Stop containers:
   ```bash
   docker-compose down
   ```

2. Restore old frontend:
   ```bash
   rm -rf frontend
   mv frontend-old frontend
   ```

3. Update docker-compose.yml environment variables back to REACT_APP_*

4. Rebuild:
   ```bash
   docker-compose up --build
   ```

## Production Deployment

For production, use the optimized Dockerfile:

```bash
# Build production image
docker build -f Dockerfile.prod -t webapp-frontend:prod .

# Or update docker-compose.yml to use Dockerfile.prod
```

The production build:
- Uses standalone output (smaller size)
- Runs as non-root user (security)
- Includes only production dependencies
- Optimized with automatic minification and compression

## Next Steps

1. **Consider adding:**
   - Middleware for authentication checks
   - API routes for serverless functions
   - Image optimization with `next/image`
   - Font optimization with `next/font`
   - Incremental Static Regeneration (ISR)

2. **Optimize further:**
   - Add caching strategies
   - Implement proper loading states
   - Add error boundaries
   - Set up monitoring (Vercel Analytics, etc.)

3. **Testing:**
   - Add E2E tests with Playwright
   - Set up CI/CD pipeline
   - Configure preview deployments

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Migration Guide](https://nextjs.org/docs/app/building-your-application/upgrading/app-router-migration)
- [Material-UI with Next.js](https://mui.com/material-ui/integrations/nextjs/)
