# Firebase Deployment Guide for PremiumAuthorService

## Prerequisites

1. **Node.js** (v18 or higher) installed
2. **Firebase CLI** installed globally
3. **Firebase account** created

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Install Firebase CLI (if not already installed)

```bash
npm install -g firebase-tools
```

## Step 3: Login to Firebase

```bash
firebase login
```

This will open a browser window for you to authenticate with your Google account.

## Step 4: Initialize Firebase Project

If you haven't already initialized Firebase:

```bash
firebase init
```

When prompted:
- Select **Hosting** (use arrow keys and spacebar to select)
- Choose "Use an existing project" or "Create a new project"
- Set public directory to: `.next`
- Configure as a single-page app: **Yes**
- Set up automatic builds and deploys with GitHub: **No** (or Yes if you want)
- Overwrite index.html: **No**

## Step 5: Update Firebase Configuration

The `firebase.json` file is already configured, but you may need to update `.firebaserc` with your actual Firebase project ID:

```json
{
  "projects": {
    "default": "your-firebase-project-id"
  }
}
```

## Step 6: Build the Next.js Application

```bash
npm run build
```

This creates an optimized production build in the `.next` directory.

## Step 7: Export Static Files (Optional - for static hosting)

If you want to use Firebase Hosting with static export:

1. Update `next.config.js`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. Build:
```bash
npm run build
```

3. Update `firebase.json`:
```json
{
  "hosting": {
    "public": "out",
    ...
  }
}
```

## Step 8: Deploy to Firebase

```bash
firebase deploy
```

Or deploy only hosting:

```bash
firebase deploy --only hosting
```

## Step 9: Verify Deployment

After deployment, Firebase will provide you with a hosting URL like:
`https://your-project-id.web.app` or `https://your-project-id.firebaseapp.com`

## Alternative: Using Next.js with Firebase Functions

For server-side rendering and API routes, you can use Firebase Functions:

1. Install Firebase Functions dependencies
2. Create API routes in `app/api/`
3. Deploy functions alongside hosting

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run lint`

### Deployment Errors
- Verify Firebase project ID in `.firebaserc`
- Check Firebase CLI is logged in: `firebase login`
- Ensure build completed successfully: `npm run build`

### Routing Issues
- For static export, ensure all routes are properly configured
- Check `next.config.js` for proper export settings

## Continuous Deployment

To set up automatic deployments:

1. Connect your GitHub repository to Firebase
2. Enable GitHub Actions or use Firebase's built-in CI/CD
3. Configure build commands in Firebase Console

## Environment Variables

For production environment variables:

1. Add them in Firebase Console under Functions/Environment Config
2. Or use `.env.production` file (not recommended for sensitive data)

## Performance Optimization

- Enable Firebase CDN caching
- Optimize images using Next.js Image component
- Use Firebase Hosting's edge caching
- Enable compression in `firebase.json`

## Support

For issues or questions:
- Firebase Documentation: https://firebase.google.com/docs/hosting
- Next.js Documentation: https://nextjs.org/docs
