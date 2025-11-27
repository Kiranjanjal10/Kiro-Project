# Firebase Setup Guide

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "unit-converter")
4. (Optional) Enable Google Analytics
5. Click "Create project"

## Step 2: Register Your Web App

1. In your Firebase project, click the **Web icon** (`</>`) to add a web app
2. Enter an app nickname (e.g., "Unit Converter Web")
3. (Optional) Check "Also set up Firebase Hosting"
4. Click "Register app"
5. **Copy the Firebase configuration object** - you'll need this!

It will look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Step 3: Enable Authentication

1. In the Firebase Console, go to **Build** → **Authentication**
2. Click "Get started"
3. Click on the **Sign-in method** tab
4. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

## Step 4: Enable Firestore Database (Optional - for future features)

1. In the Firebase Console, go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location closest to your users
5. Click "Enable"

## Step 5: Configure Your App

1. Open `src/config/firebase.ts` in your project
2. Replace the placeholder values with your Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',              // Replace with your actual values
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

## Step 6: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:5173`

3. Click "Sign Up" and create a test account

4. Verify in Firebase Console:
   - Go to **Authentication** → **Users**
   - You should see your newly created user

## Security Notes

⚠️ **Important**: 
- Never commit your Firebase config with real values to public repositories
- For production, use environment variables:
  ```typescript
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    // ... etc
  };
  ```
- Create a `.env` file:
  ```
  VITE_FIREBASE_API_KEY=your_api_key
  VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
  # ... etc
  ```
- Add `.env` to your `.gitignore`

## Firestore Security Rules (Optional)

If you enabled Firestore, update your security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Conversion history per user
    match /users/{userId}/conversions/{conversionId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure you've replaced the placeholder values in `firebase.ts`
- Check that Email/Password authentication is enabled in Firebase Console

### "Firebase: Error (auth/invalid-api-key)"
- Verify your API key is correct
- Check for extra spaces or quotes in the config

### Users not appearing in Firebase Console
- Make sure you're looking at the correct project
- Check the Authentication → Users tab
- Verify your app is using the correct Firebase config

## Next Steps

Once authentication is working:
- Add password reset functionality
- Implement email verification
- Add social login (Google, GitHub, etc.)
- Store conversion history in Firestore for cross-device sync
- Add user profile editing

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
