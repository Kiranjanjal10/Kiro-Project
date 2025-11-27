# Design Document

## Overview

The Unit Converter is a single-page React application built with Vite, styled with Tailwind CSS, and enhanced with Lucide React icons. The application follows a component-based architecture with clear separation between UI components, conversion logic, and data models. The system uses React hooks for state management and implements real-time conversion through reactive updates.

## Architecture

The application follows a layered architecture:

1. **Presentation Layer**: React components that render the UI
2. **Business Logic Layer**: Conversion functions and validation logic
3. **Data Layer**: Type definitions and conversion rate constants

### Component Hierarchy

```
App
├── CategorySelector
└── ConverterCard
    ├── ValueInput
    ├── UnitSelector (From)
    ├── SwapButton
    ├── UnitSelector (To)
    └── ResultDisplay
```

### State Management

The application uses React's built-in state management (useState) with the following state structure:

```typescript
{
  category: 'length' | 'weight' | 'temperature',
  value: string,
  fromUnit: string,
  toUnit: string
}
```

State is managed at the App level and passed down to child components via props. State updates trigger automatic re-renders and recalculations.

## Components and Interfaces

### App Component

**Responsibilities:**
- Manages global application state
- Coordinates category switching
- Triggers conversion calculations
- Renders CategorySelector and ConverterCard

**Props:** None (root component)

**State:**
```typescript
{
  category: ConversionCategory,
  value: string,
  fromUnit: string,
  toUnit: string
}
```

### CategorySelector Component

**Responsibilities:**
- Displays category options (Length, Weight, Temperature)
- Handles category selection
- Provides visual feedback for active category

**Props:**
```typescript
{
  selectedCategory: ConversionCategory,
  onCategoryChange: (category: ConversionCategory) => void
}
```

### ConverterCard Component

**Responsibilities:**
- Renders the main conversion interface
- Orchestrates child components
- Displays conversion result

**Props:**
```typescript
{
  category: ConversionCategory,
  value: string,
  fromUnit: string,
  toUnit: string,
  onValueChange: (value: string) => void,
  onFromUnitChange: (unit: string) => void,
  onToUnitChange: (unit: string) => void,
  onSwap: () => void
}
```

### ValueInput Component

**Responsibilities:**
- Accepts numeric input from user
- Validates input in real-time
- Provides visual feedback for invalid input

**Props:**
```typescript
{
  value: string,
  onChange: (value: string) => void
}
```

### UnitSelector Component

**Responsibilities:**
- Displays dropdown of available units
- Handles unit selection
- Filters out the opposite unit (from/to)

**Props:**
```typescript
{
  units: string[],
  selectedUnit: string,
  onChange: (unit: string) => void,
  label: string
}
```

### SwapButton Component

**Responsibilities:**
- Provides button to swap from/to units
- Displays swap icon
- Triggers swap operation

**Props:**
```typescript
{
  onSwap: () => void
}
```

### ResultDisplay Component

**Responsibilities:**
- Displays the conversion result
- Formats the result with appropriate precision
- Shows unit labels

**Props:**
```typescript
{
  result: number | null,
  unit: string
}
```

## Data Models

### ConversionCategory Type

```typescript
type ConversionCategory = 'length' | 'weight' | 'temperature';
```

### Unit Configuration

```typescript
interface UnitConfig {
  name: string;
  symbol: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

interface CategoryConfig {
  units: Record<string, UnitConfig>;
  baseUnit: string;
}

const conversionConfig: Record<ConversionCategory, CategoryConfig>;
```

### Conversion Rates

All conversions use a base unit approach:
- **Length**: Meters as base
- **Weight**: Kilograms as base
- **Temperature**: Celsius as base

Each unit defines:
- `toBase`: Function to convert from the unit to base unit
- `fromBase`: Function to convert from base unit to the unit

Example for Length:
```typescript
{
  meters: { toBase: (v) => v, fromBase: (v) => v },
  kilometers: { toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  miles: { toBase: (v) => v * 1609.34, fromBase: (v) => v / 1609.34 },
  feet: { toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  inches: { toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 }
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Category selection updates available units

*For any* conversion category selection, the displayed units should match exactly the unit set defined for that category.

**Validates: Requirements 1.2**

### Property 2: Category switching preserves input value

*For any* category switch operation, the conversion value in the input field should remain unchanged after the switch.

**Validates: Requirements 1.3**

### Property 3: Valid numeric input acceptance

*For any* valid numeric string (positive, negative, or decimal), the input field should accept and store the value.

**Validates: Requirements 2.2**

### Property 4: Invalid input rejection

*For any* non-numeric string, the input validation should reject the value and maintain the previous valid state.

**Validates: Requirements 2.3**

### Property 5: Selected units are mutually exclusive

*For any* unit selection in either the source or target selector, that unit should not appear in the opposite selector's options.

**Validates: Requirements 2.4, 2.5**

### Property 6: State changes trigger recalculation

*For any* change to conversion value, source unit, or target unit, the system should immediately recalculate and update the displayed result.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 7: Swap exchanges units bidirectionally

*For any* pair of selected units (source and target), activating the swap operation should result in the source unit becoming the target unit and the target unit becoming the source unit.

**Validates: Requirements 4.2, 4.3**

### Property 8: Swap preserves input value (Invariant)

*For any* conversion state, performing a swap operation should leave the input value unchanged.

**Validates: Requirements 4.4**

### Property 9: Conversion accuracy

*For any* valid conversion between two units within the same category, the result should match the mathematically correct conversion within a reasonable precision tolerance (0.0001%).

**Validates: Requirements 5.1, 6.1, 7.1**

### Property 10: Conversion round-trip consistency

*For any* value and unit pair, converting from unit A to unit B and then back from unit B to unit A should return a value equal to the original within floating-point precision tolerance.

**Validates: Requirements 5.1, 6.1, 7.1**

## Error Handling

### Input Validation

**Invalid Numeric Input:**
- Non-numeric characters are filtered out during input
- Empty input is treated as 0 for calculation purposes
- Invalid states do not trigger error messages, maintaining a clean UI

**Edge Cases:**
- Very large numbers: Handle up to JavaScript's MAX_SAFE_INTEGER
- Very small numbers: Handle down to JavaScript's MIN_SAFE_INTEGER
- Division by zero: Not applicable in this domain
- Precision: Display results with appropriate decimal places (max 6)

### Unit Selection

**Invalid States:**
- Same unit selected for both source and target: Prevented by UI (units are mutually exclusive)
- No unit selected: Default to first unit in category list

### Category Switching

**State Preservation:**
- Input value is preserved across category changes
- Units reset to category defaults (first unit in each list)
- Result is recalculated with new units

## Testing Strategy

### Unit Testing

Unit tests will verify:
- Individual conversion functions return correct values for known inputs
- Input validation correctly accepts/rejects various input types
- Component rendering with specific props produces expected output
- State updates trigger appropriate re-renders
- Edge cases like empty input, zero values, and negative numbers

Example unit tests:
- Test that converting 1000 meters to kilometers returns 1
- Test that converting 32 Fahrenheit to Celsius returns 0
- Test that empty input displays result area without errors
- Test that Lucide React icons are rendered
- Test that Tailwind CSS classes are applied

### Property-Based Testing

We will use **fast-check** (a property-based testing library for JavaScript/TypeScript) to verify universal properties.

Property-based tests will:
- Generate random valid numeric inputs and verify conversions
- Test conversion round-trips for all unit pairs
- Verify that swap operations preserve invariants
- Test that category switching maintains input values
- Verify mutual exclusivity of unit selections

Configuration:
- Each property test will run a minimum of 100 iterations
- Each test will be tagged with the format: `**Feature: unit-converter, Property {number}: {property_text}**`
- Tests will use custom generators for:
  - Valid numeric strings (positive, negative, decimal)
  - Invalid input strings (non-numeric)
  - Category selections
  - Unit pairs within categories

Example property tests:
- **Feature: unit-converter, Property 9: Conversion accuracy** - For any valid value and unit pair, conversion should be mathematically correct
- **Feature: unit-converter, Property 10: Conversion round-trip consistency** - For any value, converting A→B→A should return the original value

### Integration Testing

Integration tests will verify:
- Complete user flows (select category → enter value → select units → view result)
- Swap button functionality with state updates
- Category switching with unit reset behavior
- Real-time updates across component boundaries

### Test Coverage Goals

- Unit test coverage: 80%+ for conversion logic and validation functions
- Property test coverage: All 10 correctness properties implemented
- Integration test coverage: All major user flows
- Component test coverage: All interactive components

## Technology Stack

### Core Technologies

- **React 18+**: UI framework with hooks for state management
- **Vite**: Build tool and development server
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library

### Testing Libraries

- **Vitest**: Unit testing framework (Vite-native)
- **@testing-library/react**: Component testing utilities
- **fast-check**: Property-based testing library
- **@testing-library/user-event**: User interaction simulation

### Development Tools

- **ESLint**: Code linting
- **Prettier**: Code formatting
- **PostCSS**: CSS processing for Tailwind

## File Structure

```
unit-converter/
├── src/
│   ├── components/
│   │   ├── App.tsx
│   │   ├── CategorySelector.tsx
│   │   ├── ConverterCard.tsx
│   │   ├── ValueInput.tsx
│   │   ├── UnitSelector.tsx
│   │   ├── SwapButton.tsx
│   │   └── ResultDisplay.tsx
│   ├── utils/
│   │   ├── conversions.ts
│   │   ├── validation.ts
│   │   └── types.ts
│   ├── config/
│   │   └── conversionConfig.ts
│   ├── tests/
│   │   ├── unit/
│   │   │   ├── conversions.test.ts
│   │   │   └── validation.test.ts
│   │   ├── property/
│   │   │   └── conversion-properties.test.ts
│   │   └── integration/
│   │       └── converter-flow.test.tsx
│   ├── main.tsx
│   ├── App.css
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Implementation Notes

### Conversion Algorithm

All conversions follow a two-step process:
1. Convert from source unit to base unit using `toBase` function
2. Convert from base unit to target unit using `fromBase` function

This approach ensures consistency and reduces the number of conversion functions needed (N functions per category instead of N² functions).

### State Management Strategy

- Use React's useState for local component state
- Lift state to App component for shared state (category, value, units)
- Use useEffect for side effects (recalculation on state changes)
- Avoid prop drilling by keeping component hierarchy shallow

### Responsive Design Strategy

- Mobile-first approach using Tailwind's responsive prefixes
- Breakpoint at 768px (md:) for desktop layout
- Touch targets minimum 44x44px on mobile
- Card max-width of 600px on desktop for optimal readability

### Performance Considerations

- Debounce input changes if performance issues arise (unlikely for simple calculations)
- Memoize conversion functions if needed (unlikely for this scale)
- Use React.memo for components if unnecessary re-renders occur
- Keep conversion calculations synchronous (no async needed)
