export type WmsModule =
  | 'dashboard'
  | 'operations'
  | 'receiving'
  | 'putaway'
  | 'inventory'
  | 'products'
  | 'locations'
  | 'orders'
  | 'picking'
  | 'packing'
  | 'shipping'
  | 'returns'
  | 'transfers'
  | 'cycleCount'
  | 'barcode'
  | 'suppliers'
  | 'customers'
  | 'employees'
  | 'reports'
  | 'documents'
  | 'settings'
  | 'profile';

export interface DocumentItem {
  id: string;
  name: string;
  category: string;
  fileSize: string;
  uploadedDate: string;
  associatedEntity?: string;
}

// ---------------------------------------------------------
// WMS Core Data Structures
// ---------------------------------------------------------

export type WarehouseStatus = 'Active' | 'Maintenance' | 'Inactive';

export interface Warehouse {
  id: string;
  name: string; 
  status: WarehouseStatus;
  code: string;
  totalCapacitySqFt: number;
  usedCapacitySqFt: number;
  address?: string; 
  managerName?: string;
  zones?: WarehouseZone[];
  notes?: string;
}

export interface WarehouseZone {
  id: string;
  name: string;
  type: 'Ambient' | 'Cold' | 'Hazardous' | 'Valuable' | 'General';
}

export interface LocationBin {
  id: string;
  warehouseId: string;
  zoneId: string;
  code: string; // e.g., "A-01-01-A"
  type: 'Pick' | 'Bulk' | 'Receiving' | 'Staging' | 'Returns';
  status: 'Empty' | 'Partial' | 'Full' | 'Locked';
  maxWeightKg?: number;
  currentWeightKg?: number;
}

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  brand?: string;
  unit: string;
  weightKg: number;
  dimensions?: string;
  costPrice: number;
  sellingPrice: number;
  reorderLevel: number;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  status: 'Active' | 'Discontinued' | 'Draft';
}

export interface InventoryItem {
  id: string;
  productId: string;
  warehouseId: string;
  locationBinId: string;
  quantity: number;
  batchNumber?: string;
  expiryDate?: string;
  serialNumber?: string;
  status: 'Available' | 'Reserved' | 'Damaged' | 'Quarantine';
}

// ---------------------------------------------------------
// Inbound & Outbound
// ---------------------------------------------------------

export type OrderStatus = 'Draft' | 'Pending' | 'Processing' | 'Completed' | 'Cancelled';

export interface OrderLineItem {
  id: string;
  productId: string;
  quantityOrdered: number;
  quantityFulfilled: number;
  unitPrice: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  orderDate: string;
  expectedDeliveryDate?: string;
  status: 'Draft' | 'Sent' | 'Receiving' | 'Received' | 'Cancelled';
  items: OrderLineItem[];
  totalAmount: number;
}

export interface SalesOrder {
  id: string;
  soNumber: string;
  customerId: string;
  customerName: string;
  warehouseId: string;
  orderDate: string;
  requiredDeliveryDate?: string;
  status: 'Draft' | 'Pending Allocation' | 'Picking' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: OrderLineItem[];
  totalAmount: number;
}

export interface Supplier {
  id: string;
  name: string;
  code: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  status: 'Active' | 'Inactive';
}

export interface Customer {
  id: string;
  name: string;
  code: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  status: 'Active' | 'Inactive';
}

// ---------------------------------------------------------
// Audit & Settings
// ---------------------------------------------------------

export interface ActivityLog {
  id: string;
  title: string;
  timestamp: string;
  type: 'inbound' | 'outbound' | 'inventory' | 'system' | 'security';
  description: string;
}

export interface SystemSettings {
  companyName: string;
  currencySymbol: string;
  measurementUnit: 'Metric' | 'Imperial';
  
  // Notification Alerts
  emailNotifications: boolean;
  smsAlerts: boolean;
  browserNotifications?: boolean;
  lowStockAlerts: boolean;
  
  // Security Settings
  autoLogoutMinutes?: number;
  sessionTimeoutMinutes?: number;
  
  // Appearance
  appearanceMode?: 'light' | 'dark';
  accentColor?: string;
  
  // Experience
  enableUiSounds?: boolean;
  soundVolume?: number;
  enableHaptics?: boolean;
  enableAnimations?: boolean;
  reduceMotion?: boolean;
}

export type StaffRole = 'Admin' | 'Warehouse Manager' | 'Supervisor' | 'Worker' | 'Custom';

export type StaffStatus = 'Active' | 'Inactive' | 'Suspended';

export interface ModulePermission {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export type StaffPermissions = Record<WmsModule, ModulePermission>;

export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: StaffRole;
  permissions: StaffPermissions;
  status: StaffStatus;
  assignedWarehouseIds?: string[];
  lastLogin?: string;
  username?: string;
  emailLogin?: string;
  photoUrl?: string;
  createdAt?: string;
  whatsappNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  notes?: string;
  twoFactorEnabled?: boolean;
  activityLog?: Array<{id: string, action: string, details: string, timestamp: string}>;
  recentLogins?: Array<{id: string, timestamp: string, ipAddress: string, device: string, location?: string}>;
  documents?: Array<{id: string, name: string, category: string, fileSize: string}>;
}
