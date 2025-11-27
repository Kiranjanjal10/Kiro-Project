# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js installed
- Firebase account (free)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Firebase

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Name it "unit-converter"
   - Click "Create project"

2. **Add Web App**
   - Click the web icon (`</>`)
   - Register app as "Unit Converter Web"
   - Copy the config object

3. **Enable Authentication**
   - Go to Build → Authentication
   - Click "Get started"
   - Enable "Email/Password"

4. **Update Config**
   - Open `src/config/firebase.ts`
   - Replace placeholder values with your Firebase config

### Step 3: Run the App
```bash
npm run dev
```

Visit `http://localhost:5173`

### Step 4: Test It Out

**As Guest:**
- Use the converter without logging in
- History saved locally

**Create Account:**
- Click "Sign Up"
- Fill in details
- Access your dashboard

**Login:**
- Click "Login"
- Enter credentials
- View your personalized dashboard

## 📁 Project Structure

```
unit-converter/
├── src/
│   ├── components/        # UI components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   └── ...
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx
│   ├── config/            # Configuration
│   │   ├── firebase.ts
│   │   └── conversions.ts
│   ├── utils/             # Utility functions
│   ├── types/             # TypeScript types
│   └── tests/             # Test files
├── .kiro/specs/           # Feature specifications
└── docs/                  # Documentation
```

## 🎯 Features

### Core Converter
- ✅ Length conversions (meters, km, miles, feet, inches)
- ✅ Weight conversions (kg, grams, pounds, ounces)
- ✅ Temperature conversions (Celsius, Fahrenheit, Kelvin)
- ✅ Real-time conversion
- ✅ Swap units
- ✅ Input validation

### History
- ✅ Save conversions
- ✅ View history
- ✅ Restore previous conversions
- ✅ Delete items
- ✅ Clear all

### Authentication
- ✅ User registration
- ✅ Login/logout
- ✅ Protected dashboard
- ✅ User profile display
- ✅ Guest mode

## 🧪 Testing

Run all tests:
```bash
npm test
```

Run specific test:
```bash
npm test -- history.test.ts
```

## 📚 Documentation

- `FIREBASE_SETUP.md` - Detailed Firebase setup
- `AUTHENTICATION_FEATURE.md` - Auth feature details
- `HISTORY_FEATURE.md` - History feature details
- `.kiro/specs/unit-converter/` - Original specifications

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests
```

### Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Auth**: Firebase Authentication
- **Build**: Vite
- **Testing**: Vitest + Testing Library

## 🔒 Security Notes

⚠️ **Never commit Firebase credentials to public repos!**

For production:
1. Create `.env` file:
   ```
   VITE_FIREBASE_API_KEY=your_key
   VITE_FIREBASE_AUTH_DOMAIN=your_domain
   # ... etc
   ```

2. Update `firebase.ts`:
   ```typescript
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     // ... etc
   };
   ```

3. Add `.env` to `.gitignore`

## 🐛 Troubleshooting

**Firebase errors?**
- Check `FIREBASE_SETUP.md`
- Verify config in `src/config/firebase.ts`
- Ensure Email/Password auth is enabled

**Tests failing?**
- Run `npm install`
- Clear node_modules and reinstall
- Check test output for specific errors

**Build errors?**
- Update dependencies: `npm update`
- Clear cache: `rm -rf node_modules package-lock.json && npm install`

## 📞 Need Help?

Check the documentation files:
- Setup issues → `FIREBASE_SETUP.md`
- Auth questions → `AUTHENTICATION_FEATURE.md`
- History feature → `HISTORY_FEATURE.md`
- Original specs → `.kiro/specs/unit-converter/`

## 🎉 You're Ready!

Your unit converter is now running with:
- ✅ Full conversion functionality
- ✅ Conversion history
- ✅ User authentication
- ✅ Personalized dashboard
- ✅ 132 passing tests

Enjoy building! 🚀
