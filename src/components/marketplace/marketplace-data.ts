export const CURRENT_SELLER_ID = "seller-me";

export type ProductCategory = "vegetables" | "fruits" | "grains" | "dairy";
export type ListingStatus = "active" | "sold" | "expired";
export type BuyerRequestStatus = "pending" | "accepted" | "declined";
export type PriceTrend = "up" | "down" | "flat";

export interface Seller {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  phone: string;
  locationBn: string;
  locationEn: string;
}

export interface MarketPrice {
  id: string;
  cropBn: string;
  cropEn: string;
  pricePerUnit: number;
  unitBn: string;
  unitEn: string;
  trend: PriceTrend;
  changePercent: number;
  updatedAt: string;
}

export interface ProductListing {
  id: string;
  nameBn: string;
  nameEn: string;
  category: ProductCategory;
  cropTypeBn: string;
  cropTypeEn: string;
  quantity: number;
  unitBn: string;
  unitEn: string;
  pricePerUnit: number;
  descriptionBn: string;
  descriptionEn: string;
  images: string[];
  sellerId: string;
  seller: Seller;
  status: ListingStatus;
  locationBn: string;
  locationEn: string;
  createdAt: string;
}

export interface BuyerRequest {
  id: string;
  productId: string;
  productNameBn: string;
  productNameEn: string;
  buyerName: string;
  quantityWanted: number;
  unitBn: string;
  unitEn: string;
  message: string;
  contactPhone: string;
  contactEmail?: string;
  status: BuyerRequestStatus;
  createdAt: string;
}

export const currentSeller: Seller = {
  id: CURRENT_SELLER_ID,
  name: "রহিম উদ্দিন",
  rating: 4.7,
  reviewCount: 12,
  verified: true,
  phone: "01712345678",
  locationBn: "টাঙ্গাইল, ঢাকা",
  locationEn: "Tangail, Dhaka",
};

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export const mockMarketPrices: MarketPrice[] = [
  {
    id: "mp-1",
    cropBn: "ধান",
    cropEn: "Rice",
    pricePerUnit: 52,
    unitBn: "কেজি",
    unitEn: "kg",
    trend: "up",
    changePercent: 3.2,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mp-2",
    cropBn: "পাট",
    cropEn: "Jute",
    pricePerUnit: 3200,
    unitBn: "মণ",
    unitEn: "Mon",
    trend: "down",
    changePercent: 1.5,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mp-3",
    cropBn: "আলু",
    cropEn: "Potato",
    pricePerUnit: 28,
    unitBn: "কেজি",
    unitEn: "kg",
    trend: "up",
    changePercent: 5.1,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mp-4",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    pricePerUnit: 45,
    unitBn: "কেজি",
    unitEn: "kg",
    trend: "flat",
    changePercent: 0,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mp-5",
    cropBn: "পেঁয়াজ",
    cropEn: "Onion",
    pricePerUnit: 65,
    unitBn: "কেজি",
    unitEn: "kg",
    trend: "down",
    changePercent: 2.8,
    updatedAt: new Date().toISOString(),
  },
];

const otherSellers: Seller[] = [
  {
    id: "seller-2",
    name: "ফাতেমা বেগম",
    rating: 4.9,
    reviewCount: 47,
    verified: true,
    phone: "01823456789",
    locationBn: "রাজশাহী",
    locationEn: "Rajshahi",
  },
  {
    id: "seller-3",
    name: "আব্দুল করিম",
    rating: 4.5,
    reviewCount: 23,
    verified: true,
    phone: "01934567890",
    locationBn: "খুলনা",
    locationEn: "Khulna",
  },
];

export const initialListings: ProductListing[] = [
  {
    id: "prod-1",
    nameBn: "তাজা বোরো ধান",
    nameEn: "Fresh Boro Rice",
    category: "grains",
    cropTypeBn: "ধান",
    cropTypeEn: "Rice",
    quantity: 500,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 48,
    descriptionBn: "এই মৌসুমের তাজা বোরো ধান। উচ্চ মানের, পরিষ্কার ও শুষ্ক।",
    descriptionEn: "Fresh boro rice from this season. High quality, clean and dry.",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1539303778558-4d321efd022c?w=600&h=400&fit=crop",
    ],
    sellerId: otherSellers[0].id,
    seller: otherSellers[0],
    status: "active",
    locationBn: "রাজশাহী",
    locationEn: "Rajshahi",
    createdAt: daysAgo(2),
  },
  {
    id: "prod-2",
    nameBn: "জৈব টমেটো",
    nameEn: "Organic Tomatoes",
    category: "vegetables",
    cropTypeBn: "টমেটো",
    cropTypeEn: "Tomato",
    quantity: 120,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 55,
    descriptionBn: "রাসায়নিক মুক্ত জৈব টমেটো। মাঠ থেকে সরাসরি সংগ্রহ।",
    descriptionEn: "Chemical-free organic tomatoes. Fresh from the field.",
    images: [
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=600&h=400&fit=crop",
    ],
    sellerId: otherSellers[1].id,
    seller: otherSellers[1],
    status: "active",
    locationBn: "খুলনা",
    locationEn: "Khulna",
    createdAt: daysAgo(1),
  },
  {
    id: "prod-3",
    nameBn: "মিষ্টি আম (হিমসাগর)",
    nameEn: "Himsagar Mangoes",
    category: "fruits",
    cropTypeBn: "আম",
    cropTypeEn: "Mango",
    quantity: 80,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 120,
    descriptionBn: "রাজশাহীর বিখ্যাত হিমসাগর আম। মিষ্টি ও রসালো।",
    descriptionEn: "Famous Himsagar mangoes from Rajshahi. Sweet and juicy.",
    images: [
      "https://images.unsplash.com/photo-1605027990121-cdf9d25837f0?w=600&h=400&fit=crop",
    ],
    sellerId: CURRENT_SELLER_ID,
    seller: currentSeller,
    status: "active",
    locationBn: "টাঙ্গাইল, ঢাকা",
    locationEn: "Tangail, Dhaka",
    createdAt: daysAgo(3),
  },
  {
    id: "prod-4",
    nameBn: "তাজা দুধ",
    nameEn: "Fresh Milk",
    category: "dairy",
    cropTypeBn: "দুধ",
    cropTypeEn: "Milk",
    quantity: 50,
    unitBn: "লিটার",
    unitEn: "L",
    pricePerUnit: 75,
    descriptionBn: "প্রতিদিন সকালে দোহন করা তাজা গরুর দুধ।",
    descriptionEn: "Fresh cow milk milked every morning.",
    images: [
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=400&fit=crop",
    ],
    sellerId: otherSellers[0].id,
    seller: otherSellers[0],
    status: "active",
    locationBn: "রাজশাহী",
    locationEn: "Rajshahi",
    createdAt: daysAgo(5),
  },
  {
    id: "prod-5",
    nameBn: "বোরো ধান (বিক্রিত)",
    nameEn: "Boro Rice (Sold)",
    category: "grains",
    cropTypeBn: "ধান",
    cropTypeEn: "Rice",
    quantity: 0,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 46,
    descriptionBn: "বিক্রি হয়ে গেছে।",
    descriptionEn: "Already sold out.",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
    ],
    sellerId: CURRENT_SELLER_ID,
    seller: currentSeller,
    status: "sold",
    locationBn: "টাঙ্গাইল, ঢাকা",
    locationEn: "Tangail, Dhaka",
    createdAt: daysAgo(30),
  },
  {
    id: "prod-6",
    nameBn: "লাল পেঁয়াজ",
    nameEn: "Red Onions",
    category: "vegetables",
    cropTypeBn: "পেঁয়াজ",
    cropTypeEn: "Onion",
    quantity: 200,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 62,
    descriptionBn: "উচ্চ মানের লাল পেঁয়াজ, দীর্ঘদিন সংরক্ষণযোগ্য।",
    descriptionEn: "High quality red onions, long shelf life.",
    images: [
      "https://images.unsplash.com/photo-1518977954372-9a79b301e963?w=600&h=400&fit=crop",
    ],
    sellerId: otherSellers[1].id,
    seller: otherSellers[1],
    status: "active",
    locationBn: "খুলনা",
    locationEn: "Khulna",
    createdAt: daysAgo(4),
  },
];

export const initialBuyerRequests: BuyerRequest[] = [
  {
    id: "br-1",
    productId: "prod-3",
    productNameBn: "মিষ্টি আম (হিমসাগর)",
    productNameEn: "Himsagar Mangoes",
    buyerName: "সালমা আক্তার",
    quantityWanted: 20,
    unitBn: "কেজি",
    unitEn: "kg",
    message: "আগামী শুক্রবার ডেলিভারি চাই। সম্ভব?",
    contactPhone: "01611223344",
    contactEmail: "salma@example.com",
    status: "pending",
    createdAt: daysAgo(0),
  },
  {
    id: "br-2",
    productId: "prod-3",
    productNameBn: "মিষ্টি আম (হিমসাগর)",
    productNameEn: "Himsagar Mangoes",
    buyerName: "করিম হোসেন",
    quantityWanted: 50,
    unitBn: "কেজি",
    unitEn: "kg",
    message: "হোলসেল দামে কি পাওয়া যাবে?",
    contactPhone: "01799887766",
    status: "pending",
    createdAt: daysAgo(1),
  },
];

export const LOCATION_OPTIONS = [
  { value: "all", bn: "সব অবস্থান", en: "All Locations" },
  { value: "dhaka", bn: "ঢাকা", en: "Dhaka" },
  { value: "rajshahi", bn: "রাজশাহী", en: "Rajshahi" },
  { value: "khulna", bn: "খুলনা", en: "Khulna" },
  { value: "tangail", bn: "টাঙ্গাইল", en: "Tangail" },
];

export function locationMatches(
  listing: ProductListing,
  filter: string
): boolean {
  if (filter === "all") return true;
  const loc = `${listing.locationBn} ${listing.locationEn}`.toLowerCase();
  return loc.includes(filter);
}
