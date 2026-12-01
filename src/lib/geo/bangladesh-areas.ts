/**
 * Lightweight Bangladesh district centroids + agriculture officer coverage.
 * Used to pin farms → local weather + officer area without a full GIS stack.
 */

export type BdDistrict = {
  code: string;
  nameBn: string;
  nameEn: string;
  divisionBn: string;
  divisionEn: string;
  lat: number;
  lng: number;
  /** Approximate bounding box for map projection hints */
  officerOfficeBn: string;
  officerOfficeEn: string;
  officerPhone: string;
};

export const BD_DISTRICTS: BdDistrict[] = [
  {
    code: "dhaka",
    nameBn: "ঢাকা",
    nameEn: "Dhaka",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    lat: 23.8103,
    lng: 90.4125,
    officerOfficeBn: "ঢাকা কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Dhaka DAE Office",
    officerPhone: "01711000001",
  },
  {
    code: "tangail",
    nameBn: "টাঙ্গাইল",
    nameEn: "Tangail",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    lat: 24.2513,
    lng: 89.9167,
    officerOfficeBn: "টাঙ্গাইল উপজেলা কৃষি অফিস",
    officerOfficeEn: "Tangail Upazila Agriculture Office",
    officerPhone: "01711000011",
  },
  {
    code: "gazipur",
    nameBn: "গাজীপুর",
    nameEn: "Gazipur",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    lat: 24.0023,
    lng: 90.4264,
    officerOfficeBn: "গাজীপুর কৃষি অফিস",
    officerOfficeEn: "Gazipur Agriculture Office",
    officerPhone: "01711000012",
  },
  {
    code: "rajshahi",
    nameBn: "রাজশাহী",
    nameEn: "Rajshahi",
    divisionBn: "রাজশাহী",
    divisionEn: "Rajshahi",
    lat: 24.3745,
    lng: 88.6042,
    officerOfficeBn: "রাজশাহী কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Rajshahi DAE Office",
    officerPhone: "01711000021",
  },
  {
    code: "bogura",
    nameBn: "বগুড়া",
    nameEn: "Bogura",
    divisionBn: "রাজশাহী",
    divisionEn: "Rajshahi",
    lat: 24.8465,
    lng: 89.377,
    officerOfficeBn: "বগুড়া কৃষি অফিস",
    officerOfficeEn: "Bogura Agriculture Office",
    officerPhone: "01711000022",
  },
  {
    code: "khulna",
    nameBn: "খুলনা",
    nameEn: "Khulna",
    divisionBn: "খুলনা",
    divisionEn: "Khulna",
    lat: 22.8456,
    lng: 89.5403,
    officerOfficeBn: "খুলনা কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Khulna DAE Office",
    officerPhone: "01711000031",
  },
  {
    code: "jessore",
    nameBn: "যশোর",
    nameEn: "Jashore",
    divisionBn: "খুলনা",
    divisionEn: "Khulna",
    lat: 23.1667,
    lng: 89.2167,
    officerOfficeBn: "যশোর কৃষি অফিস",
    officerOfficeEn: "Jashore Agriculture Office",
    officerPhone: "01711000032",
  },
  {
    code: "kushtia",
    nameBn: "কুষ্টিয়া",
    nameEn: "Kushtia",
    divisionBn: "খুলনা",
    divisionEn: "Khulna",
    lat: 23.9013,
    lng: 89.1207,
    officerOfficeBn: "কুষ্টিয়া সদর উপজেলা কৃষি অফিস",
    officerOfficeEn: "Kushtia Sadar Agriculture Office",
    officerPhone: "01711000033",
  },
  {
    code: "chattogram",
    nameBn: "চট্টগ্রাম",
    nameEn: "Chattogram",
    divisionBn: "চট্টগ্রাম",
    divisionEn: "Chattogram",
    lat: 22.3569,
    lng: 91.7832,
    officerOfficeBn: "চট্টগ্রাম কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Chattogram DAE Office",
    officerPhone: "01711000041",
  },
  {
    code: "mymensingh",
    nameBn: "ময়মনসিংহ",
    nameEn: "Mymensingh",
    divisionBn: "ময়মনসিংহ",
    divisionEn: "Mymensingh",
    lat: 24.7471,
    lng: 90.4203,
    officerOfficeBn: "ময়মনসিংহ কৃষি অফিস",
    officerOfficeEn: "Mymensingh Agriculture Office",
    officerPhone: "01711000051",
  },
  {
    code: "rangpur",
    nameBn: "রংপুর",
    nameEn: "Rangpur",
    divisionBn: "রংপুর",
    divisionEn: "Rangpur",
    lat: 25.7439,
    lng: 89.2752,
    officerOfficeBn: "রংপুর কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Rangpur DAE Office",
    officerPhone: "01711000061",
  },
  {
    code: "sylhet",
    nameBn: "সিলেট",
    nameEn: "Sylhet",
    divisionBn: "সিলেট",
    divisionEn: "Sylhet",
    lat: 24.8949,
    lng: 91.8687,
    officerOfficeBn: "সিলেট কৃষি অফিস",
    officerOfficeEn: "Sylhet Agriculture Office",
    officerPhone: "01711000071",
  },
  {
    code: "barishal",
    nameBn: "বরিশাল",
    nameEn: "Barishal",
    divisionBn: "বরিশাল",
    divisionEn: "Barishal",
    lat: 22.701,
    lng: 90.3535,
    officerOfficeBn: "বরিশাল কৃষি সম্প্রসারণ অফিস",
    officerOfficeEn: "Barishal DAE Office",
    officerPhone: "01711000081",
  },
];

const BY_CODE = Object.fromEntries(BD_DISTRICTS.map((d) => [d.code, d]));

export function getDistrictByCode(code: string | null | undefined): BdDistrict | null {
  if (!code) return null;
  return BY_CODE[code.toLowerCase()] ?? null;
}

/** Match free-text farm location to a known district (Bangla/English). */
export function resolveDistrictFromLocation(
  location: string | null | undefined
): BdDistrict | null {
  if (!location?.trim()) return null;
  const text = location.trim().toLowerCase();
  for (const d of BD_DISTRICTS) {
    if (
      text.includes(d.code) ||
      text.includes(d.nameEn.toLowerCase()) ||
      location.includes(d.nameBn) ||
      text.includes(d.nameEn.toLowerCase().replace("jashore", "jessore"))
    ) {
      return d;
    }
  }
  // Common aliases
  if (/যশোর|jessore/.test(location) || /jashore/i.test(location)) {
    return BY_CODE.jessore;
  }
  if (/চট্টগ্রাম|chittagong|chattogram/i.test(location)) {
    return BY_CODE.chattogram;
  }
  return null;
}

export type FarmGeoPin = {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  districtCode: string;
  districtBn: string;
  districtEn: string;
  cropBn: string;
  cropEn: string;
  alertCount: number;
};

export type OfficerAreaInfo = {
  district: BdDistrict;
  coverageBn: string;
  coverageEn: string;
};

export function officerAreaForDistrict(district: BdDistrict): OfficerAreaInfo {
  return {
    district,
    coverageBn: `${district.nameBn} জেলা — ${district.officerOfficeBn}`,
    coverageEn: `${district.nameEn} district — ${district.officerOfficeEn}`,
  };
}

/** Project Bangladesh lat/lng into a 0–100 SVG viewBox with padding. */
export function projectBdToSvg(
  lat: number,
  lng: number,
  bounds = { minLat: 20.7, maxLat: 26.6, minLng: 88.0, maxLng: 92.7 }
) {
  const x =
    ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 90 + 5;
  const y =
    ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 90 + 5;
  return { x, y };
}
