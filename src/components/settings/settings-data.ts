export type SubscriptionPlan = "free" | "pro" | "enterprise";

export type NotificationDelivery = "sms" | "inApp" | "both";

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  location: string;
  avatarUrl?: string;
}

export interface NotificationPreferences {
  fertilizer: boolean;
  irrigation: boolean;
  harvest: boolean;
  weather: boolean;
  marketPrices: boolean;
  delivery: NotificationDelivery;
}

export const mockUserProfile: UserProfile = {
  name: "করিম উদ্দিন",
  phone: "01712345678",
  email: "karim@example.com",
  location: "রাজশাহী, বাংলাদেশ",
};

export const defaultNotificationPrefs: NotificationPreferences = {
  fertilizer: true,
  irrigation: true,
  harvest: true,
  weather: true,
  marketPrices: true,
  delivery: "both",
};

export const currentSubscriptionPlan: SubscriptionPlan = "free";
