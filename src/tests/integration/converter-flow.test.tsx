import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../App';

describe('Integration Tests - Complete User Flows', () => {
  describe('Full conversion flow', () => {
    it('should complete full conversion flow: select category → enter value → select units → view result', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Step 1: Select category (Weight)
      const weightButton = screen.getByRole('button', { name: /weight/i });
      await user.click(weightButton);

      // Step 2: Enter value
      const input = screen.getByRole('textbox');
      await user.clear(input);
      await user.type(input, '1');

      // Step 3: Select units (kilograms to pounds)
      const fromSelects = screen.getAllByRole('combobox');
      const fromSelect = fromSelects[0];
      const toSelect = fromSelects[1];

      await user.selectOptions(fromSelect, 'kilograms');
      await user.selectOptions(toSelect, 'pounds');

      // Step 4: Verify result is displayed (1kg ≈ 2.20462lb)
      expect(screen.getByText(/2\.20/)).toBeInTheDocument();
      expect(screen.getByText(/lb/)).toBeInTheDocument();
    });

    it('should handle length conversion flow', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Length is default category, so just enter value and select units
      const input = screen.getByRole('textbox');
      await user.type(input, '1000');

      // Select meters to kilometers
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'meters');
      await user.selectOptions(selects[1], 'kilometers');

      // Verify result (1000m = 1km)
      expect(screen.getByText(/1/)).toBeInTheDocument();
      expect(screen.getByText(/km/)).toBeInTheDocument();
    });

    it('should handle temperature conversion flow', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Select temperature category
      const tempButton = screen.getByRole('button', { name: /temperature/i });
      await user.click(tempButton);

      // Enter value
      const input = screen.getByRole('textbox');
      await user.type(input, '0');

      // Select celsius to fahrenheit
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'celsius');
      await user.selectOptions(selects[1], 'fahrenheit');

      // Verify result (0°C = 32°F)
      expect(screen.getByText(/32/)).toBeInTheDocument();
      expect(screen.getByText(/°F/)).toBeInTheDocument();
    });
  });

  describe('Swap functionality with state updates', () => {
    it('should swap units and recalculate result', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Enter value
      const input = screen.getByRole('textbox');
      await user.type(input, '1');

      // Select meters to kilometers
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'meters');
      await user.selectOptions(selects[1], 'kilometers');

      // Initial result: 1m = 0.001km
      expect(screen.getByText(/0\.001/)).toBeInTheDocument();

      // Click swap button
      const swapButton = screen.getByRole('button', { name: /swap/i });
      await user.click(swapButton);

      // After swap: 1km = 1000m
      // Find the result by looking for the text that contains both the number and unit
      expect(screen.getByText(/1000\s+m/)).toBeInTheDocument();
    });

    it('should preserve input value during swap', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Enter value
      const input = screen.getByRole('textbox');
      await user.type(input, '42.5');

      // Click swap button
      const swapButton = screen.getByRole('button', { name: /swap/i });
      await user.click(swapButton);

      // Verify input value is preserved
      expect(input).toHaveValue('42.5');
    });

    it('should swap units correctly for weight category', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Select weight category
      const weightButton = screen.getByRole('button', { name: /weight/i });
      await user.click(weightButton);

      // Enter value
      const input = screen.getByRole('textbox');
      await user.type(input, '1');

      // Select kilograms to pounds
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'kilograms');
      await user.selectOptions(selects[1], 'pounds');

      // Get initial result (1kg ≈ 2.20462lb)
      const resultBefore = screen.getByText(/2\.20/);
      expect(resultBefore).toBeInTheDocument();

      // Click swap button
      const swapButton = screen.getByRole('button', { name: /swap/i });
      await user.click(swapButton);

      // After swap: 1lb ≈ 0.453592kg
      expect(screen.getByText(/0\.45/)).toBeInTheDocument();
    });
  });

  describe('Category switching behavior', () => {
    it('should preserve input value when switching categories', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Enter value in length category
      const input = screen.getByRole('textbox');
      await user.type(input, '123.45');

      // Switch to weight category
      const weightButton = screen.getByRole('button', { name: /weight/i });
      await user.click(weightButton);

      // Verify input value is preserved
      expect(input).toHaveValue('123.45');

      // Switch to temperature category
      const tempButton = screen.getByRole('button', { name: /temperature/i });
      await user.click(tempButton);

      // Verify input value is still preserved
      expect(input).toHaveValue('123.45');
    });

    it('should reset units to category defaults when switching', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Start with length category, select specific units
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'kilometers');
      await user.selectOptions(selects[1], 'miles');

      // Switch to weight category
      const weightButton = screen.getByRole('button', { name: /weight/i });
      await user.click(weightButton);

      // Verify units are reset to weight category defaults (first two units)
      expect(selects[0]).toHaveValue('milligrams');
      expect(selects[1]).toHaveValue('grams');
    });

    it('should update available units when switching categories', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Start with length category - verify length units are available
      let selects = screen.getAllByRole('combobox');
      let fromSelect = selects[0];
      expect(fromSelect.querySelector('option[value="meters"]')).toBeTruthy();
      expect(fromSelect.querySelector('option[value="kilometers"]')).toBeTruthy();

      // Switch to temperature category
      const tempButton = screen.getByRole('button', { name: /temperature/i });
      await user.click(tempButton);

      // Re-query the selects after category change
      selects = screen.getAllByRole('combobox');
      fromSelect = selects[0];

      // Verify temperature units are now available
      expect(fromSelect.querySelector('option[value="celsius"]')).toBeTruthy();
      expect(fromSelect.querySelector('option[value="kelvin"]')).toBeTruthy();

      // Verify length units are no longer available
      expect(fromSelect.querySelector('option[value="meters"]')).toBeFalsy();
      expect(fromSelect.querySelector('option[value="kilometers"]')).toBeFalsy();
    });

    it('should recalculate result after category switch', async () => {
      const user = userEvent.setup();
      render(<App />);

      // Enter value in length category
      const input = screen.getByRole('textbox');
      await user.type(input, '100');

      // Select meters to kilometers
      const selects = screen.getAllByRole('combobox');
      await user.selectOptions(selects[0], 'meters');
      await user.selectOptions(selects[1], 'kilometers');

      // Verify initial result (100m = 0.1km)
      expect(screen.getByText(/0\.1/)).toBeInTheDocument();

      // Switch to weight category
      const weightButton = screen.getByRole('button', { name: /weight/i });
      await user.click(weightButton);

      // Result should be recalculated with weight units (100mg = 0.1g)
      // Find the result by looking for the text that contains both the number and unit
      expect(screen.getByText(/0\.1\s+g/)).toBeInTheDocument();
    });
  });
});
