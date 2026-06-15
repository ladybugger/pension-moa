export interface Pension {
  id: string;
  name: string;
  region: string; // e.g. "경북 경주", "강원 양양"
  address: string;
  lat: number;
  lng: number;
  priceRange: string; // e.g. "22~38만 원"
  rating: number;
  image: string;
  images: string[];
  shortDesc: string; // hook for "why special"
  description: string;
  certifications: string[]; // ["한국관광 품질인증", "세이프스테이"]
  specialTags: string[];
  amenities: string[];
  source: string;
  contact?: {
    tel?: string;
    site?: string;
  };
}

export const ALL_SPECIAL_TAGS = [
  "독채",
  "프라이빗풀",
  "오션뷰",
  "한옥",
  "루프탑",
  "자쿠지",
  "자연몰입",
  "키즈",
  "애견",
  "웰니스",
  "대형단체",
] as const;

export const REGIONS = [
  "강원",
  "경기",
  "경북",
  "충남", // 그람피하우스 (태안) + 충남 KQ/SafeStay 우선 추가
  "전남",
  "제주",
  "경남",
  "충북",
] as const;

export type SpecialTag = (typeof ALL_SPECIAL_TAGS)[number];
export type Region = (typeof REGIONS)[number];
