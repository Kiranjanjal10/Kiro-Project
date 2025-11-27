# Authentication Feature

## Overview

Added Firebase Authentication with user registration, login, and a personalized dashboard.

## Features Implemented

### 1. User Registration (`src/components/Register.tsx`)
- Email and password registration
- Display name collection
- Password confirmation validation
- Minimum password length (6 characters)
- Error handling for:
  - Email already in use
  - Weak passwords
  - Password mismatch
- Link to login page
- "Continue as guest" option

### 2. User Login (`src/components/Login.tsx`)
- Email and password authentication
- Error handling for invalid credentials
- Link to registration page
- "Continue as guest" option
- Automatic redirect to dashboard on success

### 3. User Dashboard (`src/components/Dashboard.tsx`)
- **Header Section**:
  - App branding
  - User display name/email
  - Logout button

- **Converter Section**:
  - Full unit converter functionality
  - Category selection
  - Real-time conversion
  - Save to history

- **Account Info Panel**:
  - User's full name
  - Email address
  - Member since date

- **Quick Stats Panel**:
  - Total conversions count

- **Conversion History**:
  - View all saved conversions
  - Restore previous conversions
  - Delete individual items
  - Clear all history

### 4. Authentication Context (`src/contexts/AuthContext.tsx`)
- Centralized auth state management
- React Context API for global auth state
- Functions:
  - `signup(email, password, displayName)` - Create new account
  - `login(email, password)` - Sign in
  - `logout()` - Sign out
  - `currentUser` - Current user object
  - `loading` - Loading state

### 5. Protected Routes (`src/components/PrivateRoute.tsx`)
- Redirects unauthenticated users to login
- Protects dashboard route
- Seamless navigation after login

### 6. Routing (`src/main.tsx`)
- `/` - Guest converter (no login required)
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard (requires authentication)

## File Structure

```
src/
├── components/
│   ├── Login.tsx              # Login page
│   ├── Register.tsx           # Registration page
│   ├── Dashboard.tsx          # User dashboard
│   ├── PrivateRoute.tsx       # Route protection
│   └── ...existing components
├── contexts/
│   └── AuthContext.tsx        # Auth state management
├── config/
│   └── firebase.ts            # Firebase configuration
└── main.tsx                   # App routing setup
```

## Setup Instructions

### 1. Install Dependencies

Already installed:
```bash
npm install firebase react-router-dom
```

### 2. Configure Firebase

Follow the detailed guide in `FIREBASE_SETUP.md`:

1. Create a Firebase project
2. Enable Email/Password authentication
3. Copy your Firebase config
4. Update `src/config/firebase.ts` with your credentials

### 3. Run the Application

```bash
npm run dev
```

## User Flow

### New User Registration
1. Visit homepage → Click "Sign Up"
2. Fill in name, email, password
3. Submit form
4. Automatically logged in and redirected to dashboard

### Existing User Login
1. Visit homepage → Click "Login"
2. Enter email and password
3. Submit form
4. Redirected to dashboard

### Guest Usage
1. Visit homepage
2. Use converter without logging in
3. History stored locally (not synced)
4. Can sign up/login anytime

### Dashboard Usage
1. Access full converter functionality
2. View account information
3. See conversion statistics
4. Manage conversion history
5. Logout when done

## Security Features

- **Password Requirements**: Minimum 6 characters
- **Protected Routes**: Dashboard requires authentication
- **Secure Authentication**: Handled by Firebase
- **Error Handling**: User-friendly error messages
- **Session Management**: Automatic session persistence

## Future Enhancements

### Authentication
- [ ] Password reset/forgot password
- [ ] Email verification
- [ ] Social login (Google, GitHub, Facebook)
- [ ] Two-factor authentication
- [ ] Profile editing (change name, email, password)

### Dashboard
- [ ] Sync history to Firestore (cross-device)
- [ ] Conversion statistics and charts
- [ ] Favorite conversions
- [ ] Export history to CSV/JSON
- [ ] Dark mode toggle
- [ ] Custom conversion presets

### User Experience
- [ ] Remember me checkbox
- [ ] Auto-save conversions
- [ ] Keyboard shortcuts
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers

## Testing

Current tests still pass for core converter functionality. Additional tests needed for:
- [ ] Authentication flow tests
- [ ] Protected route tests
- [ ] Dashboard component tests
- [ ] Context provider tests

## API Reference

### AuthContext

```typescript
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
```

### Usage Example

```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { currentUser, login, logout } = useAuth();
  
  if (currentUser) {
    return <div>Welcome, {currentUser.displayName}!</div>;
  }
  
  return <button onClick={() => login(email, password)}>Login</button>;
}
```

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Update `src/config/firebase.ts` with your Firebase credentials
- See `FIREBASE_SETUP.md` for detailed instructions

### Redirect loop on login
- Clear browser cache and localStorage
- Check that Firebase config is correct

### "Module not found" errors
- Run `npm install` to ensure all dependencies are installed
- Restart the dev server

## Resources

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [React Router Documentation](https://reactrouter.com/)
- [Firebase Console](https://console.firebase.google.com/)
