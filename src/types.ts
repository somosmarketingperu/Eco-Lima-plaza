export type StandStatus = 'available' | 'reserved' | 'occupied';

export type ZoneId = 'zona-a' | 'zona-b' | 'zona-c' | 'zona-d' | 'zona-e';

export interface Zone {
  id: ZoneId;
  name: string;
  code: string;
  description: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  recommendedRubros: string[];
  trafficLevel: 'Muy Alto' | 'Alto' | 'Medio-Alto';
}

export type BusinessCategory = 
  | 'Moda y Calzado'
  | 'Tecnología y Celulares'
  | 'Gastronomía y Snacks'
  | 'Belleza y Barbería'
  | 'Servicios y Impresiones'
  | 'Accesorios y Regalos'
  | 'General';

export interface Stand {
  id: string; // e.g. "A-01", "B-12"
  number: number; // 1 to 100
  zoneId: ZoneId;
  status: StandStatus;
  areaM2: number;
  widthM: number;
  depthM: number;
  priceUSD: number;
  isCorner: boolean;
  hasWaterPoint: boolean;
  hasHighPower: boolean;
  hasAvenueView: boolean;
  recommendedCategory: BusinessCategory;
  floor: number; // 1 (all on ground floor for 3000m2 lot)
  description: string;
}

export interface ReservationData {
  standId: string;
  fullName: string;
  documentType: 'DNI' | 'RUC';
  documentNumber: string;
  phone: string;
  email: string;
  businessName: string;
  businessCategory: BusinessCategory;
  intendedStartDate: string;
  contractTermMonths: number;
  comments?: string;
  createdAt: string;
}

export interface StandFilterState {
  searchQuery: string;
  zone: string; // 'all' or ZoneId
  status: string; // 'all' | StandStatus
  category: string; // 'all' | BusinessCategory
  maxPrice: number;
  minArea: number;
  cornersOnly: boolean;
  avenueViewOnly: boolean;
  waterPointOnly: boolean;
}
