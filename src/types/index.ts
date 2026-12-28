export type Language = 'en' | 'am';

export type VehicleCategory =
  | 'All'
  | 'SUV'
  | 'Sedan'
  | 'Pickup'
  | 'Luxury'
  | 'Electric'
  | 'Hybrid'
  | 'Commercial';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  mileageKm: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid' | 'Plug-in Hybrid';
  transmission: 'Automatic' | 'Manual';
  condition: 'Brand New' | 'Foreign Used' | 'Locally Used' | 'Certified Pre-Owned';
  location: string;
  priceETB: number;
  category: VehicleCategory[];
  image: string;
  dealerName: string;
  dealerVerified: boolean;
  inspectionStatus: '150-Point Passed' | 'Inspection Pending' | 'Verified New';
  inspectionScore: number;
  engine: string;
  horsepower: string;
  drivetrain: string;
  exteriorColor: string;
  interiorColor: string;
  seats: number;
  deliveryAvailable: boolean;
  featured?: boolean;
  isNewListing?: boolean;
  description: string;
  safetyFeatures: string[];
  interiorFeatures: string[];
}

export interface AutomotiveService {
  id: string;
  titleKey: string;
  descKey: string;
  route: string;
  icon: string;
  badge?: string;
}

export interface BrandItem {
  id: string;
  name: string;
  origin: string;
  count: number;
  highlight: string;
}

export interface DeliveryShipment {
  trackingId: string;
  vehicle: string;
  origin: string;
  destination: string;
  status:
    | 'Requested'
    | 'Confirmed'
    | 'Assigned'
    | 'Vehicle Collected'
    | 'In Transit'
    | 'Arrived'
    | 'Delivered';
  eta: string;
  carrier: string;
  driver: string;
  method: 'Enclosed Carrier' | 'Open Flatbed' | 'Dedicated Driver';
  progressPct: number;
}
