import { MODULE_ID, SETTING_SHOW_TO_PLAYERS } from './constants.mjs';

/**
 * @todo Toggle stress/fear/terror chips?
 */
export const prepareSettings = () => {
  game.settings.register(MODULE_ID, SETTING_SHOW_TO_PLAYERS, {
    name: 'ZWEI.partytab.settings.showToPlayers.name',
    hint: 'ZWEI.partytab.settings.showToPlayers.hint',
    scope: 'world',
    config: true,
    type: Boolean,
    default: true,
    // The sidebar builds its tab list once at startup.
    requiresReload: true
  });
}

/**
 * Whether the Party tab is shown to players (the GM always sees it).
 * Falls back to the default (true) if the setting can't be read yet.
 */
export const isShownToPlayers = () => {
  try {
    return !!game.settings.get(MODULE_ID, SETTING_SHOW_TO_PLAYERS);
  } catch (_err) {
    return true;
  }
}
