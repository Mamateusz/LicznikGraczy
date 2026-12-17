/**
 * LicznikGraczy - Decky plugin for Steam Deck
 * Shows current player counts for Steam games
 */

import { routerHook } from '@decky/api';
import {
  definePlugin,
  staticClasses,
  PanelSection,
  PanelSectionRow,
} from '@decky/ui';
import { FaUsers } from 'react-icons/fa';
import { PlayerCount } from './components/PlayerCount';
import { Settings } from './components/Settings';
import { patchStore } from './patches/StorePatch';
import { patchLibrary } from './patches/LibraryPatch';
import { Cache, CACHE } from './utils/Cache';


/**
 * Plugin definition
 */
export default definePlugin(() => {
  // Initialize cache
  Cache.init();

  // Add global player count component
  routerHook.addGlobalComponent('LicznikGraczy', () =>
    window.SP_REACT.createElement(PlayerCount)
  );

  // Apply patches
  const storePatch = patchStore();
  const libraryPatch = patchLibrary();

  return {
    // Plugin title
    title: window.SP_REACT.createElement(
      'div',
      { className: staticClasses.Title },
      'LicznikGraczy'
    ),

    // Plugin content (settings panel)
    content: window.SP_REACT.createElement('div', null, [
      // Settings component
      window.SP_REACT.createElement(Settings, { key: 'settings' }),

      // About section
      window.SP_REACT.createElement(
        PanelSection,
        { key: 'about-section', title: 'O wtyczce' },
        window.SP_REACT.createElement(
          PanelSectionRow,
          { key: 'about-row' },
          window.SP_REACT.createElement(
            'div',
            { style: { padding: '10px 0' } },
            'Pokazuje, ilu graczy gra teraz w Twoje gry ze Steama.'
          )
        )
      ),
    ]),

    // Plugin icon
    icon: window.SP_REACT.createElement(FaUsers),

    // Cleanup on unmount
    onDismount() {
      routerHook.removeGlobalComponent('LicznikGraczy');

      // Clean up patches
      if (storePatch) storePatch();
      if (libraryPatch) libraryPatch();

      // Clean up cache
      if (CACHE) {
        CACHE.destroy();
      }
    },
  };
});
