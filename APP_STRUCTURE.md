# Application Structure Overview

## 🗺️ Route Map

```
┌─────────────────────────────────────────────────────────────┐
│                     Application Routes                       │
└─────────────────────────────────────────────────────────────┘

/ (Homepage - Guest)
├── Unit Converter
├── Conversion History (localStorage)
├── [Login Button] → /login
└── [Sign Up Button] → /register

/login
├── Email/Password Form
├── [Sign In] → /dashboard (on success)
├── [Create Account] → /register
└── [Continue as Guest] → /

/register
├── Name/Email/Password Form
├── [Create Account] → /dashboard (on success)
├── [Sign In] → /login
└── [Continue as Guest] → /

/dashboard (Protected - Requires Auth)
├── Header
│   ├── App Title
│   ├── User Name/Email
│   └── [Logout] → /login
├── Converter Section
│   ├── Category Selector
│   ├── Converter Card
│   └── [Save to History]
├── Account Info Panel
│   ├── Full Name
│   ├── Email
│   └── Member Since
├── Quick Stats Panel
│   └── Total Conversions
└── Conversion History
    ├── View All
    ├── Restore Items
    ├── Delete Items
    └── Clear All
```

## 🏗️ Component Hierarchy

```
App (main.tsx)
│
├── BrowserRouter
│   └── AuthProvider (Authentication Context)
│       └── Routes
│           ├── Route: / → App Component
│           │   ├── Header (with Login/Sign Up)
│           │   ├── CategorySelector
│           │   ├── ConverterCard
│           │   │   ├── ValueInput
│           │   │   ├── UnitSelector (From)
│           │   │   ├── SwapButton
│           │   │   ├── UnitSelector (To)
│           │   │   ├── ResultDisplay
│           │   │   └── [Save Button]
│           │   └── ConversionHistory
│           │
│           ├── Route: /login → Login Component
│           │   └── Login Form
│           │
│           ├── Route: /register → Register Component
│           │   └── Registration Form
│           │
│           └── Route: /dashboard → PrivateRoute
│               └── Dashboard Component
│                   ├── Header (with Logout)
│                   ├── Converter Section
│                   │   ├── CategorySelector
│                   │   └── ConverterCard
│                   ├── Account Info Panel
│                   ├── Quick Stats Panel
│                   └── ConversionHistory
```

## 📁 File Organization

```
unit-converter/
│
├── src/
│   ├── components/              # React Components
│   │   ├── App.tsx             # Guest homepage
│   │   ├── Login.tsx           # Login page
│   │   ├── Register.tsx        # Registration page
│   │   ├── Dashboard.tsx       # User dashboard
│   │   ├── PrivateRoute.tsx    # Route protection
│   │   ├── CategorySelector.tsx
│   │   ├── ConverterCard.tsx
│   │   ├── ValueInput.tsx
│   │   ├── UnitSelector.tsx
│   │   ├── SwapButton.tsx
│   │   ├── ResultDisplay.tsx
│   │   └── ConversionHistory.tsx
│   │
│   ├── contexts/                # React Contexts
│   │   └── AuthContext.tsx     # Auth state management
│   │
│   ├── config/                  # Configuration
│   │   ├── firebase.ts         # Firebase setup
│   │   ├── conversions.ts      # Conversion rates
│   │   └── index.ts
│   │
│   ├── utils/                   # Utility Functions
│   │   ├── conversions.ts      # Conversion logic
│   │   ├── validation.ts       # Input validation
│   │   ├── history.ts          # History management
│   │   └── index.ts
│   │
│   ├── types/                   # TypeScript Types
│   │   ├── conversion.ts       # Conversion types
│   │   ├── history.ts          # History types
│   │   └── index.ts
│   │
│   ├── tests/                   # Test Files
│   │   ├── unit/
│   │   │   ├── conversions.test.ts
│   │   │   ├── validation.test.ts
│   │   │   ├── history.test.ts
│   │   │   └── components.test.tsx
│   │   ├── property/
│   │   │   └── [8 property test files]
│   │   └── integration/
│   │       └── [2 integration test files]
│   │
│   ├── main.tsx                 # App entry point
│   ├── App.tsx                  # Guest homepage
│   ├── App.css
│   └── index.css
│
├── .kiro/specs/                 # Feature Specifications
│   └── unit-converter/
│       ├── requirements.md
│       ├── design.md
│       └── tasks.md
│
├── Documentation/
│   ├── FIREBASE_SETUP.md
│   ├── AUTHENTICATION_FEATURE.md
│   ├── HISTORY_FEATURE.md
│   ├── QUICK_START.md
│   └── AUTHENTICATION_SETUP_COMPLETE.md
│
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🔄 Data Flow

### Authentication Flow

```
User Action → AuthContext → Firebase → Update State → Re-render
     ↓
[Sign Up] → signup() → createUserWithEmailAndPassword()
     ↓
Firebase creates user → onAuthStateChanged() fires
     ↓
currentUser updated → Components re-render
     ↓
Redirect to /dashboard
```

### Conversion Flow

```
User Input → State Update → Calculation → Display Result
     ↓
[Enter Value] → setValue() → useEffect triggers
     ↓
convert() function called → Result calculated
     ↓
setResult() → ResultDisplay updates
     ↓
[Save Button] → saveConversion() → localStorage
     ↓
History updated → ConversionHistory re-renders
```

### History Flow

```
Save → localStorage → Display → Restore/Delete
  ↓
saveConversion() → JSON.stringify() → localStorage.setItem()
  ↓
getHistory() → localStorage.getItem() → JSON.parse()
  ↓
Display in ConversionHistory component
  ↓
[Click Item] → handleRestore() → Update converter state
  ↓
[Delete] → deleteHistoryItem() → Update localStorage
```

## 🎯 State Management

### Global State (AuthContext)
```typescript
{
  currentUser: User | null,      // Firebase user object
  loading: boolean,              // Auth loading state
  signup: Function,              // Create account
  login: Function,               // Sign in
  logout: Function               // Sign out
}
```

### App/Dashboard State
```typescript
{
  category: 'length' | 'weight' | 'temperature',
  value: string,                 // Input value
  fromUnit: string,              // Source unit
  toUnit: string,                // Target unit
  history: ConversionHistoryItem[]  // Conversion history
}
```

### ConverterCard State
```typescript
{
  result: number | null,         // Calculated result
  showSaved: boolean             // Save button feedback
}
```

## 🔐 Authentication States

```
┌─────────────────────────────────────────────────────────┐
│                   Authentication States                  │
└─────────────────────────────────────────────────────────┘

Not Authenticated (currentUser = null)
├── Can access: /, /login, /register
├── Cannot access: /dashboard
└── Redirect: /dashboard → /login

Authenticated (currentUser = User)
├── Can access: /, /login, /register, /dashboard
├── Typical flow: Stay on /dashboard
└── Logout: currentUser = null → Redirect to /login

Loading (loading = true)
├── Initial app load
├── Checking auth state
└── Show nothing until loaded
```

## 📊 Feature Matrix

| Feature | Guest (/) | Dashboard (/dashboard) |
|---------|-----------|------------------------|
| Unit Conversion | ✅ | ✅ |
| Category Selection | ✅ | ✅ |
| Real-time Results | ✅ | ✅ |
| Swap Units | ✅ | ✅ |
| Save History | ✅ | ✅ |
| View History | ✅ | ✅ |
| Restore Conversion | ✅ | ✅ |
| Delete History | ✅ | ✅ |
| User Profile | ❌ | ✅ |
| Account Stats | ❌ | ✅ |
| Logout | ❌ | ✅ |
| Persistent Login | ❌ | ✅ |

## 🎨 UI Layout

### Guest Homepage (/)
```
┌─────────────────────────────────────────────────┐
│  Unit Converter          [Login] [Sign Up]      │
├─────────────────────────────────────────────────┤
│                                                  │
│  [Length] [Weight] [Temperature]                │
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │  Value Input: [_________]              │    │
│  │  From: [Meters ▼]                      │    │
│  │  [⇅ Swap]                              │    │
│  │  To: [Kilometers ▼]                    │    │
│  │  Result: 0.001 km                      │    │
│  │  [Save to History]                     │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  Conversion History                              │
│  ┌────────────────────────────────────────┐    │
│  │  • 100 meters → 0.1 kilometers         │    │
│  │  • 5 kg → 11.023 pounds                │    │
│  └────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

### Dashboard (/dashboard)
```
┌─────────────────────────────────────────────────────────┐
│  🧮 Unit Converter    👤 John Doe    [Logout]          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────────────────┐  ┌──────────────────────┐ │
│  │  Convert Units          │  │  Account Info        │ │
│  │  [Length] [Weight] [Temp]  │  Name: John Doe      │ │
│  │                         │  │  Email: john@...     │ │
│  │  [Converter Card]       │  │  Member: Jan 2024    │ │
│  │                         │  └──────────────────────┘ │
│  │                         │  ┌──────────────────────┐ │
│  │                         │  │  Quick Stats         │ │
│  │                         │  │  Conversions: 42     │ │
│  └─────────────────────────┘  └──────────────────────┘ │
│                                                          │
│  Conversion History                                      │
│  ┌────────────────────────────────────────────────┐    │
│  │  • Length: 100 m → 0.1 km      [x]             │    │
│  │  • Weight: 5 kg → 11.023 lbs   [x]             │    │
│  │  [Clear All]                                    │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Quick Reference

### Start Development
```bash
npm run dev
```

### Run Tests
```bash
npm test
```

### Build for Production
```bash
npm run build
```

### Key URLs
- Homepage: `http://localhost:5173/`
- Login: `http://localhost:5173/login`
- Register: `http://localhost:5173/register`
- Dashboard: `http://localhost:5173/dashboard`

### Important Files to Configure
1. `src/config/firebase.ts` - Add your Firebase credentials
2. `.env` (create) - Store environment variables (production)

---

This structure provides a solid foundation for a production-ready unit converter with authentication! 🎉
