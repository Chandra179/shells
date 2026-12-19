import { API_BASE_URL } from "@env";
import type { DemoSnapshot } from "@/data/demo";

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL ?? "http://localhost:8080"}/api/v1/${path}`);
  if (response.status !== 200) throw new Error(`GET ${path} returned ${response.status}`);
  return response.json() as Promise<T>;
}

export async function loadDemo(): Promise<DemoSnapshot> {
  const [user, account, transactions, pockets, beneficiaries, fundingSources, cards, notifications] = await Promise.all([
    get<DemoSnapshot["user"]>("me"),
    get<DemoSnapshot["account"]>("account"),
    get<DemoSnapshot["transactions"]>("transactions"),
    get<DemoSnapshot["pockets"]>("pockets"),
    get<DemoSnapshot["beneficiaries"]>("beneficiaries"),
    get<DemoSnapshot["fundingSources"]>("funding-sources"),
    get<DemoSnapshot["cards"]>("cards"),
    get<DemoSnapshot["notifications"]>("notifications"),
  ]);
  return { user, account, transactions, pockets, beneficiaries, fundingSources, cards, notifications };
}
