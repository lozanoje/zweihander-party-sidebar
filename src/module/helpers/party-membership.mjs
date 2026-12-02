const lookupActor = (actor) => {
  actor = (typeof actor === 'string')
    ? game.actors.get(actor)
    : actor;
  return (actor?.type !== "character")
    ? null
    : actor;
}

/** Ownership level a player needs over a party member to see and use it in the tab. */
export const PARTY_MIN_PERMISSION = 'OWNER';

/**
 * Can this user see/use the given party member in the Party tab?
 * GMs can always; players need ownership of the actor.
 */
export const canAccessActor = (actor, user = game.user) =>
  !!actor && (user.isGM || actor.testUserPermission(user, PARTY_MIN_PERMISSION));

/**
 * Re-render the party sidebar tab (and its popout, if open).
 * No-op for users who don't have the tab (e.g. players when it is hidden).
 */
export const refreshPartySidebar = () => {
  const tab = ui.party;
  if (!tab) return;
  if (tab.rendered) tab.render();
  if (tab.popout?.rendered) tab.popout.render();
}

export const isPartyCandidate = (actor) => !!lookupActor(actor);

export const isInParty = (actor) => {
  actor = lookupActor(actor);
  return (!actor)
    ? false
    : !!actor.getFlag(game.system.id, "party");
}

export const addToParty = async (actor) => {
  actor = lookupActor(actor);
  await actor?.setFlag(game.system.id, "party", true);
  refreshPartySidebar();
}

export const removeFromParty = async (actor) => {
  actor = lookupActor(actor);
  await actor?.setFlag(game.system.id, "party", false);
  refreshPartySidebar();
}
