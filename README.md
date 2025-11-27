# Unit Converter

A modern, responsive web application for converting values between different units of measurement.

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and development server
- **Tailwind CSS v4** - Utility-first styling
- **Lucide React** - Icon library

## Project Structure

```
src/
├── components/     # React components
├── utils/          # Utility functions (conversions, validation)
├── config/         # Configuration files (conversion rates)
├── tests/          # Test files
│   ├── unit/       # Unit tests
│   ├── property/   # Property-based tests
│   └── integration/# Integration tests
├── main.tsx        # Application entry point
└── index.css       # Global styles
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Features

- Convert between Length, Weight, and Temperature units
- Real-time conversion as you type
- Swap source and target units
- Responsive design for mobile and desktop
- Clean, modern interface

## Supported Units

### Length
- Meters, Kilometers, Miles, Feet, Inches

### Weight
- Kilograms, Grams, Pounds, Ounces

### Temperature
- Celsius, Fahrenheit, Kelvin
