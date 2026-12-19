import { demo } from "./demo";
import type { Pocket } from "./types";

export function listPockets(): Pocket[] {
  return demo.pockets;
}

export function getPocket(id: string): Pocket | undefined {
  return demo.pockets.find((p) => p.id === id);
}

// Backs CreatePocketScreen. Mutates the in-memory array directly (same
// spirit as everything else in this file being a stand-in for a real POST
// /api/v1/pockets) — new pockets always start at savedMinor: 0 since
// "create a pocket with money already in it" isn't a flow that exists;
// money only enters a pocket through Add Money afterward.
export function addPocket(
  name: string,
  targetMinor: number,
  targetDate?: number,
  participantNames?: string[]
): Pocket {
  const participants =
    participantNames && participantNames.length > 0
      ? [
          { id: "you", name: "You", contributedMinor: 0 },
          ...participantNames.map((n, i) => ({ id: `p_new_${i}`, name: n, contributedMinor: 0 })),
        ]
      : undefined;
  const pocket: Pocket = {
    id: `pocket_${demo.pockets.length + 1}`,
    name,
    savedMinor: 0,
    targetMinor,
    createdAt: Date.now(),
    targetDate,
    participants,
  };
  demo.pockets.push(pocket);
  return pocket;
}

// Backs both Add Money (positive delta) and Withdraw (negative delta) once
// they actually move real money instead of just showing a Success screen —
// see VerifyPinScreen. Clamped at 0 rather than letting a pocket go
// negative; AmountEntryScreen already caps Withdraw's input at the current
// balance, this is the belt-and-suspenders backstop.
export function adjustPocketBalance(id: string, deltaMinor: number): Pocket | undefined {
  const pocket = demo.pockets.find((p) => p.id === id);
  if (!pocket) return undefined;
  pocket.savedMinor = Math.max(0, pocket.savedMinor + deltaMinor);
  return pocket;
}

// Backs EditPocketScreen. Only name/target/autoSaveMinor are editable —
// savedMinor only ever changes through adjustPocketBalance, never a direct
// edit, so a real balance can't be silently overwritten by a rename.
export function updatePocket(
  id: string,
  updates: { name?: string; targetMinor?: number; autoSaveMinor?: number; targetDate?: number | null }
): Pocket | undefined {
  const pocket = demo.pockets.find((p) => p.id === id);
  if (!pocket) return undefined;
  if (updates.name !== undefined) pocket.name = updates.name;
  if (updates.targetMinor !== undefined) pocket.targetMinor = updates.targetMinor;
  if (updates.autoSaveMinor !== undefined) {
    // 0 means "turn auto-save off" — stored as undefined rather than 0 so
    // every other read site can just check truthiness.
    pocket.autoSaveMinor = updates.autoSaveMinor > 0 ? updates.autoSaveMinor : undefined;
  }
  if (updates.targetDate !== undefined) {
    // null (not undefined — undefined already means "leave it alone" per
    // the pattern above) is EditPocketScreen's way of saying "clear the
    // date," e.g. a user who set one and changed their mind.
    pocket.targetDate = updates.targetDate === null ? undefined : updates.targetDate;
  }
  return pocket;
}

// Backs PocketDetailScreen's per-participant "Request a contribution"
// action — was a ComingSoon placeholder ("needs multi-user auth/push this
// app doesn't have"), which is still true for an actual notify-the-other-
// person effect, but recording that a request happened is something this
// mock layer can do honestly: it sets a real timestamp, and the screen
// reflects it (button -> "Requested ..." label) the same way every other
// mutation here does. Returns undefined (no-op) for "you" or an unknown
// participant id — you can't request a contribution from yourself.
export function requestPocketContribution(pocketId: string, participantId: string): Pocket | undefined {
  const pocket = demo.pockets.find((p) => p.id === pocketId);
  const participant = pocket?.participants?.find((p) => p.id === participantId);
  if (!pocket || !participant || participantId === "you") return undefined;
  participant.requestedAt = Date.now();
  return pocket;
}
