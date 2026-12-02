import PartySidebar from '../sheets/PartySidebar.mjs';
import { refreshPartySidebar } from '../helpers/party-membership.mjs';

/**
 * If everything checks out, rerender the sidebar UI to account for party member updates.
 *
 * @param {foundry.abstract.Document} doc - The Foundry document that triggered the check.
 * @param {object} [changes] - For updates, the diff; used to notice a member leaving the party.
 */
const conditionallyRenderSidebar = (doc, changes) => {
  const actor = (doc?.documentName === 'Item') ? doc.parent : doc;

  // Removing someone from the party sets the flag to false, so the flag check
  // alone would miss it on clients that didn't make the change (i.e. players).
  const partyFlagChanged = doc?.documentName === 'Actor'
    && foundry.utils.hasProperty(changes ?? {}, `flags.${game.system.id}.party`);

  if (
    actor?.documentName === 'Actor' &&
    (partyFlagChanged || actor.getFlag(game.system.id, 'party'))
  ) refreshPartySidebar();

  PartySidebar.refreshDistributeApps();
}

Hooks.on('createActor', conditionallyRenderSidebar);
Hooks.on('updateActor', conditionallyRenderSidebar);
Hooks.on('deleteActor', () => {
  refreshPartySidebar();
  PartySidebar.refreshDistributeApps();
});
Hooks.on('createItem', conditionallyRenderSidebar);
Hooks.on('updateItem', conditionallyRenderSidebar);
Hooks.on('deleteItem', conditionallyRenderSidebar);
