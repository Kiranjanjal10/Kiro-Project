import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CategorySelector } from '../../components/CategorySelector';
import { ResultDisplay } from '../../components/ResultDisplay';
import { SwapButton } from '../../components/SwapButton';
import { UnitSelector } from '../../components/UnitSelector';
import { ValueInput } from '../../components/ValueInput';

describe('CategorySelector', () => {
  it('renders all category buttons', () => {
    const mockOnChange = vi.fn();
    render(<CategorySelector selectedCategory="length" onCategoryChange={mockOnChange} />);
    
    expect(screen.getByText('Length')).toBeInTheDocument();
    expect(screen.getByText('Weight')).toBeInTheDocument();
    expect(screen.getByText('Temperature')).toBeInTheDocument();
  });

  it('applies active styling to selected category', () => {
    const mockOnChange = vi.fn();
    render(<CategorySelector selectedCategory="weight" onCategoryChange={mockOnChange} />);
    
    const weightButton = screen.getByText('Weight');
    expect(weightButton).toHaveClass('bg-blue-500', 'text-white');
  });

  it('applies inactive styling to non-selected categories', () => {
    const mockOnChange = vi.fn();
    render(<CategorySelector selectedCategory="weight" onCategoryChange={mockOnChange} />);
    
    const lengthButton = screen.getByText('Length');
    expect(lengthButton).toHaveClass('bg-white', 'text-gray-700');
  });

  it('calls onCategoryChange when a category is clicked', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(<CategorySelector selectedCategory="length" onCategoryChange={mockOnChange} />);
    
    await user.click(screen.getByText('Temperature'));
    expect(mockOnChange).toHaveBeenCalledWith('temperature');
  });
});

describe('ResultDisplay', () => {
  it('displays formatted result with unit when result is provided', () => {
    render(<ResultDisplay result={1000} unit="meters" />);
    
    expect(screen.getByText(/1000 meters/)).toBeInTheDocument();
  });

  it('formats result with appropriate decimal precision', () => {
    render(<ResultDisplay result={1.234567891} unit="km" />);
    
    // Should format to max 6 decimals and remove trailing zeros
    expect(screen.getByText(/1.234568 km/)).toBeInTheDocument();
  });

  it('displays placeholder text when result is null', () => {
    render(<ResultDisplay result={null} unit="meters" />);
    
    expect(screen.getByText('Enter a value to convert')).toBeInTheDocument();
  });

  it('applies correct Tailwind classes for styling', () => {
    const { container } = render(<ResultDisplay result={100} unit="kg" />);
    
    const resultDiv = container.querySelector('.bg-gradient-to-br');
    expect(resultDiv).toBeInTheDocument();
    expect(resultDiv).toHaveClass('border-2', 'border-blue-200', 'rounded-lg');
  });
});

describe('SwapButton', () => {
  it('renders swap button with Lucide icon', () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton onSwap={mockOnSwap} />);
    
    const button = screen.getByRole('button', { name: /swap units/i });
    expect(button).toBeInTheDocument();
    
    // Check that the Lucide icon SVG is rendered
    const svg = button.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('calls onSwap when clicked', async () => {
    const user = userEvent.setup();
    const mockOnSwap = vi.fn();
    render(<SwapButton onSwap={mockOnSwap} />);
    
    await user.click(screen.getByRole('button', { name: /swap units/i }));
    expect(mockOnSwap).toHaveBeenCalledTimes(1);
  });

  it('applies correct Tailwind classes including minimum touch target size', () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton onSwap={mockOnSwap} />);
    
    const button = screen.getByRole('button', { name: /swap units/i });
    expect(button).toHaveClass('min-w-[44px]', 'min-h-[44px]', 'bg-blue-500', 'rounded-lg');
  });
});

describe('UnitSelector', () => {
  const mockUnits = ['meters', 'kilometers', 'miles', 'feet'];

  it('renders all available units as options', () => {
    const mockOnChange = vi.fn();
    render(
      <UnitSelector
        units={mockUnits}
        selectedUnit="meters"
        onChange={mockOnChange}
        label="From"
      />
    );
    
    mockUnits.forEach(unit => {
      expect(screen.getByRole('option', { name: unit })).toBeInTheDocument();
    });
  });

  it('displays the label', () => {
    const mockOnChange = vi.fn();
    render(
      <UnitSelector
        units={mockUnits}
        selectedUnit="meters"
        onChange={mockOnChange}
        label="From Unit"
      />
    );
    
    expect(screen.getByText('From Unit')).toBeInTheDocument();
  });

  it('excludes specified unit from options', () => {
    const mockOnChange = vi.fn();
    render(
      <UnitSelector
        units={mockUnits}
        selectedUnit="meters"
        onChange={mockOnChange}
        label="To"
        excludeUnit="kilometers"
      />
    );
    
    expect(screen.queryByRole('option', { name: 'kilometers' })).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'meters' })).toBeInTheDocument();
  });

  it('calls onChange when a unit is selected', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(
      <UnitSelector
        units={mockUnits}
        selectedUnit="meters"
        onChange={mockOnChange}
        label="From"
      />
    );
    
    await user.selectOptions(screen.getByRole('combobox'), 'kilometers');
    expect(mockOnChange).toHaveBeenCalledWith('kilometers');
  });

  it('applies correct Tailwind classes', () => {
    const mockOnChange = vi.fn();
    render(
      <UnitSelector
        units={mockUnits}
        selectedUnit="meters"
        onChange={mockOnChange}
        label="From"
      />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('border-2', 'border-gray-300', 'rounded-lg', 'bg-white', 'min-h-[44px]');
  });
});

describe('ValueInput', () => {
  it('renders input field with label', () => {
    const mockOnChange = vi.fn();
    render(<ValueInput value="" onChange={mockOnChange} />);
    
    expect(screen.getByLabelText('Value')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter value')).toBeInTheDocument();
  });

  it('displays the current value', () => {
    const mockOnChange = vi.fn();
    render(<ValueInput value="123.45" onChange={mockOnChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('123.45');
  });

  it('calls onChange when value is typed', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(<ValueInput value="" onChange={mockOnChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, '42');
    
    expect(mockOnChange).toHaveBeenCalled();
  });

  it('applies correct Tailwind classes', () => {
    const mockOnChange = vi.fn();
    render(<ValueInput value="" onChange={mockOnChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-2', 'border-gray-300', 'rounded-lg', 'min-h-[44px]');
  });
});
