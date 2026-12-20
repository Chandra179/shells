import { URL } from "node:url";
import { readFileSync } from "node:fs";
import { startDemo } from "./demo";

function fixture(name: string) {
  const path = new URL(`../../../../server/internal/demo/${name}.json`, import.meta.url);
  return JSON.parse(readFileSync(path, "utf8"));
}

startDemo({
  user: fixture("me"),
  account: fixture("account"),
  transactions: fixture("transactions"),
  pockets: fixture("pockets"),
  beneficiaries: fixture("beneficiaries"),
  fundingSources: fixture("funding-sources"),
  cards: fixture("cards"),
  notifications: fixture("notifications"),
});
