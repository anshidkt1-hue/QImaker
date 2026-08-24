# Firebase Cloud Storage Setup Guide

This guide will help you set up Firebase for QImaker to enable cloud storage with cross-device sync.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add Project"**
3. Enter Project Name: `qimaker`
4. Click **"Continue"**
5. Disable Google Analytics (optional)
6. Click **"Create Project"**
7. Wait for project creation to complete

## Step 2: Enable Authentication

1. In Firebase Console, go to **"Authentication"** (left sidebar)
2. Click **"Get Started"**
3. Click **"Email/Password"** provider
4. Enable **"Email/Password"** toggle
5. Click **"Save"**

## Step 3: Create Firestore Database

1. Go to **"Firestore Database"** (left sidebar)
2. Click **"Create Database"**
3. Choose **"Start in test mode"** (for development)
4. Select Region: **"us-central1"** (or nearest to you)
5. Click **"Create"**
6. Wait for database initialization

## Step 4: Get Firebase Config

1. Go to **Project Settings** (gear icon top-left)
2. Click **"Your apps"** section
3. If no web app, click **"Add app"** and select **"Web"**
4. Copy the Firebase config object
5. It should look like:
```javascript
{
  apiKey: "AIzaSyDemoKeyHere",
  authDomain: "qimaker-xxxx.firebaseapp.com",
  projectId: "qimaker-xxxx",
  storageBucket: "qimaker-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}
```

## Step 5: Add Environment Variables

Create a `.env.local` file in your project root:

```bash
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
REACT_APP_FIREBASE_PROJECT_ID=your_project_id_here
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
REACT_APP_FIREBASE_APP_ID=your_app_id_here
```

Replace the values with your Firebase config from Step 4.

## Step 6: Firestore Security Rules

1. Go to **Firestore Database** → **"Rules"** tab
2. Replace the default rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to access only their own data
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

## Step 7: Update App.jsx

The app now supports both:
- **Local Storage** (default if not authenticated)
- **Firebase Cloud** (when user logs in)

No code changes needed! The app will automatically:
- Use local storage if user isn't authenticated
- Sync to cloud when user logs in
- Sync changes across all devices in real-time

## Step 8: Deploy to Vercel

1. Add environment variables to Vercel:
   - Go to Vercel project settings
   - Go to **"Environment Variables"**
   - Add all Firebase environment variables from Step 5
   - Redeploy your app

2. Push changes to GitHub:
```bash
git add .
git commit -m "Add Firebase cloud storage integration"
git push origin main
```

## Testing

1. Visit your app: https://qimaker.vercel.app
2. You'll see a **"Login / Sign Up"** button at the top
3. Create an account with email and password
4. Add some invoices/clients
5. Sign in on another device with the same account
6. Your data will be synced automatically! ✨

## Free Tier Limits

Firebase Free Tier includes:
- ✅ **1 GB storage** for Firestore
- ✅ **50,000 reads/day**
- ✅ **20,000 writes/day**
- ✅ **Unlimited users**
- ✅ Real-time sync

These limits are more than enough for small business use!

## Features Now Available

✅ Cloud storage with automatic sync  
✅ Access data from any device  
✅ Secure user authentication  
✅ Real-time updates across devices  
✅ Automatic backups  
✅ No manual backup needed  

## Troubleshooting

**"Firebase config not found"**
- Check `.env.local` file exists
- Restart dev server: `npm run dev`

**"Authentication failed"**
- Verify Firebase Auth is enabled
- Check Email/Password provider is active

**"Firestore permission denied"**
- Check Firestore Rules are published correctly
- Verify user is authenticated

**"Data not syncing"**
- Check internet connection
- Verify Firestore Rules allow read/write
- Check browser console for errors

## Next Steps

1. Complete the Firebase setup above
2. Test with your account
3. Your app is ready for production use!

For more help: [Firebase Documentation](https://firebase.google.com/docs)
