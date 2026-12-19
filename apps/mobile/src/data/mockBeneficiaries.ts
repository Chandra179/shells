import { demo } from "./demo";
import type { Beneficiary } from "./types";

export function listBeneficiaries(): Beneficiary[] {
  return demo.beneficiaries;
}

// Backs AddRecipientScreen. `subtitle` is pre-formatted by the caller (e.g.
// "•••• 1234 · BCA") to match the existing entries' shape rather than this
// function reconstructing it from separate bank/account fields.
export function addBeneficiary(name: string, subtitle: string): Beneficiary {
  const beneficiary: Beneficiary = { id: `ben_${demo.beneficiaries.length + 1}`, name, subtitle };
  demo.beneficiaries.push(beneficiary);
  return beneficiary;
}
