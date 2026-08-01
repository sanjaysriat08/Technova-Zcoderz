# Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- npm or bun

## Installation

1. Navigate to the project directory:
   ```bash
   cd integrated_portal
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Configure Firebase:
   - Create a Firebase project in the Firebase Console.
   - Enable Email/Password authentication.
   - Create a Firestore Database.
   - Copy your Firebase configuration object.
   - Open `src/services/firebase.ts` and replace the `firebaseConfig` object with your actual configuration.

4. Start the development server:
   ```bash
   npm run dev
   # or
   bun run dev
   ```

5. Access the application:
   - Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).
   - You can log in using credentials you create in the Firebase Console or register through the app (if registration is enabled).

## Environment Variables
If you prefer to use `.env` files for Firebase config, rename `.env.example` to `.env` and fill in the values, then update `firebase.ts` to use `import.meta.env.VITE_FIREBASE_API_KEY`, etc.
