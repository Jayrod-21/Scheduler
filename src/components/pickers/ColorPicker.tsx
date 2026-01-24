/**
 * ColorPicker Component
 * Visual color picker with preset palette and custom color input.
 */

import { useState } from 'react';
import { CATEGORY_COLORS, ADDITIONAL_COLORS } from '../../types/constants';

interface ColorPickerProps {
  selectedColor: string;
  onSelect: (color: string) => void;
}

// Combine all preset colors
const PRESET_COLORS = [
  ...Object.values(CATEGORY_COLORS),
  ...ADDITIONAL_COLORS,
];

export function ColorPicker({ selectedColor, onSelect }: ColorPickerProps) {
  const [customColor, setCustomColor] = useState(selectedColor);
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleCustomColorChange = (color: string) => {
    setCustomColor(color);
    if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
      onSelect(color);
    }
  };

  return (
    <div className="space-y-4">
      {/* Preset Colors Grid */}
      <div className="grid grid-cols-6 gap-2">
        {PRESET_COLORS.map((color) => {
          const isSelected = color === selectedColor;

          return (
            <button
              key={color}
              onClick={() => onSelect(color)}
              className={`
                w-10 h-10 rounded-lg transition-all
                ${isSelected ? 'ring-2 ring-offset-2 ring-[var(--color-amber)]' : ''}
                hover:scale-110
              `}
              style={{ backgroundColor: color }}
              aria-label={`Select color ${color}`}
            />
          );
        })}
      </div>

      {/* Custom Color Section */}
      <div className="pt-3 border-t" style={{ borderColor: 'rgba(44, 36, 22, 0.08)' }}>
        <button
          onClick={() => setShowCustomInput(!showCustomInput)}
          className="text-sm font-medium flex items-center gap-2"
          style={{ color: 'var(--color-ink-light)' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
            />
          </svg>
          Custom Color
          <svg
            className={`w-4 h-4 transition-transform ${showCustomInput ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showCustomInput && (
          <div className="mt-3 flex items-center gap-3">
            {/* Color Preview */}
            <div
              className="w-10 h-10 rounded-lg border"
              style={{
                backgroundColor: customColor,
                borderColor: 'rgba(44, 36, 22, 0.1)',
              }}
            />

            {/* Native Color Picker */}
            <input
              type="color"
              value={customColor}
              onChange={(e) => handleCustomColorChange(e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0"
            />

            {/* Hex Input */}
            <input
              type="text"
              value={customColor}
              onChange={(e) => handleCustomColorChange(e.target.value)}
              placeholder="#FFFFFF"
              className="input flex-1"
              maxLength={7}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ColorPicker;
