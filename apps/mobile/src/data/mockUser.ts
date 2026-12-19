import { demo } from "./demo";
import type { UserProfile } from "./types";

export function getUserProfile(): UserProfile {
  return demo.user;
}

// Called once onboarding actually collects this data — PhoneEntryScreen for
// phone, ProfileSetupScreen for name. Before this existed, both screens took
// the input, validated it, and then just discarded it: Continue navigated
// on without ever writing it anywhere, so Profile always showed the
// hardcoded "Jack" / demo phone number no matter what a user actually typed
// during onboarding. Partial so either screen can update just its own
// field without needing to know what (if anything) the other has set yet.
export function updateUserProfile(patch: Partial<Pick<UserProfile, "name" | "phone">>): void {
  Object.assign(demo.user, patch);
}
