import { demo } from "./demo";
import type { Transaction } from "./types";
import { formatRelativeDate } from "@/utils/relativeDate";

const DAY = 24 * 60 * 60 * 1000;

// Raw shape stores a real timestamp instead of a hand-written label — see
// utils/relativeDate.ts. dateLabel is computed from it below, once, so
// Home's recent list and PocketDetail's history both render through the
// same formatting logic instead of two independently hardcoded styles
// ("Today, 09:41" vs "3 days ago") drifting apart.
export type RawTransaction = Omit<Transaction, "dateLabel"> & { occurredAt: number };

const POCKET_HISTORY: Record<string, RawTransaction[]> = {
  pocket_1: [
    { id: "h1", name: "Transfer from Main", occurredAt: Date.now() - 3 * DAY, amountMinor: 50_000_000 },
    { id: "h2", name: "Auto-save (weekly)", occurredAt: Date.now() - 7 * DAY, amountMinor: 20_000_000 },
    { id: "h3", name: "Withdraw to Main", occurredAt: Date.now() - 14 * DAY, amountMinor: -15_000_000 },
  ],
  pocket_2: [],
  pocket_3: [],
};

function withLabel(tx: RawTransaction): Transaction {
  const { occurredAt, ...rest } = tx;
  return { ...rest, dateLabel: formatRelativeDate(occurredAt) };
}

export function listRecentTransactions(): Transaction[] {
  return demo.transactions.map(withLabel);
}

let nextMainHistorySeq = 1;

// Backs VerifyPinScreen's submit() alongside adjustAccountBalance — a
// balance that moved with no matching row in Home/Transactions would look
// unexplained the same way a pocket balance change without a history entry
// did before recordPocketTransaction existed. Unshifted (not pushed) so the
// newest completed move shows up first, matching how every other list here
// is already ordered newest-first.
export function recordTransaction(name: string, amountMinor: number, category?: string): void {
  const entry: RawTransaction = { id: `tx_m${nextMainHistorySeq++}`, name, occurredAt: Date.now(), amountMinor, category };
  demo.transactions.unshift(entry);
}

export function listPocketTransactions(pocketId: string): Transaction[] {
  return (POCKET_HISTORY[pocketId] ?? []).map(withLabel);
}

let nextHistorySeq = 1;

// Backs PocketDetailScreen's "Boost now" (auto-save) button — previously
// nothing that changed a pocket's balance ever left a matching history
// entry (see TODO.md's documented limitation), which made the balance
// change look unexplained. This closes that gap specifically for
// auto-save boosts, the one balance-changing action that isn't already
// part of the Add Money/Withdraw chain (those still don't record history —
// unlike a scheduled auto-save "boost," they already get their own
// Success/Receipt confirmation, so a history row would be a duplicate
// record of the same event rather than the only record of it).
export function recordPocketTransaction(pocketId: string, name: string, amountMinor: number): void {
  const entry: RawTransaction = { id: `hb_${nextHistorySeq++}`, name, occurredAt: Date.now(), amountMinor };
  POCKET_HISTORY[pocketId] ??= [];
  POCKET_HISTORY[pocketId].unshift(entry);
}

export type CategoryBreakdown = { category: string; totalMinor: number; count: number };

// Backs SpendingInsightsScreen. Only looks at demo.transactions (the main
// account's activity, not per-pocket history) and only groups outgoing
// (negative) amounts — "Income" and "Savings" transfers aren't spending.
// `periodDays` filters to a trailing window rather than "all time," since a
// budgeting view is normally scoped to "this month," not the account's
// entire history.
export function getCategoryBreakdown(periodDays = 30): CategoryBreakdown[] {
  const since = Date.now() - periodDays * DAY;
  const totals = new Map<string, { totalMinor: number; count: number }>();
  for (const tx of demo.transactions) {
    if (tx.amountMinor >= 0) continue; // not spending
    if (tx.occurredAt < since) continue;
    if (tx.category === "Savings") continue; // moving money to a pocket isn't "spending" it
    const category = tx.category ?? "Other";
    const existing = totals.get(category) ?? { totalMinor: 0, count: 0 };
    existing.totalMinor += Math.abs(tx.amountMinor);
    existing.count += 1;
    totals.set(category, existing);
  }
  return Array.from(totals.entries())
    .map(([category, v]) => ({ category, ...v }))
    .sort((a, b) => b.totalMinor - a.totalMinor);
}
