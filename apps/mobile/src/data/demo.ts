import type { AccountSummary, Beneficiary, FundingSource, Pocket, UserProfile } from "./types";
import type { Card } from "./mockCards";
import type { Notification } from "./mockNotifications";
import type { RawTransaction } from "./mockTransactions";

export type DemoSnapshot = {
  account: AccountSummary;
  user: UserProfile;
  pockets: Pocket[];
  transactions: RawTransaction[];
  notifications: Notification[];
  cards: Card[];
  beneficiaries: Beneficiary[];
  fundingSources: FundingSource[];
};

// App mounts the navigator only after this session's snapshot is loaded.
export let demo: DemoSnapshot;

export function startDemo(snapshot: DemoSnapshot) {
  // Fixture timestamps are millisecond offsets so relative dates stay useful.
  const now = Date.now();
  for (const pocket of snapshot.pockets) {
    pocket.createdAt += now;
    if (pocket.targetDate !== undefined) pocket.targetDate += now;
  }
  for (const entry of [...snapshot.transactions, ...snapshot.notifications]) {
    entry.occurredAt += now;
  }
  demo = snapshot;
  return true;
}
