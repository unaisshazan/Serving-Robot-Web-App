# Deployment Instructions

## ⚠️ Node.js Version Requirement

Your current Node.js version (v18.19.0) is incompatible with Firebase CLI v15.0.0. You need Node.js >= 20.0.0.

## Quick Fix Options

### Option 1: Upgrade Node.js (Recommended)
1. Download Node.js 20.x or 22.x from [nodejs.org](https://nodejs.org/)
2. Install it
3. Restart your terminal/IDE
4. Run the deployment commands below

### Option 2: Use nvm (Node Version Manager)
If you have nvm installed:
```bash
nvm install 20
nvm use 20
```

## Deployment Steps

Once Node.js is upgraded, run these commands:

### 1. Login to Firebase (if not already logged in)
```bash
firebase login
```

### 2. Build the Application
```bash
npm run build
```

### 3. Deploy to Firebase Hosting
```bash
firebase deploy --only hosting
```

## Alternative: Manual Deployment

If you can't upgrade Node.js right now, you can:

1. **Build the site** (already done - `out` folder exists)
2. **Use Firebase Console**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project: `premiumauthorservice`
   - Go to Hosting
   - Click "Get started" or "Add another site"
   - Upload the contents of the `out` folder manually

## Build Output

✅ Your site has been successfully built!
- Build output: `out/` directory
- All static files are ready
- Logo and assets included
- Firebase Analytics configured

## Post-Deployment

After deployment, your site will be available at:
- `https://premiumauthorservice.web.app`
- `https://premiumauthorservice.firebaseapp.com`

## Verify Deployment

1. Check Firebase Console > Hosting
2. Visit your site URL
3. Test all pages and functionality
4. Verify Firebase Analytics is tracking

## Troubleshooting

If you encounter issues:
1. Make sure you're logged in: `firebase login`
2. Verify project ID in `.firebaserc` matches your Firebase project
3. Check `firebase.json` configuration
4. Ensure `out` folder contains all files
