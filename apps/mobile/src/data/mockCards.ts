import { demo } from "./demo";
export type Card = {
  id: string;
  label: string;
  network: "Visa" | "Mastercard";
  last4: string;
  expiry: string; // "MM/YY"
  holderName: string;
  frozen: boolean;
  // Links this card to its matching row in mockFundingSources.ts — same
  // physical card, so freezing it here should actually affect whether
  // TopUpScreen can use it as a source, not just claim to in copy.
  fundingSourceId?: string;
};

export function listCards(): Card[] {
  return demo.cards;
}

export function getCard(id: string): Card | undefined {
  return demo.cards.find((c) => c.id === id);
}

export function setCardFrozen(id: string, frozen: boolean): void {
  demo.cards = demo.cards.map((c) => (c.id === id ? { ...c, frozen } : c));
}
