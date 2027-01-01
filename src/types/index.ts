export type Language = 'en' | 'am';

export type UserRole = 'customer' | 'dealer' | 'admin';

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string; // Demo localStorage only; production backend must use Argon2id/bcrypt
  role: UserRole;
  verified: boolean;
  status: 'Active' | 'Suspended';
  createdAt: string;
}

export type VehicleCategory =
  | 'All'
  | 'SUV'
  | 'Sedan'
  | 'Hatchback'
  | 'Coupe'
  | 'Convertible'
  | 'Pickup'
  | 'Van'
  | 'Truck'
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
  sellerId?: string;
  sellerEmail?: string;
  sellerPhone?: string;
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
  listingStatus?: 'Approved' | 'Pending Review' | 'Rejected' | 'Sold';
  isUserSubmitted?: boolean;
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

export type DeliveryStatus =
  | 'Requested'
  | 'Confirmed'
  | 'Assigned'
  | 'Vehicle Collected'
  | 'In Transit'
  | 'Arrived'
  | 'Delivered';

export interface DeliveryShipment {
  trackingId: string;
  vehicle: string;
  origin: string;
  destination: string;
  status: DeliveryStatus;
  eta: string;
  carrier: string;
  driver: string;
  method: 'Enclosed Carrier' | 'Open Flatbed' | 'Dedicated Driver';
  progressPct: number;
  estimatedCostETB?: number;
  createdAt?: string;
}

export interface PurchaseOrder {
  id: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  priceETB: number;
  buyerName: string;
  buyerEmail?: string;
  sellerName?: string;
  phone: string;
  paymentMethod: 'Chapa (Sandbox)' | 'Telebirr (Sandbox)' | 'CBE Birr (Sandbox)' | 'Bank Transfer';
  paymentStatus: 'Paid (Sandbox)' | 'Pending Verification' | 'Refunded';
  transactionRef: string;
  status: 'Pending Review' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface TestDriveBooking {
  id: string;
  vehicleId?: string;
  vehicleName: string;
  preferredDate: string;
  showroom: string;
  customerName: string;
  phone: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface UserSession {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  isSuperAdmin?: boolean;
}
