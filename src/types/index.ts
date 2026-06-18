export type Language = "bn" | "en";

export type UserRole = "farmer" | "farm_owner" | "buyer" | "expert";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  role?: UserRole;
}
