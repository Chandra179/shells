import { demo } from "./demo";
import type { FundingSource } from "./types";

export function listFundingSources(): FundingSource[] {
  return demo.fundingSources;
}
