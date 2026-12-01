import type { Farm } from "@/components/farms/farms-data";
import type { FarmLocation } from "@/components/weather/weather-data";
import {
  getDistrictByCode,
  officerAreaForDistrict,
  resolveDistrictFromLocation,
  type BdDistrict,
  type FarmGeoPin,
  type OfficerAreaInfo,
} from "@/lib/geo/bangladesh-areas";

export type ResolvedFarmGeo = {
  lat: number;
  lng: number;
  district: BdDistrict;
  officer: OfficerAreaInfo;
};

/** Resolve farm coordinates + district from explicit fields or location text. */
export function resolveFarmGeo(farm: {
  location: string;
  lat?: number | null;
  lng?: number | null;
  districtCode?: string | null;
}): ResolvedFarmGeo | null {
  const district =
    getDistrictByCode(farm.districtCode) ??
    resolveDistrictFromLocation(farm.location);

  if (!district) return null;

  const lat =
    typeof farm.lat === "number" && Number.isFinite(farm.lat)
      ? farm.lat
      : district.lat;
  const lng =
    typeof farm.lng === "number" && Number.isFinite(farm.lng)
      ? farm.lng
      : district.lng;

  return {
    lat,
    lng,
    district,
    officer: officerAreaForDistrict(district),
  };
}

export function farmToGeoPin(farm: Farm): FarmGeoPin | null {
  const geo = resolveFarmGeo(farm);
  if (!geo) return null;
  return {
    id: farm.id,
    name: farm.name,
    location: farm.location,
    lat: geo.lat,
    lng: geo.lng,
    districtCode: geo.district.code,
    districtBn: geo.district.nameBn,
    districtEn: geo.district.nameEn,
    cropBn: farm.currentCropBn,
    cropEn: farm.currentCropEn,
    alertCount: farm.weatherAlerts?.length ?? 0,
  };
}

export function farmsToGeoPins(farms: Farm[]): FarmGeoPin[] {
  return farms
    .map(farmToGeoPin)
    .filter((p): p is FarmGeoPin => p !== null);
}

/** Convert farms into weather LocationSelector shape. */
export function farmsToWeatherLocations(farms: Farm[]): FarmLocation[] {
  return farmsToGeoPins(farms).map((pin) => ({
    id: pin.id,
    nameBn: pin.name,
    nameEn: pin.name,
    lat: pin.lat,
    lon: pin.lng,
    districtBn: pin.districtBn,
    districtEn: pin.districtEn,
  }));
}

export function enrichFarmWithGeo<T extends Farm>(farm: T): T {
  const geo = resolveFarmGeo(farm);
  if (!geo) return farm;
  return {
    ...farm,
    lat: farm.lat ?? geo.lat,
    lng: farm.lng ?? geo.lng,
    districtCode: farm.districtCode ?? geo.district.code,
  };
}
