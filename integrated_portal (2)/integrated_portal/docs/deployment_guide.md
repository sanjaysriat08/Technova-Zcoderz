# Deployment Guide

## Preparation
1. Ensure all your Firebase configuration variables in `src/services/firebase.ts` are set correctly for your production environment.
2. Build the application for production:
   ```bash
   npm run build
   # or
   bun run build
   ```
   This will generate a `dist` folder containing the optimized static assets.

## Deploying to Firebase Hosting
Firebase Hosting is the recommended way to deploy this application, as it integrates perfectly with Firebase Auth and Firestore.

1. Install the Firebase CLI globally if you haven't already:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to your Firebase account:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project root (if not already initialized):
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project.
   - For the public directory, enter `dist`.
   - Configure as a single-page app (rewrite all urls to `/index.html`): **Yes**.
   - Set up automatic builds and deploys with GitHub: **No** (unless you want to set it up).
   - Overwrite `dist/index.html`: **No**.

4. Deploy the application:
   ```bash
   firebase deploy --only hosting
   ```

5. Once deployed, Firebase will provide you with a Hosting URL where your application is live.

## Deploying to GitHub Pages (Alternative)
If you prefer GitHub Pages:
1. Update `vite.config.ts` to include `base: '/your-repo-name/'`.
2. Build the project.
3. Push the `dist` folder to a `gh-pages` branch.
4. Note: React Router might need to use `HashRouter` instead of `BrowserRouter` if you don't have proper redirects configured for SPAs on GitHub Pages.
