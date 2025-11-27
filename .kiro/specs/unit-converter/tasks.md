# Implementation Plan

- [x] 1. Initialize project with Vite, React, TypeScript, and Tailwind CSS





  - Create new Vite project with React and TypeScript template
  - Install and configure Tailwind CSS with PostCSS
  - Install Lucide React for icons
  - Set up basic project structure with src folders
  - Configure Vite for development
  - _Requirements: 9.3, 9.4_

- [x] 2. Create type definitions and conversion configuration





  - Define TypeScript types for ConversionCategory, UnitConfig, and CategoryConfig
  - Create conversion configuration with all units and conversion functions for Length, Weight, and Temperature
  - Implement base unit conversion approach (toBase/fromBase functions)
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4, 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 3. Implement conversion and validation utilities





  - [x] 3.1 Create conversion function that uses toBase/fromBase approach


    - Write convert function that takes value, fromUnit, toUnit, and category
    - Implement two-step conversion algorithm
    - _Requirements: 5.1, 6.1, 7.1_

  - [x] 3.2 Write property test for conversion accuracy






    - **Property 9: Conversion accuracy**
    - **Validates: Requirements 5.1, 6.1, 7.1**

  - [x] 3.3 Write property test for conversion round-trip consistency






    - **Property 10: Conversion round-trip consistency**
    - **Validates: Requirements 5.1, 6.1, 7.1**

  - [x] 3.4 Create input validation function


    - Write validation logic to accept valid numeric strings
    - Implement rejection logic for non-numeric input
    - _Requirements: 2.2, 2.3_

  - [x] 3.5 Write property test for valid numeric input acceptance






    - **Property 3: Valid numeric input acceptance**
    - **Validates: Requirements 2.2**

  - [x] 3.6 Write property test for invalid input rejection





    - **Property 4: Invalid input rejection**
    - **Validates: Requirements 2.3**

  - [x] 3.7 Write unit tests for conversion utilities






    - Test specific conversion examples (1000m to 1km, 32F to 0C, etc.)
    - Test edge cases (zero, negative numbers, empty input)
    - _Requirements: 5.3, 5.4, 6.3, 6.4, 7.3, 7.4, 7.5_

- [x] 4. Build core UI components





  - [x] 4.1 Create ValueInput component


    - Implement input field with onChange handler
    - Apply Tailwind styling for modern look
    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 4.2 Create UnitSelector component


    - Implement dropdown with unit options
    - Add filtering logic to exclude opposite unit
    - Apply Tailwind styling
    - _Requirements: 2.1, 2.4, 2.5_

  - [x] 4.3 Write property test for unit mutual exclusivity






    - **Property 5: Selected units are mutually exclusive**
    - **Validates: Requirements 2.4, 2.5**

  - [x] 4.4 Create SwapButton component


    - Implement button with swap icon from Lucide React
    - Add onClick handler
    - Apply Tailwind styling with proper touch target size
    - _Requirements: 4.1, 8.4, 9.3_

  - [x] 4.5 Create ResultDisplay component


    - Implement result display area with distinct styling
    - Format numbers with appropriate precision (max 6 decimals)
    - Show unit labels
    - _Requirements: 3.4, 9.2_

  - [x] 4.6 Create CategorySelector component


    - Implement category buttons for Length, Weight, Temperature
    - Add visual feedback for active category
    - Apply Tailwind styling
    - _Requirements: 1.1, 1.2_

  - [x] 4.7 Write unit tests for UI components





    - Test component rendering with various props
    - Test that Lucide icons render correctly
    - Test that Tailwind classes are applied
    - _Requirements: 9.3, 9.4_

- [x] 5. Build ConverterCard component




  - [x] 5.1 Create ConverterCard component structure


    - Compose ValueInput, UnitSelector (x2), SwapButton, and ResultDisplay
    - Implement card layout with Tailwind
    - Pass props from parent to child components
    - _Requirements: 2.1, 9.1_

  - [x] 5.2 Implement conversion calculation logic

    - Add useEffect or calculation function to compute result
    - Trigger recalculation on value, fromUnit, or toUnit changes
    - _Requirements: 3.1, 3.2, 3.3_

  - [x] 5.3 Write property test for state changes triggering recalculation







    - **Property 6: State changes trigger recalculation**
    - **Validates: Requirements 3.1, 3.2, 3.3**

  - [x] 5.4 Implement swap functionality

    - Create swap handler that exchanges fromUnit and toUnit
    - Ensure value is preserved during swap
    - Trigger recalculation after swap
    - _Requirements: 4.2, 4.3, 4.4_

  - [x] 5.5 Write property test for swap unit exchange






    - **Property 7: Swap exchanges units bidirectionally**
    - **Validates: Requirements 4.2, 4.3**

  - [x] 5.6 Write property test for swap value preservation






    - **Property 8: Swap preserves input value (Invariant)**
    - **Validates: Requirements 4.4**

- [x] 6. Build App component with state management





  - [x] 6.1 Create App component with state


    - Initialize state for category, value, fromUnit, toUnit
    - Set default values (length category, empty value, first units)
    - _Requirements: 1.1_

  - [x] 6.2 Implement category switching logic

    - Create category change handler
    - Preserve input value when switching categories
    - Reset units to category defaults
    - Update available units based on category
    - _Requirements: 1.2, 1.3_

  - [x] 6.3 Write property test for category selection updating units






    - **Property 1: Category selection updates available units**
    - **Validates: Requirements 1.2**

  - [x] 6.4 Write property test for category switching preserving value






    - **Property 2: Category switching preserves input value**
    - **Validates: Requirements 1.3**

  - [x] 6.5 Wire up CategorySelector and ConverterCard

    - Pass state and handlers to child components
    - Ensure proper data flow
    - _Requirements: 1.1, 2.1_

  - [x] 6.6 Write integration tests for complete user flows








    - Test full conversion flow (select category → enter value → select units → view result)
    - Test swap functionality with state updates
    - Test category switching behavior
    - _Requirements: 1.1, 1.2, 1.3, 3.1, 4.2_

- [x] 7. Apply responsive design and styling





  - Implement mobile-first responsive layout using Tailwind breakpoints
  - Add centered card layout with max-width for desktop
  - Ensure touch targets are minimum 44x44px
  - Apply consistent spacing and typography
  - Add subtle visual feedback and modern aesthetic
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 9.1, 9.2_

- [x] 8. Set up testing infrastructure



  - Install Vitest, @testing-library/react, fast-check, and @testing-library/user-event
  - Configure Vitest with React support
  - Set up test file structure (unit, property, integration folders)
  - Configure fast-check to run 100 iterations per property test
  - _Requirements: All testing requirements_

- [x] 9. Final polish and verification



  - Review all components for accessibility
  - Verify responsive behavior on different screen sizes
  - Test all conversion formulas with known values
  - Ensure all Tailwind styles are applied correctly
  - Verify Lucide icons display properly
  - _Requirements: 8.1, 8.2, 9.1, 9.3, 9.4_

- [x] 10. Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.
