/**
 * ColorPicker component - color selection slider for settings
 */

import { SliderField } from '@decky/ui';
import { COLOR_PALETTE } from '../constants';

type Palette = readonly { readonly name: string; readonly color: string }[];

/**
 * Find the index of a color in the palette
 */
const findColorIndex = (palette: Palette, searchColor: string): number => {
  const index = palette.findIndex(
    ({ color }) => color.toLowerCase() === searchColor.toLowerCase()
  );
  return Math.max(0, index);
};

/**
 * Get a color slider element for settings
 * @param label - Label for the slider
 * @param currentColor - Currently selected color
 * @param onColorChange - Callback when color changes
 * @param palette - Colors to choose from (default: badge palette)
 * @returns React element for color slider
 */
export const getColorSlider = (
  label: string,
  currentColor: string,
  onColorChange: (color: string) => void,
  palette: Palette = COLOR_PALETTE
): JSX.Element => {
  const currentIndex = findColorIndex(palette, currentColor);
  const currentColorName = palette[currentIndex]?.name || 'Nieznany';

  return window.SP_REACT.createElement(SliderField, {
    label: `${label}: ${currentColorName}`,
    value: currentIndex,
    min: 0,
    max: palette.length - 1,
    step: 1,
    onChange: (value: number) => {
      const selectedColor = palette[value];
      if (selectedColor) {
        onColorChange(selectedColor.color);
      }
    },
    notchCount: palette.length,
    notchLabels: [
      { notchIndex: 0, label: '' },
      { notchIndex: palette.length - 1, label: '' },
    ],
    showValue: false,
  });
};

export default getColorSlider;
