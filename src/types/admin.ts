export type PlatformRole =
  | "farmer"
  | "farm_owner"
  | "buyer"
  | "expert"
  | "company"
  | "ngo"
  | "cooperative"
  | "super_admin"
  | "agriculture_officer";

export type SubscriptionPlan = "free" | "pro" | "enterprise";

export type UserStatus = "active" | "suspended";

export type ListingModerationStatus = "pending" | "approved" | "rejected" | "reported";

export type TicketStatus = "open" | "in_progress" | "resolved";

export type TicketPriority = "low" | "normal" | "urgent";

export type LogEventType =
  | "login"
  | "signup"
  | "api_error"
  | "payment"
  | "admin_action";

export type ServiceStatus = "healthy" | "degraded" | "down";

export interface AdminProfile {
  id: string;
  role: PlatformRole;
  fullName: string;
  email: string;
}

export interface OfficerProfile {
  id: string;
  role: "agriculture_officer";
  fullName: string;
  email: string;
  designationBn: string;
  designationEn: string;
  regionBn: string;
  regionEn: string;
  upazilaBn: string;
  upazilaEn: string;
  phone: string;
  photoUrl?: string;
  certified: boolean;
}
