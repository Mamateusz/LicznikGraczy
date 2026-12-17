/**
 * Settings component - plugin configuration UI
 * Refactored to use useSettings hook and reduce repetition
 */

import {
  PanelSection,
  PanelSectionRow,
  DropdownItem,
  SliderField,
  SingleDropdownOption,
  ToggleField,
  ButtonItem,
} from '@decky/ui';
import { useSettings } from '../hooks/useSettings';
import { Settings as SettingsType } from '../utils/Settings';
import { CACHE } from '../utils/Cache';
import { iconOptions } from '../utils/IconUtils';
import { getColorSlider } from './ColorPicker';
import { BADGE_POSITIONS, TEXT_ICON_PALETTE } from '../constants';

const { useCallback, useMemo } = window.SP_REACT;

// Position options for dropdown
const positionOptions = BADGE_POSITIONS.map(({ value, label }) => ({
  data: value,
  label,
}));

// Slider notch configurations
const SIZE_NOTCHES = [
  { notchIndex: 0, label: 'Mały' },
  { notchIndex: 4, label: 'Domyślny' },
  { notchIndex: 8, label: 'Duży' },
];

const HORIZONTAL_NOTCHES = [
  { notchIndex: 0, label: '0%' },
  { notchIndex: 20, label: '20%' },
  { notchIndex: 40, label: '40%' },
];

const VERTICAL_NOTCHES = [
  { notchIndex: 0, label: '-50px' },
  { notchIndex: 75, label: '25px' },
  { notchIndex: 150, label: '100px' },
];

/**
 * Helper to create a toggle field row
 */
const createToggleRow = (
  key: string,
  label: string,
  description: string,
  checked: boolean,
  onChange: (value: boolean) => void
) =>
  window.SP_REACT.createElement(
    PanelSectionRow,
    { key },
    window.SP_REACT.createElement(ToggleField, {
      label,
      description,
      checked,
      onChange,
    })
  );

/**
 * Helper to create a slider field row
 */
const createSliderRow = (
  key: string,
  label: string,
  description: string,
  value: number,
  min: number,
  max: number,
  step: number,
  onChange: (value: number) => void,
  notchLabels: Array<{ notchIndex: number; label: string }>
) =>
  window.SP_REACT.createElement(
    PanelSectionRow,
    { key },
    window.SP_REACT.createElement(SliderField, {
      label,
      description,
      value,
      min,
      max,
      step,
      onChange,
      notchLabels,
      showValue: true,
    })
  );

/**
 * Helper to create a dropdown field row
 */
const createDropdownRow = (
  key: string,
  label: string,
  description: string,
  options: Array<{ data: string; label: string }>,
  selectedOption: string,
  onChange: (newValue: SingleDropdownOption) => void
) =>
  window.SP_REACT.createElement(
    PanelSectionRow,
    { key },
    window.SP_REACT.createElement(DropdownItem, {
      label,
      description,
      rgOptions: options,
      selectedOption,
      onChange,
    })
  );

export const Settings = () => {
  const { settings, updateSetting, resetSettings } = useSettings();

  // Memoized update handlers
  const handleToggle = useCallback(
    (key: keyof SettingsType) => (value: boolean) => updateSetting(key, value as SettingsType[typeof key]),
    [updateSetting]
  );

  const handleSlider = useCallback(
    (key: keyof SettingsType) => (value: number) => updateSetting(key, value as SettingsType[typeof key]),
    [updateSetting]
  );

  const handleDropdown = useCallback(
    (key: keyof SettingsType) => (newValue: SingleDropdownOption) =>
      updateSetting(key, newValue.data as SettingsType[typeof key]),
    [updateSetting]
  );

  const handleColorChange = useCallback(
    (key: keyof SettingsType) => (color: string) => updateSetting(key, color as SettingsType[typeof key]),
    [updateSetting]
  );

  // Library Badge Section
  const libraryBadgeSection = useMemo(
    () =>
      window.SP_REACT.createElement(
        PanelSection,
        { title: 'Plakietka w bibliotece', key: 'library-badge-settings' },
        [
          createToggleRow(
            'show-library-badge-row',
            'Pokaż plakietkę w bibliotece',
            'Wyświetla liczbę graczy na stronie gry w bibliotece',
            settings.showLibraryCount,
            handleToggle('showLibraryCount')
          ),

          settings.showLibraryCount &&
            createDropdownRow(
              'position-row',
              'Położenie plakietki',
              'Wybierz, gdzie ma się pojawiać plakietka z liczbą graczy',
              positionOptions,
              settings.badgePosition,
              handleDropdown('badgePosition')
            ),

          settings.showLibraryCount &&
            createDropdownRow(
              'library-icon-row',
              'Ikona plakietki',
              'Wybierz ikonę wyświetlaną na plakietce w bibliotece',
              iconOptions,
              settings.libraryIconType,
              handleDropdown('libraryIconType')
            ),

          settings.showLibraryCount &&
            createToggleRow(
              'enable-animation-row',
              'Płynna animacja licznika',
              'Animuje zmianę liczby graczy przy odświeżeniu',
              settings.enableCountAnimation,
              handleToggle('enableCountAnimation')
            ),

          settings.showLibraryCount &&
            createSliderRow(
              'size-row',
              'Rozmiar plakietki',
              'Dopasuj wielkość plakietki',
              settings.badgeSize,
              0.7,
              1.5,
              0.1,
              handleSlider('badgeSize'),
              SIZE_NOTCHES
            ),

          settings.showLibraryCount &&
            createToggleRow(
              'hide-library-online-text-row',
              'Ukryj słowo „online” w bibliotece',
              'Pokazuje w bibliotece samą liczbę graczy',
              settings.hideLibraryOnlineText,
              handleToggle('hideLibraryOnlineText')
            ),

          settings.showLibraryCount &&
            createToggleRow(
              'rounded-corners-row',
              'Zaokrąglone rogi',
              'Przełącza między zaokrąglonymi (5 px) a ostrymi rogami',
              settings.roundedCorners,
              handleToggle('roundedCorners')
            ),
        ].filter(Boolean)
      ),
    [
      settings.showLibraryCount,
      settings.badgePosition,
      settings.libraryIconType,
      settings.enableCountAnimation,
      settings.badgeSize,
      settings.hideLibraryOnlineText,
      settings.roundedCorners,
      handleToggle,
      handleDropdown,
      handleSlider,
    ]
  );

  // Badge Colors Section
  const badgeColorsSection = useMemo(
    () =>
      window.SP_REACT.createElement(
        PanelSection,
        { title: 'Kolory plakietki', key: 'badge-colors' },
        [
          createToggleRow(
            'use-custom-colors-row',
            'Własne kolory',
            'Zastępuje domyślne kolory plakietki',
            settings.useCustomColors,
            handleToggle('useCustomColors')
          ),

          settings.useCustomColors &&
            window.SP_REACT.createElement(
              PanelSectionRow,
              { key: 'badge-color-row' },
              getColorSlider('Kolor plakietki', settings.customBadgeColor, handleColorChange('customBadgeColor'))
            ),

          settings.useCustomColors &&
            window.SP_REACT.createElement(
              PanelSectionRow,
              { key: 'text-color-row' },
              getColorSlider('Kolor tekstu', settings.customTextColor, handleColorChange('customTextColor'), TEXT_ICON_PALETTE)
            ),

          settings.useCustomColors &&
            window.SP_REACT.createElement(
              PanelSectionRow,
              { key: 'icon-color-row' },
              getColorSlider('Kolor ikony', settings.customIconColor, handleColorChange('customIconColor'), TEXT_ICON_PALETTE)
            ),
        ].filter(Boolean)
      ),
    [
      settings.useCustomColors,
      settings.customBadgeColor,
      settings.customTextColor,
      settings.customIconColor,
      handleToggle,
      handleColorChange,
    ]
  );

  // Store Footer Section
  const storeFooterSection = useMemo(
    () =>
      window.SP_REACT.createElement(
        PanelSection,
        { title: 'Licznik w sklepie', key: 'store-footer-settings' },
        [
          createToggleRow(
            'show-store-count-row',
            'Pokaż licznik w sklepie',
            'Wyświetla liczbę graczy u dołu strony gry w sklepie Steam',
            settings.showStoreCount,
            handleToggle('showStoreCount')
          ),

          settings.showStoreCount &&
            createDropdownRow(
              'store-icon-row',
              'Ikona licznika w sklepie',
              'Wybierz ikonę wyświetlaną przy liczniku w sklepie',
              iconOptions,
              settings.storeIconType,
              handleDropdown('storeIconType')
            ),

          settings.showStoreCount &&
            createToggleRow(
              'hide-store-online-text-row',
              'Ukryj słowo „online” w sklepie',
              'Pokazuje w sklepie samą liczbę graczy',
              settings.hideStoreOnlineText,
              handleToggle('hideStoreOnlineText')
            ),

          settings.showStoreCount &&
            createSliderRow(
              'store-text-size-row',
              'Rozmiar tekstu',
              'Dopasuj wielkość tekstu z liczbą graczy',
              settings.storeTextSize,
              0.7,
              1.5,
              0.1,
              handleSlider('storeTextSize'),
              SIZE_NOTCHES
            ),

          settings.showStoreCount &&
            createSliderRow(
              'store-text-position-row',
              'Położenie w poziomie',
              'Przesuń licznik w lewo lub w prawo (w procentach)',
              settings.storeTextPosition,
              0,
              40,
              1,
              handleSlider('storeTextPosition'),
              HORIZONTAL_NOTCHES
            ),

          settings.showStoreCount &&
            createSliderRow(
              'store-text-bottom-row',
              'Położenie w pionie',
              'Odległość od dolnej krawędzi ekranu (w pikselach)',
              settings.storeTextBottom as number,
              -50,
              100,
              1,
              handleSlider('storeTextBottom'),
              VERTICAL_NOTCHES
            ),
        ].filter(Boolean)
      ),
    [
      settings.showStoreCount,
      settings.storeIconType,
      settings.hideStoreOnlineText,
      settings.storeTextSize,
      settings.storeTextPosition,
      settings.storeTextBottom,
      handleToggle,
      handleDropdown,
      handleSlider,
    ]
  );

  // Clear cache handler
  const handleClearCache = useCallback(() => {
    if (CACHE) {
      CACHE.clear();
    }
  }, []);

  // Reset Section
  const resetSection = useMemo(
    () =>
      window.SP_REACT.createElement(
        PanelSection,
        { title: 'Reset i pamięć podręczna', key: 'reset-settings' },
        [
          window.SP_REACT.createElement(
            PanelSectionRow,
            { key: 'clear-cache-row' },
            window.SP_REACT.createElement(
              ButtonItem,
              {
                layout: 'below',
                onClick: handleClearCache,
              },
              'Wyczyść pamięć podręczną'
            )
          ),
          window.SP_REACT.createElement(
            PanelSectionRow,
            { key: 'reset-button-row' },
            window.SP_REACT.createElement(
              ButtonItem,
              {
                layout: 'below',
                onClick: resetSettings,
              },
              'Przywróć ustawienia domyślne'
            )
          ),
        ]
      ),
    [resetSettings, handleClearCache]
  );

  return [libraryBadgeSection, badgeColorsSection, storeFooterSection, resetSection];
};

export default Settings;
