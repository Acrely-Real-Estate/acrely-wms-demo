// @ts-nocheck

import { 
  Warehouse, Product, Supplier, Customer, PurchaseOrder, SalesOrder, ActivityLog, StaffMember, LocationBin, InventoryItem
} from '../types';

export const mockWarehouses: Warehouse[] = [
  {
    "id": "W-01",
    "code": "NY-MAIN",
    "name": "New York Main Distribution Center",
    "status": "Active",
    "totalCapacitySqFt": 150000,
    "usedCapacitySqFt": 120000,
    "address": "100 Logistics Way, New York, NY 10001",
    "managerName": "John Smith"
  },
  {
    "id": "W-02",
    "code": "CA-WEST",
    "name": "California West Hub",
    "status": "Active",
    "totalCapacitySqFt": 200000,
    "usedCapacitySqFt": 180000,
    "address": "200 Supply Chain Blvd, Los Angeles, CA 90001",
    "managerName": "Jane Doe"
  },
  {
    "id": "W-03",
    "code": "TX-SOUTH",
    "name": "Texas Distribution Center",
    "status": "Active",
    "totalCapacitySqFt": 100000,
    "usedCapacitySqFt": 45000,
    "address": "500 Southern Hwy, Austin, TX 78701",
    "managerName": "Michael Brown"
  }
];
export const mockProducts: Product[] = [
  {
    "id": "AC-2048",
    "sku": "AC-2048",
    "barcode": "890000002048",
    "name": "Acrely Demo Core Unit",
    "category": "Electronics",
    "brand": "Acrely",
    "unit": "Piece",
    "weightKg": 1.5,
    "costPrice": 120.00,
    "sellingPrice": 240.00,
    "reorderLevel": 50,
    "currentStock": 240,
    "reservedStock": 12,
    "availableStock": 228,
    "status": "Active"
  },
  {
    "id": "P-001",
    "sku": "SKU-ELE-001",
    "barcode": "890123456001",
    "name": "Wireless Barcode Scanner",
    "category": "Electronics",
    "brand": "GlobalSafe",
    "unit": "Piece",
    "weightKg": 0.5,
    "costPrice": 8.62,
    "sellingPrice": 12.67,
    "reorderLevel": 42,
    "currentStock": 303,
    "reservedStock": 46,
    "availableStock": 257,
    "status": "Active"
  },
  {
    "id": "P-002",
    "sku": "SKU-ELE-002",
    "barcode": "890123456002",
    "name": "Industrial Tablet",
    "category": "Electronics",
    "brand": "PackMaster",
    "unit": "Piece",
    "weightKg": 1.2,
    "costPrice": 25.55,
    "sellingPrice": 34.39,
    "reorderLevel": 22,
    "currentStock": 425,
    "reservedStock": 33,
    "availableStock": 392,
    "status": "Active"
  },
  {
    "id": "P-003",
    "sku": "SKU-ELE-003",
    "barcode": "890123456003",
    "name": "Network Switch 24-port",
    "category": "Electronics",
    "brand": "OfficePro",
    "unit": "Piece",
    "weightKg": 3.5,
    "costPrice": 77.71,
    "sellingPrice": 153.06,
    "reorderLevel": 19,
    "currentStock": 173,
    "reservedStock": 25,
    "availableStock": 148,
    "status": "Active"
  },
  {
    "id": "P-004",
    "sku": "SKU-ELE-004",
    "barcode": "890123456004",
    "name": "Cat6 Ethernet Cable",
    "category": "Electronics",
    "brand": "IndustrialEdge",
    "unit": "Roll",
    "weightKg": 5,
    "costPrice": 13.59,
    "sellingPrice": 30.39,
    "reorderLevel": 22,
    "currentStock": 132,
    "reservedStock": 22,
    "availableStock": 110,
    "status": "Active"
  },
  {
    "id": "P-005",
    "sku": "SKU-ELE-005",
    "barcode": "890123456005",
    "name": "Thermal Label Printer",
    "category": "Electronics",
    "brand": "LogisticsGear",
    "unit": "Piece",
    "weightKg": 2.5,
    "costPrice": 69.56,
    "sellingPrice": 143.14,
    "reorderLevel": 16,
    "currentStock": 495,
    "reservedStock": 28,
    "availableStock": 467,
    "status": "Active"
  },
  {
    "id": "P-006",
    "sku": "SKU-ELE-006",
    "barcode": "890123456006",
    "name": "Wireless Barcode Scanner (Variant 1)",
    "category": "Electronics",
    "brand": "AcrelyTech",
    "unit": "Piece",
    "weightKg": 0.5,
    "costPrice": 57.47,
    "sellingPrice": 119.59,
    "reorderLevel": 45,
    "currentStock": 299,
    "reservedStock": 20,
    "availableStock": 279,
    "status": "Active"
  },
  {
    "id": "P-007",
    "sku": "SKU-ELE-007",
    "barcode": "890123456007",
    "name": "Industrial Tablet (Variant 2)",
    "category": "Electronics",
    "brand": "GlobalSafe",
    "unit": "Piece",
    "weightKg": 1.2,
    "costPrice": 47.78,
    "sellingPrice": 68.02,
    "reorderLevel": 22,
    "currentStock": 414,
    "reservedStock": 22,
    "availableStock": 392,
    "status": "Active"
  },
  {
    "id": "P-008",
    "sku": "SKU-ELE-008",
    "barcode": "890123456008",
    "name": "Network Switch 24-port (Variant 3)",
    "category": "Electronics",
    "brand": "PackMaster",
    "unit": "Piece",
    "weightKg": 3.5,
    "costPrice": 17.51,
    "sellingPrice": 31.65,
    "reorderLevel": 33,
    "currentStock": 121,
    "reservedStock": 16,
    "availableStock": 105,
    "status": "Active"
  },
  {
    "id": "P-009",
    "sku": "SKU-ELE-009",
    "barcode": "890123456009",
    "name": "Cat6 Ethernet Cable (Variant 4)",
    "category": "Electronics",
    "brand": "OfficePro",
    "unit": "Roll",
    "weightKg": 5,
    "costPrice": 43.46,
    "sellingPrice": 60.08,
    "reorderLevel": 28,
    "currentStock": 299,
    "reservedStock": 25,
    "availableStock": 274,
    "status": "Active"
  },
  {
    "id": "P-010",
    "sku": "SKU-ELE-010",
    "barcode": "890123456010",
    "name": "Thermal Label Printer (Variant 5)",
    "category": "Electronics",
    "brand": "IndustrialEdge",
    "unit": "Piece",
    "weightKg": 2.5,
    "costPrice": 33.28,
    "sellingPrice": 54.34,
    "reorderLevel": 23,
    "currentStock": 586,
    "reservedStock": 30,
    "availableStock": 556,
    "status": "Active"
  },
  {
    "id": "P-011",
    "sku": "SKU-OFF-011",
    "barcode": "890123456011",
    "name": "Printer Paper A4",
    "category": "Office Supplies",
    "brand": "LogisticsGear",
    "unit": "Box",
    "weightKg": 12,
    "costPrice": 24.3,
    "sellingPrice": 40.81,
    "reorderLevel": 37,
    "currentStock": 355,
    "reservedStock": 27,
    "availableStock": 328,
    "status": "Active"
  },
  {
    "id": "P-012",
    "sku": "SKU-OFF-012",
    "barcode": "890123456012",
    "name": "Ballpoint Pens Blue",
    "category": "Office Supplies",
    "brand": "AcrelyTech",
    "unit": "Box",
    "weightKg": 0.5,
    "costPrice": 75.81,
    "sellingPrice": 157.52,
    "reorderLevel": 20,
    "currentStock": 631,
    "reservedStock": 34,
    "availableStock": 597,
    "status": "Active"
  },
  {
    "id": "P-013",
    "sku": "SKU-OFF-013",
    "barcode": "890123456013",
    "name": "Sticky Notes 3x3",
    "category": "Office Supplies",
    "brand": "GlobalSafe",
    "unit": "Box",
    "weightKg": 0.8,
    "costPrice": 76.88,
    "sellingPrice": 166.18,
    "reorderLevel": 47,
    "currentStock": 539,
    "reservedStock": 37,
    "availableStock": 502,
    "status": "Active"
  },
  {
    "id": "P-014",
    "sku": "SKU-OFF-014",
    "barcode": "890123456014",
    "name": "Dry Erase Markers",
    "category": "Office Supplies",
    "brand": "PackMaster",
    "unit": "Set",
    "weightKg": 0.3,
    "costPrice": 70,
    "sellingPrice": 100.62,
    "reorderLevel": 24,
    "currentStock": 218,
    "reservedStock": 3,
    "availableStock": 215,
    "status": "Active"
  },
  {
    "id": "P-015",
    "sku": "SKU-OFF-015",
    "barcode": "890123456015",
    "name": "Stapler Heavy Duty",
    "category": "Office Supplies",
    "brand": "OfficePro",
    "unit": "Piece",
    "weightKg": 0.9,
    "costPrice": 35.15,
    "sellingPrice": 67.64,
    "reorderLevel": 21,
    "currentStock": 92,
    "reservedStock": 9,
    "availableStock": 83,
    "status": "Active"
  },
  {
    "id": "P-016",
    "sku": "SKU-OFF-016",
    "barcode": "890123456016",
    "name": "Printer Paper A4 (Variant 1)",
    "category": "Office Supplies",
    "brand": "IndustrialEdge",
    "unit": "Box",
    "weightKg": 12,
    "costPrice": 10.06,
    "sellingPrice": 15.31,
    "reorderLevel": 41,
    "currentStock": 758,
    "reservedStock": 64,
    "availableStock": 694,
    "status": "Active"
  },
  {
    "id": "P-017",
    "sku": "SKU-OFF-017",
    "barcode": "890123456017",
    "name": "Ballpoint Pens Blue (Variant 2)",
    "category": "Office Supplies",
    "brand": "LogisticsGear",
    "unit": "Box",
    "weightKg": 0.5,
    "costPrice": 46.38,
    "sellingPrice": 70.01,
    "reorderLevel": 29,
    "currentStock": 663,
    "reservedStock": 50,
    "availableStock": 613,
    "status": "Active"
  },
  {
    "id": "P-018",
    "sku": "SKU-OFF-018",
    "barcode": "890123456018",
    "name": "Sticky Notes 3x3 (Variant 3)",
    "category": "Office Supplies",
    "brand": "AcrelyTech",
    "unit": "Box",
    "weightKg": 0.8,
    "costPrice": 15.06,
    "sellingPrice": 29.2,
    "reorderLevel": 27,
    "currentStock": 519,
    "reservedStock": 34,
    "availableStock": 485,
    "status": "Active"
  },
  {
    "id": "P-019",
    "sku": "SKU-OFF-019",
    "barcode": "890123456019",
    "name": "Dry Erase Markers (Variant 4)",
    "category": "Office Supplies",
    "brand": "GlobalSafe",
    "unit": "Set",
    "weightKg": 0.3,
    "costPrice": 25.52,
    "sellingPrice": 41.8,
    "reorderLevel": 44,
    "currentStock": 673,
    "reservedStock": 57,
    "availableStock": 616,
    "status": "Active"
  },
  {
    "id": "P-020",
    "sku": "SKU-OFF-020",
    "barcode": "890123456020",
    "name": "Stapler Heavy Duty (Variant 5)",
    "category": "Office Supplies",
    "brand": "PackMaster",
    "unit": "Piece",
    "weightKg": 0.9,
    "costPrice": 52.05,
    "sellingPrice": 85.88,
    "reorderLevel": 14,
    "currentStock": 536,
    "reservedStock": 64,
    "availableStock": 472,
    "status": "Active"
  },
  {
    "id": "P-021",
    "sku": "SKU-SAF-021",
    "barcode": "890123456021",
    "name": "High Visibility Vest",
    "category": "Safety Equipment",
    "brand": "OfficePro",
    "unit": "Piece",
    "weightKg": 0.3,
    "costPrice": 43.71,
    "sellingPrice": 97.66,
    "reorderLevel": 13,
    "currentStock": 910,
    "reservedStock": 74,
    "availableStock": 836,
    "status": "Active"
  },
  {
    "id": "P-022",
    "sku": "SKU-SAF-022",
    "barcode": "890123456022",
    "name": "Steel Toe Boots (Size 10)",
    "category": "Safety Equipment",
    "brand": "IndustrialEdge",
    "unit": "Pair",
    "weightKg": 1.8,
    "costPrice": 55.61,
    "sellingPrice": 99.1,
    "reorderLevel": 30,
    "currentStock": 651,
    "reservedStock": 17,
    "availableStock": 634,
    "status": "Active"
  },
  {
    "id": "P-023",
    "sku": "SKU-SAF-023",
    "barcode": "890123456023",
    "name": "Safety Goggles",
    "category": "Safety Equipment",
    "brand": "LogisticsGear",
    "unit": "Piece",
    "weightKg": 0.1,
    "costPrice": 79.64,
    "sellingPrice": 158.72,
    "reorderLevel": 35,
    "currentStock": 1044,
    "reservedStock": 64,
    "availableStock": 980,
    "status": "Active"
  },
  {
    "id": "P-024",
    "sku": "SKU-SAF-024",
    "barcode": "890123456024",
    "name": "Work Gloves Leather",
    "category": "Safety Equipment",
    "brand": "AcrelyTech",
    "unit": "Pair",
    "weightKg": 0.2,
    "costPrice": 21.65,
    "sellingPrice": 42.92,
    "reorderLevel": 20,
    "currentStock": 544,
    "reservedStock": 27,
    "availableStock": 517,
    "status": "Active"
  },
  {
    "id": "P-025",
    "sku": "SKU-SAF-025",
    "barcode": "890123456025",
    "name": "Hard Hat Yellow",
    "category": "Safety Equipment",
    "brand": "GlobalSafe",
    "unit": "Piece",
    "weightKg": 0.4,
    "costPrice": 3.82,
    "sellingPrice": 8.13,
    "reorderLevel": 44,
    "currentStock": 458,
    "reservedStock": 19,
    "availableStock": 439,
    "status": "Active"
  },
  {
    "id": "P-026",
    "sku": "SKU-SAF-026",
    "barcode": "890123456026",
    "name": "High Visibility Vest (Variant 1)",
    "category": "Safety Equipment",
    "brand": "PackMaster",
    "unit": "Piece",
    "weightKg": 0.3,
    "costPrice": 50.81,
    "sellingPrice": 92.08,
    "reorderLevel": 26,
    "currentStock": 591,
    "reservedStock": 34,
    "availableStock": 557,
    "status": "Active"
  },
  {
    "id": "P-027",
    "sku": "SKU-SAF-027",
    "barcode": "890123456027",
    "name": "Steel Toe Boots (Size 10) (Variant 2)",
    "category": "Safety Equipment",
    "brand": "OfficePro",
    "unit": "Pair",
    "weightKg": 1.8,
    "costPrice": 67.56,
    "sellingPrice": 109.68,
    "reorderLevel": 34,
    "currentStock": 749,
    "reservedStock": 29,
    "availableStock": 720,
    "status": "Active"
  },
  {
    "id": "P-028",
    "sku": "SKU-SAF-028",
    "barcode": "890123456028",
    "name": "Safety Goggles (Variant 3)",
    "category": "Safety Equipment",
    "brand": "IndustrialEdge",
    "unit": "Piece",
    "weightKg": 0.1,
    "costPrice": 14.51,
    "sellingPrice": 32.21,
    "reorderLevel": 34,
    "currentStock": 481,
    "reservedStock": 20,
    "availableStock": 461,
    "status": "Active"
  },
  {
    "id": "P-029",
    "sku": "SKU-SAF-029",
    "barcode": "890123456029",
    "name": "Work Gloves Leather (Variant 4)",
    "category": "Safety Equipment",
    "brand": "LogisticsGear",
    "unit": "Pair",
    "weightKg": 0.2,
    "costPrice": 51.15,
    "sellingPrice": 94.82,
    "reorderLevel": 21,
    "currentStock": 543,
    "reservedStock": 24,
    "availableStock": 519,
    "status": "Active"
  },
  {
    "id": "P-030",
    "sku": "SKU-SAF-030",
    "barcode": "890123456030",
    "name": "Hard Hat Yellow (Variant 5)",
    "category": "Safety Equipment",
    "brand": "AcrelyTech",
    "unit": "Piece",
    "weightKg": 0.4,
    "costPrice": 76.86,
    "sellingPrice": 162.22,
    "reorderLevel": 49,
    "currentStock": 280,
    "reservedStock": 29,
    "availableStock": 251,
    "status": "Active"
  },
  {
    "id": "P-031",
    "sku": "SKU-PAC-031",
    "barcode": "890123456031",
    "name": "Corrugated Box 12x12x12",
    "category": "Packaging",
    "brand": "GlobalSafe",
    "unit": "Pallet",
    "weightKg": 50,
    "costPrice": 79.37,
    "sellingPrice": 147.19,
    "reorderLevel": 38,
    "currentStock": 554,
    "reservedStock": 43,
    "availableStock": 511,
    "status": "Active"
  },
  {
    "id": "P-032",
    "sku": "SKU-PAC-032",
    "barcode": "890123456032",
    "name": "Bubble Wrap Roll 24\"",
    "category": "Packaging",
    "brand": "PackMaster",
    "unit": "Roll",
    "weightKg": 8,
    "costPrice": 9.25,
    "sellingPrice": 14.83,
    "reorderLevel": 19,
    "currentStock": 117,
    "reservedStock": 16,
    "availableStock": 101,
    "status": "Active"
  },
  {
    "id": "P-033",
    "sku": "SKU-PAC-033",
    "barcode": "890123456033",
    "name": "Packing Tape Clear",
    "category": "Packaging",
    "brand": "OfficePro",
    "unit": "Box",
    "weightKg": 4.5,
    "costPrice": 51.03,
    "sellingPrice": 82.41,
    "reorderLevel": 16,
    "currentStock": 1121,
    "reservedStock": 50,
    "availableStock": 1071,
    "status": "Active"
  },
  {
    "id": "P-034",
    "sku": "SKU-PAC-034",
    "barcode": "890123456034",
    "name": "Stretch Film Pallet Wrap",
    "category": "Packaging",
    "brand": "IndustrialEdge",
    "unit": "Roll",
    "weightKg": 15,
    "costPrice": 49.04,
    "sellingPrice": 66.55,
    "reorderLevel": 44,
    "currentStock": 259,
    "reservedStock": 30,
    "availableStock": 229,
    "status": "Active"
  },
  {
    "id": "P-035",
    "sku": "SKU-PAC-035",
    "barcode": "890123456035",
    "name": "Poly Mailers 10x13",
    "category": "Packaging",
    "brand": "LogisticsGear",
    "unit": "Box",
    "weightKg": 6,
    "costPrice": 3.58,
    "sellingPrice": 5.68,
    "reorderLevel": 32,
    "currentStock": 407,
    "reservedStock": 19,
    "availableStock": 388,
    "status": "Active"
  },
  {
    "id": "P-036",
    "sku": "SKU-PAC-036",
    "barcode": "890123456036",
    "name": "Corrugated Box 12x12x12 (Variant 1)",
    "category": "Packaging",
    "brand": "AcrelyTech",
    "unit": "Pallet",
    "weightKg": 50,
    "costPrice": 28.66,
    "sellingPrice": 50.49,
    "reorderLevel": 35,
    "currentStock": 531,
    "reservedStock": 54,
    "availableStock": 477,
    "status": "Active"
  },
  {
    "id": "P-037",
    "sku": "SKU-PAC-037",
    "barcode": "890123456037",
    "name": "Bubble Wrap Roll 24\" (Variant 2)",
    "category": "Packaging",
    "brand": "GlobalSafe",
    "unit": "Roll",
    "weightKg": 8,
    "costPrice": 67.58,
    "sellingPrice": 130.66,
    "reorderLevel": 21,
    "currentStock": 306,
    "reservedStock": 45,
    "availableStock": 261,
    "status": "Active"
  },
  {
    "id": "P-038",
    "sku": "SKU-PAC-038",
    "barcode": "890123456038",
    "name": "Packing Tape Clear (Variant 3)",
    "category": "Packaging",
    "brand": "PackMaster",
    "unit": "Box",
    "weightKg": 4.5,
    "costPrice": 71.62,
    "sellingPrice": 129.46,
    "reorderLevel": 29,
    "currentStock": 405,
    "reservedStock": 12,
    "availableStock": 393,
    "status": "Active"
  },
  {
    "id": "P-039",
    "sku": "SKU-PAC-039",
    "barcode": "890123456039",
    "name": "Stretch Film Pallet Wrap (Variant 4)",
    "category": "Packaging",
    "brand": "OfficePro",
    "unit": "Roll",
    "weightKg": 15,
    "costPrice": 15.37,
    "sellingPrice": 26.56,
    "reorderLevel": 34,
    "currentStock": 624,
    "reservedStock": 15,
    "availableStock": 609,
    "status": "Active"
  },
  {
    "id": "P-040",
    "sku": "SKU-PAC-040",
    "barcode": "890123456040",
    "name": "Poly Mailers 10x13 (Variant 5)",
    "category": "Packaging",
    "brand": "IndustrialEdge",
    "unit": "Box",
    "weightKg": 6,
    "costPrice": 31.5,
    "sellingPrice": 63.51,
    "reorderLevel": 31,
    "currentStock": 647,
    "reservedStock": 24,
    "availableStock": 623,
    "status": "Active"
  },
  {
    "id": "P-041",
    "sku": "SKU-TOO-041",
    "barcode": "890123456041",
    "name": "Pallet Jack Manual",
    "category": "Tools",
    "brand": "LogisticsGear",
    "unit": "Piece",
    "weightKg": 75,
    "costPrice": 43.09,
    "sellingPrice": 65.22,
    "reorderLevel": 40,
    "currentStock": 377,
    "reservedStock": 17,
    "availableStock": 360,
    "status": "Active"
  },
  {
    "id": "P-042",
    "sku": "SKU-TOO-042",
    "barcode": "890123456042",
    "name": "Utility Knife",
    "category": "Tools",
    "brand": "AcrelyTech",
    "unit": "Piece",
    "weightKg": 0.2,
    "costPrice": 77.54,
    "sellingPrice": 102.57,
    "reorderLevel": 17,
    "currentStock": 720,
    "reservedStock": 61,
    "availableStock": 659,
    "status": "Active"
  },
  {
    "id": "P-043",
    "sku": "SKU-TOO-043",
    "barcode": "890123456043",
    "name": "Tape Measure 25ft",
    "category": "Tools",
    "brand": "GlobalSafe",
    "unit": "Piece",
    "weightKg": 0.4,
    "costPrice": 64.54,
    "sellingPrice": 147.17,
    "reorderLevel": 22,
    "currentStock": 671,
    "reservedStock": 38,
    "availableStock": 633,
    "status": "Active"
  },
  {
    "id": "P-044",
    "sku": "SKU-TOO-044",
    "barcode": "890123456044",
    "name": "Cordless Drill 20V",
    "category": "Tools",
    "brand": "PackMaster",
    "unit": "Piece",
    "weightKg": 3.5,
    "costPrice": 38.53,
    "sellingPrice": 79.7,
    "reorderLevel": 15,
    "currentStock": 341,
    "reservedStock": 30,
    "availableStock": 311,
    "status": "Active"
  },
  {
    "id": "P-045",
    "sku": "SKU-TOO-045",
    "barcode": "890123456045",
    "name": "Socket Set 100pc",
    "category": "Tools",
    "brand": "OfficePro",
    "unit": "Set",
    "weightKg": 8.5,
    "costPrice": 75.93,
    "sellingPrice": 166.49,
    "reorderLevel": 46,
    "currentStock": 381,
    "reservedStock": 42,
    "availableStock": 339,
    "status": "Active"
  },
  {
    "id": "P-046",
    "sku": "SKU-TOO-046",
    "barcode": "890123456046",
    "name": "Pallet Jack Manual (Variant 1)",
    "category": "Tools",
    "brand": "IndustrialEdge",
    "unit": "Piece",
    "weightKg": 75,
    "costPrice": 41.74,
    "sellingPrice": 77.71,
    "reorderLevel": 42,
    "currentStock": 914,
    "reservedStock": 44,
    "availableStock": 870,
    "status": "Active"
  },
  {
    "id": "P-047",
    "sku": "SKU-TOO-047",
    "barcode": "890123456047",
    "name": "Utility Knife (Variant 2)",
    "category": "Tools",
    "brand": "LogisticsGear",
    "unit": "Piece",
    "weightKg": 0.2,
    "costPrice": 79.08,
    "sellingPrice": 177.36,
    "reorderLevel": 15,
    "currentStock": 815,
    "reservedStock": 28,
    "availableStock": 787,
    "status": "Active"
  },
  {
    "id": "P-048",
    "sku": "SKU-TOO-048",
    "barcode": "890123456048",
    "name": "Tape Measure 25ft (Variant 3)",
    "category": "Tools",
    "brand": "AcrelyTech",
    "unit": "Piece",
    "weightKg": 0.4,
    "costPrice": 35.92,
    "sellingPrice": 69.34,
    "reorderLevel": 28,
    "currentStock": 513,
    "reservedStock": 55,
    "availableStock": 458,
    "status": "Active"
  },
  {
    "id": "P-049",
    "sku": "SKU-TOO-049",
    "barcode": "890123456049",
    "name": "Cordless Drill 20V (Variant 4)",
    "category": "Tools",
    "brand": "GlobalSafe",
    "unit": "Piece",
    "weightKg": 3.5,
    "costPrice": 79.34,
    "sellingPrice": 123.96,
    "reorderLevel": 34,
    "currentStock": 865,
    "reservedStock": 27,
    "availableStock": 838,
    "status": "Active"
  },
  {
    "id": "P-050",
    "sku": "SKU-TOO-050",
    "barcode": "890123456050",
    "name": "Socket Set 100pc (Variant 5)",
    "category": "Tools",
    "brand": "PackMaster",
    "unit": "Set",
    "weightKg": 8.5,
    "costPrice": 65.77,
    "sellingPrice": 112.52,
    "reorderLevel": 46,
    "currentStock": 628,
    "reservedStock": 50,
    "availableStock": 578,
    "status": "Active"
  }
];
export const mockSuppliers: Supplier[] = [
  {
    "id": "SUP-MERIDIAN",
    "name": "Meridian Supply Co.",
    "contactPerson": "Sarah Jenkins",
    "email": "sarah@meridiansupply.demo",
    "phone": "555-010-0921",
    "address": "100 Meridian Way, Enterprise City",
    "status": "Active",
    "rating": 4.9
  },
  {
    "id": "SUP-001",
    "name": "TechFlow Solutions",
    "code": "SUP1",
    "contactPerson": "Account Rep 1",
    "email": "orders@techflowsolutions.com",
    "phone": "555-100-0000",
    "address": "100 Industrial Pkwy, Logistics City, LC 10000",
    "status": "Active"
  },
  {
    "id": "SUP-002",
    "name": "Global Packaging Inc",
    "code": "SUP2",
    "contactPerson": "Account Rep 2",
    "email": "orders@globalpackaginginc.com",
    "phone": "555-101-0000",
    "address": "200 Industrial Pkwy, Logistics City, LC 10001",
    "status": "Active"
  },
  {
    "id": "SUP-003",
    "name": "SafeGuard Industrial",
    "code": "SUP3",
    "contactPerson": "Account Rep 3",
    "email": "orders@safeguardindustrial.com",
    "phone": "555-102-0000",
    "address": "300 Industrial Pkwy, Logistics City, LC 10002",
    "status": "Active"
  },
  {
    "id": "SUP-004",
    "name": "Office Depot Direct",
    "code": "SUP4",
    "contactPerson": "Account Rep 4",
    "email": "orders@officedepotdirect.com",
    "phone": "555-103-0000",
    "address": "400 Industrial Pkwy, Logistics City, LC 10003",
    "status": "Active"
  },
  {
    "id": "SUP-005",
    "name": "QuickShip Supplies",
    "code": "SUP5",
    "contactPerson": "Account Rep 5",
    "email": "orders@quickshipsupplies.com",
    "phone": "555-104-0000",
    "address": "500 Industrial Pkwy, Logistics City, LC 10004",
    "status": "Active"
  },
  {
    "id": "SUP-006",
    "name": "Apex Manufacturing",
    "code": "SUP6",
    "contactPerson": "Account Rep 6",
    "email": "orders@apexmanufacturing.com",
    "phone": "555-105-0000",
    "address": "600 Industrial Pkwy, Logistics City, LC 10005",
    "status": "Active"
  },
  {
    "id": "SUP-007",
    "name": "Vertex Distribution",
    "code": "SUP7",
    "contactPerson": "Account Rep 7",
    "email": "orders@vertexdistribution.com",
    "phone": "555-106-0000",
    "address": "700 Industrial Pkwy, Logistics City, LC 10006",
    "status": "Active"
  },
  {
    "id": "SUP-008",
    "name": "Horizon Logistics",
    "code": "SUP8",
    "contactPerson": "Account Rep 8",
    "email": "orders@horizonlogistics.com",
    "phone": "555-107-0000",
    "address": "800 Industrial Pkwy, Logistics City, LC 10007",
    "status": "Active"
  },
  {
    "id": "SUP-009",
    "name": "Pioneer Materials",
    "code": "SUP9",
    "contactPerson": "Account Rep 9",
    "email": "orders@pioneermaterials.com",
    "phone": "555-108-0000",
    "address": "900 Industrial Pkwy, Logistics City, LC 10008",
    "status": "Active"
  },
  {
    "id": "SUP-010",
    "name": "Stellar Supply Co",
    "code": "SUP10",
    "contactPerson": "Account Rep 10",
    "email": "orders@stellarsupplyco.com",
    "phone": "555-109-0000",
    "address": "1000 Industrial Pkwy, Logistics City, LC 10009",
    "status": "Active"
  },
  {
    "id": "SUP-011",
    "name": "Summit Brands",
    "code": "SUP11",
    "contactPerson": "Account Rep 11",
    "email": "orders@summitbrands.com",
    "phone": "555-110-0000",
    "address": "1100 Industrial Pkwy, Logistics City, LC 100010",
    "status": "Active"
  },
  {
    "id": "SUP-012",
    "name": "Northeast Tools",
    "code": "SUP12",
    "contactPerson": "Account Rep 12",
    "email": "orders@northeasttools.com",
    "phone": "555-111-0000",
    "address": "1200 Industrial Pkwy, Logistics City, LC 100011",
    "status": "Active"
  },
  {
    "id": "SUP-013",
    "name": "WestCoast Imports",
    "code": "SUP13",
    "contactPerson": "Account Rep 13",
    "email": "orders@westcoastimports.com",
    "phone": "555-112-0000",
    "address": "1300 Industrial Pkwy, Logistics City, LC 100012",
    "status": "Active"
  },
  {
    "id": "SUP-014",
    "name": "Southern Wholesale",
    "code": "SUP14",
    "contactPerson": "Account Rep 14",
    "email": "orders@southernwholesale.com",
    "phone": "555-113-0000",
    "address": "1400 Industrial Pkwy, Logistics City, LC 100013",
    "status": "Active"
  },
  {
    "id": "SUP-015",
    "name": "Central Distributors",
    "code": "SUP15",
    "contactPerson": "Account Rep 15",
    "email": "orders@centraldistributors.com",
    "phone": "555-114-0000",
    "address": "1500 Industrial Pkwy, Logistics City, LC 100014",
    "status": "Active"
  }
];
export const mockCustomers: Customer[] = [
  {
    "id": "CUS-MERIDIAN",
    "name": "Meridian Retail",
    "email": "orders@meridianretail.demo",
    "phone": "555-019-1122",
    "address": "200 Retail Blvd, Commerce Town",
    "status": "Active",
    "totalOrders": 142
  },
  {
    "id": "CUST-001",
    "name": "Acme Corp",
    "code": "CUS1",
    "contactPerson": "Buyer 1",
    "email": "purchasing@acmecorp.com",
    "phone": "555-200-0000",
    "address": "200 Commerce Blvd, Market City, MC 20000",
    "status": "Active"
  },
  {
    "id": "CUST-002",
    "name": "Beta Retail",
    "code": "CUS2",
    "contactPerson": "Buyer 2",
    "email": "purchasing@betaretail.com",
    "phone": "555-201-0000",
    "address": "400 Commerce Blvd, Market City, MC 20001",
    "status": "Active"
  },
  {
    "id": "CUST-003",
    "name": "Gamma Electronics",
    "code": "CUS3",
    "contactPerson": "Buyer 3",
    "email": "purchasing@gammaelectronics.com",
    "phone": "555-202-0000",
    "address": "600 Commerce Blvd, Market City, MC 20002",
    "status": "Active"
  },
  {
    "id": "CUST-004",
    "name": "Delta Hardware",
    "code": "CUS4",
    "contactPerson": "Buyer 4",
    "email": "purchasing@deltahardware.com",
    "phone": "555-203-0000",
    "address": "800 Commerce Blvd, Market City, MC 20003",
    "status": "Active"
  },
  {
    "id": "CUST-005",
    "name": "Epsilon Stores",
    "code": "CUS5",
    "contactPerson": "Buyer 5",
    "email": "purchasing@epsilonstores.com",
    "phone": "555-204-0000",
    "address": "1000 Commerce Blvd, Market City, MC 20004",
    "status": "Active"
  },
  {
    "id": "CUST-006",
    "name": "Zeta Tech",
    "code": "CUS6",
    "contactPerson": "Buyer 6",
    "email": "purchasing@zetatech.com",
    "phone": "555-205-0000",
    "address": "1200 Commerce Blvd, Market City, MC 20005",
    "status": "Active"
  },
  {
    "id": "CUST-007",
    "name": "Eta Logistics",
    "code": "CUS7",
    "contactPerson": "Buyer 7",
    "email": "purchasing@etalogistics.com",
    "phone": "555-206-0000",
    "address": "1400 Commerce Blvd, Market City, MC 20006",
    "status": "Active"
  },
  {
    "id": "CUST-008",
    "name": "Theta Supply",
    "code": "CUS8",
    "contactPerson": "Buyer 8",
    "email": "purchasing@thetasupply.com",
    "phone": "555-207-0000",
    "address": "1600 Commerce Blvd, Market City, MC 20007",
    "status": "Active"
  },
  {
    "id": "CUST-009",
    "name": "Iota Manufacturing",
    "code": "CUS9",
    "contactPerson": "Buyer 9",
    "email": "purchasing@iotamanufacturing.com",
    "phone": "555-208-0000",
    "address": "1800 Commerce Blvd, Market City, MC 20008",
    "status": "Active"
  },
  {
    "id": "CUST-010",
    "name": "Kappa Industries",
    "code": "CUS10",
    "contactPerson": "Buyer 10",
    "email": "purchasing@kappaindustries.com",
    "phone": "555-209-0000",
    "address": "2000 Commerce Blvd, Market City, MC 20009",
    "status": "Active"
  },
  {
    "id": "CUST-011",
    "name": "Lambda Group",
    "code": "CUS11",
    "contactPerson": "Buyer 11",
    "email": "purchasing@lambdagroup.com",
    "phone": "555-210-0000",
    "address": "2200 Commerce Blvd, Market City, MC 200010",
    "status": "Active"
  },
  {
    "id": "CUST-012",
    "name": "Mu Solutions",
    "code": "CUS12",
    "contactPerson": "Buyer 12",
    "email": "purchasing@musolutions.com",
    "phone": "555-211-0000",
    "address": "2400 Commerce Blvd, Market City, MC 200011",
    "status": "Active"
  },
  {
    "id": "CUST-013",
    "name": "Nu Enterprises",
    "code": "CUS13",
    "contactPerson": "Buyer 13",
    "email": "purchasing@nuenterprises.com",
    "phone": "555-212-0000",
    "address": "2600 Commerce Blvd, Market City, MC 200012",
    "status": "Active"
  },
  {
    "id": "CUST-014",
    "name": "Xi Services",
    "code": "CUS14",
    "contactPerson": "Buyer 14",
    "email": "purchasing@xiservices.com",
    "phone": "555-213-0000",
    "address": "2800 Commerce Blvd, Market City, MC 200013",
    "status": "Active"
  },
  {
    "id": "CUST-015",
    "name": "Omicron Partners",
    "code": "CUS15",
    "contactPerson": "Buyer 15",
    "email": "purchasing@omicronpartners.com",
    "phone": "555-214-0000",
    "address": "3000 Commerce Blvd, Market City, MC 200014",
    "status": "Active"
  },
  {
    "id": "CUST-016",
    "name": "Pi Distribution",
    "code": "CUS16",
    "contactPerson": "Buyer 16",
    "email": "purchasing@pidistribution.com",
    "phone": "555-215-0000",
    "address": "3200 Commerce Blvd, Market City, MC 200015",
    "status": "Active"
  },
  {
    "id": "CUST-017",
    "name": "Rho Trading",
    "code": "CUS17",
    "contactPerson": "Buyer 17",
    "email": "purchasing@rhotrading.com",
    "phone": "555-216-0000",
    "address": "3400 Commerce Blvd, Market City, MC 200016",
    "status": "Active"
  },
  {
    "id": "CUST-018",
    "name": "Sigma Goods",
    "code": "CUS18",
    "contactPerson": "Buyer 18",
    "email": "purchasing@sigmagoods.com",
    "phone": "555-217-0000",
    "address": "3600 Commerce Blvd, Market City, MC 200017",
    "status": "Active"
  },
  {
    "id": "CUST-019",
    "name": "Tau Wholesale",
    "code": "CUS19",
    "contactPerson": "Buyer 19",
    "email": "purchasing@tauwholesale.com",
    "phone": "555-218-0000",
    "address": "3800 Commerce Blvd, Market City, MC 200018",
    "status": "Active"
  },
  {
    "id": "CUST-020",
    "name": "Upsilon Brands",
    "code": "CUS20",
    "contactPerson": "Buyer 20",
    "email": "purchasing@upsilonbrands.com",
    "phone": "555-219-0000",
    "address": "4000 Commerce Blvd, Market City, MC 200019",
    "status": "Active"
  }
];
export const mockPurchaseOrders: PurchaseOrder[] = [
  {
    "id": "PO-10482",
    "poNumber": "PO-10482",
    "supplierId": "SUP-MERIDIAN",
    "supplierName": "Meridian Supply Co.",
    "expectedDate": new Date().toISOString(),
    "status": "Sent",
    "totalAmount": 28800.00,
    "items": [
      {
        "productId": "AC-2048",
        "quantity": 240,
        "unitPrice": 120.00,
        "total": 28800.00
      }
    ]
  },
  {
    "id": "PO-2026-0001",
    "poNumber": "PO-2026-0001",
    "supplierId": "SUP-002",
    "supplierName": "Global Packaging Inc",
    "warehouseId": "W-02",
    "orderDate": "2026-08-18",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Sent",
    "items": [
      {
        "id": "PO-ITEM-1-0",
        "productId": "P-004",
        "quantityOrdered": 72,
        "quantityFulfilled": 45,
        "unitPrice": 13.59
      },
      {
        "id": "PO-ITEM-1-1",
        "productId": "P-005",
        "quantityOrdered": 150,
        "quantityFulfilled": 11,
        "unitPrice": 69.56
      },
      {
        "id": "PO-ITEM-1-2",
        "productId": "P-006",
        "quantityOrdered": 65,
        "quantityFulfilled": 24,
        "unitPrice": 57.47
      }
    ],
    "totalAmount": 15148.029999999999
  },
  {
    "id": "PO-2026-0002",
    "poNumber": "PO-2026-0002",
    "supplierId": "SUP-003",
    "supplierName": "SafeGuard Industrial",
    "warehouseId": "W-03",
    "orderDate": "2026-08-09",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-2-0",
        "productId": "P-007",
        "quantityOrdered": 194,
        "quantityFulfilled": 138,
        "unitPrice": 47.78
      },
      {
        "id": "PO-ITEM-2-1",
        "productId": "P-008",
        "quantityOrdered": 225,
        "quantityFulfilled": 194,
        "unitPrice": 17.51
      },
      {
        "id": "PO-ITEM-2-2",
        "productId": "P-009",
        "quantityOrdered": 176,
        "quantityFulfilled": 153,
        "unitPrice": 43.46
      }
    ],
    "totalAmount": 20858.03
  },
  {
    "id": "PO-2026-0003",
    "poNumber": "PO-2026-0003",
    "supplierId": "SUP-004",
    "supplierName": "Office Depot Direct",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Received",
    "items": [
      {
        "id": "PO-ITEM-3-0",
        "productId": "P-010",
        "quantityOrdered": 98,
        "quantityFulfilled": 6,
        "unitPrice": 33.28
      },
      {
        "id": "PO-ITEM-3-1",
        "productId": "P-011",
        "quantityOrdered": 166,
        "quantityFulfilled": 54,
        "unitPrice": 24.3
      },
      {
        "id": "PO-ITEM-3-2",
        "productId": "P-012",
        "quantityOrdered": 214,
        "quantityFulfilled": 207,
        "unitPrice": 75.81
      }
    ],
    "totalAmount": 23518.58
  },
  {
    "id": "PO-2026-0004",
    "poNumber": "PO-2026-0004",
    "supplierId": "SUP-005",
    "supplierName": "QuickShip Supplies",
    "warehouseId": "W-02",
    "orderDate": "2026-08-18",
    "expectedDeliveryDate": "2026-08-18",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-4-0",
        "productId": "P-013",
        "quantityOrdered": 111,
        "quantityFulfilled": 85,
        "unitPrice": 76.88
      },
      {
        "id": "PO-ITEM-4-1",
        "productId": "P-014",
        "quantityOrdered": 94,
        "quantityFulfilled": 27,
        "unitPrice": 70
      },
      {
        "id": "PO-ITEM-4-2",
        "productId": "P-015",
        "quantityOrdered": 126,
        "quantityFulfilled": 73,
        "unitPrice": 35.15
      }
    ],
    "totalAmount": 19542.58
  },
  {
    "id": "PO-2026-0005",
    "poNumber": "PO-2026-0005",
    "supplierId": "SUP-006",
    "supplierName": "Apex Manufacturing",
    "warehouseId": "W-03",
    "orderDate": "2026-08-14",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Draft",
    "items": [
      {
        "id": "PO-ITEM-5-0",
        "productId": "P-016",
        "quantityOrdered": 121,
        "quantityFulfilled": 83,
        "unitPrice": 10.06
      },
      {
        "id": "PO-ITEM-5-1",
        "productId": "P-017",
        "quantityOrdered": 216,
        "quantityFulfilled": 74,
        "unitPrice": 46.38
      },
      {
        "id": "PO-ITEM-5-2",
        "productId": "P-018",
        "quantityOrdered": 236,
        "quantityFulfilled": 226,
        "unitPrice": 15.06
      }
    ],
    "totalAmount": 14789.5
  },
  {
    "id": "PO-2026-0006",
    "poNumber": "PO-2026-0006",
    "supplierId": "SUP-007",
    "supplierName": "Vertex Distribution",
    "warehouseId": "W-01",
    "orderDate": "2026-08-13",
    "expectedDeliveryDate": "2026-08-22",
    "status": "Sent",
    "items": [
      {
        "id": "PO-ITEM-6-0",
        "productId": "P-019",
        "quantityOrdered": 109,
        "quantityFulfilled": 49,
        "unitPrice": 25.52
      },
      {
        "id": "PO-ITEM-6-1",
        "productId": "P-020",
        "quantityOrdered": 143,
        "quantityFulfilled": 133,
        "unitPrice": 52.05
      },
      {
        "id": "PO-ITEM-6-2",
        "productId": "P-021",
        "quantityOrdered": 69,
        "quantityFulfilled": 58,
        "unitPrice": 43.71
      }
    ],
    "totalAmount": 13240.82
  },
  {
    "id": "PO-2026-0007",
    "poNumber": "PO-2026-0007",
    "supplierId": "SUP-008",
    "supplierName": "Horizon Logistics",
    "warehouseId": "W-02",
    "orderDate": "2026-08-10",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-7-0",
        "productId": "P-022",
        "quantityOrdered": 155,
        "quantityFulfilled": 151,
        "unitPrice": 55.61
      },
      {
        "id": "PO-ITEM-7-1",
        "productId": "P-023",
        "quantityOrdered": 142,
        "quantityFulfilled": 95,
        "unitPrice": 79.64
      },
      {
        "id": "PO-ITEM-7-2",
        "productId": "P-024",
        "quantityOrdered": 190,
        "quantityFulfilled": 88,
        "unitPrice": 21.65
      }
    ],
    "totalAmount": 24041.93
  },
  {
    "id": "PO-2026-0008",
    "poNumber": "PO-2026-0008",
    "supplierId": "SUP-009",
    "supplierName": "Pioneer Materials",
    "warehouseId": "W-03",
    "orderDate": "2026-08-14",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-8-0",
        "productId": "P-025",
        "quantityOrdered": 65,
        "quantityFulfilled": 41,
        "unitPrice": 3.82
      },
      {
        "id": "PO-ITEM-8-1",
        "productId": "P-026",
        "quantityOrdered": 207,
        "quantityFulfilled": 58,
        "unitPrice": 50.81
      },
      {
        "id": "PO-ITEM-8-2",
        "productId": "P-027",
        "quantityOrdered": 130,
        "quantityFulfilled": 115,
        "unitPrice": 67.56
      }
    ],
    "totalAmount": 19548.77
  },
  {
    "id": "PO-2026-0009",
    "poNumber": "PO-2026-0009",
    "supplierId": "SUP-010",
    "supplierName": "Stellar Supply Co",
    "warehouseId": "W-01",
    "orderDate": "2026-08-13",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Cancelled",
    "items": [
      {
        "id": "PO-ITEM-9-0",
        "productId": "P-028",
        "quantityOrdered": 228,
        "quantityFulfilled": 6,
        "unitPrice": 14.51
      },
      {
        "id": "PO-ITEM-9-1",
        "productId": "P-029",
        "quantityOrdered": 216,
        "quantityFulfilled": 190,
        "unitPrice": 51.15
      },
      {
        "id": "PO-ITEM-9-2",
        "productId": "P-030",
        "quantityOrdered": 151,
        "quantityFulfilled": 82,
        "unitPrice": 76.86
      }
    ],
    "totalAmount": 25962.54
  },
  {
    "id": "PO-2026-0010",
    "poNumber": "PO-2026-0010",
    "supplierId": "SUP-011",
    "supplierName": "Summit Brands",
    "warehouseId": "W-02",
    "orderDate": "2026-08-09",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Draft",
    "items": [
      {
        "id": "PO-ITEM-10-0",
        "productId": "P-031",
        "quantityOrdered": 147,
        "quantityFulfilled": 72,
        "unitPrice": 79.37
      },
      {
        "id": "PO-ITEM-10-1",
        "productId": "P-032",
        "quantityOrdered": 202,
        "quantityFulfilled": 168,
        "unitPrice": 9.25
      },
      {
        "id": "PO-ITEM-10-2",
        "productId": "P-033",
        "quantityOrdered": 162,
        "quantityFulfilled": 102,
        "unitPrice": 51.03
      }
    ],
    "totalAmount": 21802.75
  },
  {
    "id": "PO-2026-0011",
    "poNumber": "PO-2026-0011",
    "supplierId": "SUP-012",
    "supplierName": "Northeast Tools",
    "warehouseId": "W-03",
    "orderDate": "2026-08-09",
    "expectedDeliveryDate": "2026-08-22",
    "status": "Sent",
    "items": [
      {
        "id": "PO-ITEM-11-0",
        "productId": "P-034",
        "quantityOrdered": 141,
        "quantityFulfilled": 73,
        "unitPrice": 49.04
      },
      {
        "id": "PO-ITEM-11-1",
        "productId": "P-035",
        "quantityOrdered": 63,
        "quantityFulfilled": 40,
        "unitPrice": 3.58
      },
      {
        "id": "PO-ITEM-11-2",
        "productId": "P-036",
        "quantityOrdered": 163,
        "quantityFulfilled": 43,
        "unitPrice": 28.66
      }
    ],
    "totalAmount": 11811.76
  },
  {
    "id": "PO-2026-0012",
    "poNumber": "PO-2026-0012",
    "supplierId": "SUP-013",
    "supplierName": "WestCoast Imports",
    "warehouseId": "W-01",
    "orderDate": "2026-08-19",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-12-0",
        "productId": "P-037",
        "quantityOrdered": 152,
        "quantityFulfilled": 1,
        "unitPrice": 67.58
      },
      {
        "id": "PO-ITEM-12-1",
        "productId": "P-038",
        "quantityOrdered": 121,
        "quantityFulfilled": 75,
        "unitPrice": 71.62
      },
      {
        "id": "PO-ITEM-12-2",
        "productId": "P-039",
        "quantityOrdered": 79,
        "quantityFulfilled": 42,
        "unitPrice": 15.37
      }
    ],
    "totalAmount": 20152.41
  },
  {
    "id": "PO-2026-0013",
    "poNumber": "PO-2026-0013",
    "supplierId": "SUP-014",
    "supplierName": "Southern Wholesale",
    "warehouseId": "W-02",
    "orderDate": "2026-08-16",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Received",
    "items": [
      {
        "id": "PO-ITEM-13-0",
        "productId": "P-040",
        "quantityOrdered": 62,
        "quantityFulfilled": 31,
        "unitPrice": 31.5
      },
      {
        "id": "PO-ITEM-13-1",
        "productId": "P-041",
        "quantityOrdered": 145,
        "quantityFulfilled": 23,
        "unitPrice": 43.09
      },
      {
        "id": "PO-ITEM-13-2",
        "productId": "P-042",
        "quantityOrdered": 205,
        "quantityFulfilled": 117,
        "unitPrice": 77.54
      }
    ],
    "totalAmount": 24096.75
  },
  {
    "id": "PO-2026-0014",
    "poNumber": "PO-2026-0014",
    "supplierId": "SUP-015",
    "supplierName": "Central Distributors",
    "warehouseId": "W-03",
    "orderDate": "2026-08-09",
    "expectedDeliveryDate": "2026-08-22",
    "status": "Cancelled",
    "items": [
      {
        "id": "PO-ITEM-14-0",
        "productId": "P-043",
        "quantityOrdered": 247,
        "quantityFulfilled": 159,
        "unitPrice": 64.54
      },
      {
        "id": "PO-ITEM-14-1",
        "productId": "P-044",
        "quantityOrdered": 214,
        "quantityFulfilled": 133,
        "unitPrice": 38.53
      },
      {
        "id": "PO-ITEM-14-2",
        "productId": "P-045",
        "quantityOrdered": 134,
        "quantityFulfilled": 104,
        "unitPrice": 75.93
      }
    ],
    "totalAmount": 34361.420000000006
  },
  {
    "id": "PO-2026-0015",
    "poNumber": "PO-2026-0015",
    "supplierId": "SUP-001",
    "supplierName": "TechFlow Solutions",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Draft",
    "items": [
      {
        "id": "PO-ITEM-15-0",
        "productId": "P-046",
        "quantityOrdered": 83,
        "quantityFulfilled": 57,
        "unitPrice": 41.74
      },
      {
        "id": "PO-ITEM-15-1",
        "productId": "P-047",
        "quantityOrdered": 233,
        "quantityFulfilled": 92,
        "unitPrice": 79.08
      },
      {
        "id": "PO-ITEM-15-2",
        "productId": "P-048",
        "quantityOrdered": 149,
        "quantityFulfilled": 136,
        "unitPrice": 35.92
      }
    ],
    "totalAmount": 27242.14
  },
  {
    "id": "PO-2026-0016",
    "poNumber": "PO-2026-0016",
    "supplierId": "SUP-002",
    "supplierName": "Global Packaging Inc",
    "warehouseId": "W-02",
    "orderDate": "2026-08-12",
    "expectedDeliveryDate": "2026-08-17",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-16-0",
        "productId": "P-049",
        "quantityOrdered": 205,
        "quantityFulfilled": 142,
        "unitPrice": 79.34
      },
      {
        "id": "PO-ITEM-16-1",
        "productId": "P-050",
        "quantityOrdered": 134,
        "quantityFulfilled": 53,
        "unitPrice": 65.77
      },
      {
        "id": "PO-ITEM-16-2",
        "productId": "P-001",
        "quantityOrdered": 53,
        "quantityFulfilled": 28,
        "unitPrice": 8.62
      }
    ],
    "totalAmount": 25534.74
  },
  {
    "id": "PO-2026-0017",
    "poNumber": "PO-2026-0017",
    "supplierId": "SUP-003",
    "supplierName": "SafeGuard Industrial",
    "warehouseId": "W-03",
    "orderDate": "2026-08-10",
    "expectedDeliveryDate": "2026-08-18",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-17-0",
        "productId": "P-002",
        "quantityOrdered": 205,
        "quantityFulfilled": 98,
        "unitPrice": 25.55
      },
      {
        "id": "PO-ITEM-17-1",
        "productId": "P-003",
        "quantityOrdered": 205,
        "quantityFulfilled": 121,
        "unitPrice": 77.71
      },
      {
        "id": "PO-ITEM-17-2",
        "productId": "P-004",
        "quantityOrdered": 236,
        "quantityFulfilled": 58,
        "unitPrice": 13.59
      }
    ],
    "totalAmount": 24375.54
  },
  {
    "id": "PO-2026-0018",
    "poNumber": "PO-2026-0018",
    "supplierId": "SUP-004",
    "supplierName": "Office Depot Direct",
    "warehouseId": "W-01",
    "orderDate": "2026-08-13",
    "expectedDeliveryDate": "2026-08-19",
    "status": "Received",
    "items": [
      {
        "id": "PO-ITEM-18-0",
        "productId": "P-005",
        "quantityOrdered": 170,
        "quantityFulfilled": 86,
        "unitPrice": 69.56
      },
      {
        "id": "PO-ITEM-18-1",
        "productId": "P-006",
        "quantityOrdered": 90,
        "quantityFulfilled": 1,
        "unitPrice": 57.47
      },
      {
        "id": "PO-ITEM-18-2",
        "productId": "P-007",
        "quantityOrdered": 137,
        "quantityFulfilled": 133,
        "unitPrice": 47.78
      }
    ],
    "totalAmount": 23543.36
  },
  {
    "id": "PO-2026-0019",
    "poNumber": "PO-2026-0019",
    "supplierId": "SUP-005",
    "supplierName": "QuickShip Supplies",
    "warehouseId": "W-02",
    "orderDate": "2026-08-13",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Cancelled",
    "items": [
      {
        "id": "PO-ITEM-19-0",
        "productId": "P-008",
        "quantityOrdered": 204,
        "quantityFulfilled": 68,
        "unitPrice": 17.51
      },
      {
        "id": "PO-ITEM-19-1",
        "productId": "P-009",
        "quantityOrdered": 128,
        "quantityFulfilled": 45,
        "unitPrice": 43.46
      },
      {
        "id": "PO-ITEM-19-2",
        "productId": "P-010",
        "quantityOrdered": 154,
        "quantityFulfilled": 94,
        "unitPrice": 33.28
      }
    ],
    "totalAmount": 14260.04
  },
  {
    "id": "PO-2026-0020",
    "poNumber": "PO-2026-0020",
    "supplierId": "SUP-006",
    "supplierName": "Apex Manufacturing",
    "warehouseId": "W-03",
    "orderDate": "2026-08-09",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-20-0",
        "productId": "P-011",
        "quantityOrdered": 199,
        "quantityFulfilled": 147,
        "unitPrice": 24.3
      },
      {
        "id": "PO-ITEM-20-1",
        "productId": "P-012",
        "quantityOrdered": 192,
        "quantityFulfilled": 141,
        "unitPrice": 75.81
      },
      {
        "id": "PO-ITEM-20-2",
        "productId": "P-013",
        "quantityOrdered": 74,
        "quantityFulfilled": 36,
        "unitPrice": 76.88
      }
    ],
    "totalAmount": 25080.34
  },
  {
    "id": "PO-2026-0021",
    "poNumber": "PO-2026-0021",
    "supplierId": "SUP-007",
    "supplierName": "Vertex Distribution",
    "warehouseId": "W-01",
    "orderDate": "2026-08-08",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Sent",
    "items": [
      {
        "id": "PO-ITEM-21-0",
        "productId": "P-014",
        "quantityOrdered": 119,
        "quantityFulfilled": 53,
        "unitPrice": 70
      },
      {
        "id": "PO-ITEM-21-1",
        "productId": "P-015",
        "quantityOrdered": 160,
        "quantityFulfilled": 60,
        "unitPrice": 35.15
      },
      {
        "id": "PO-ITEM-21-2",
        "productId": "P-016",
        "quantityOrdered": 97,
        "quantityFulfilled": 69,
        "unitPrice": 10.06
      }
    ],
    "totalAmount": 14929.82
  },
  {
    "id": "PO-2026-0022",
    "poNumber": "PO-2026-0022",
    "supplierId": "SUP-008",
    "supplierName": "Horizon Logistics",
    "warehouseId": "W-02",
    "orderDate": "2026-08-18",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-22-0",
        "productId": "P-017",
        "quantityOrdered": 84,
        "quantityFulfilled": 23,
        "unitPrice": 46.38
      },
      {
        "id": "PO-ITEM-22-1",
        "productId": "P-018",
        "quantityOrdered": 246,
        "quantityFulfilled": 85,
        "unitPrice": 15.06
      },
      {
        "id": "PO-ITEM-22-2",
        "productId": "P-019",
        "quantityOrdered": 68,
        "quantityFulfilled": 61,
        "unitPrice": 25.52
      }
    ],
    "totalAmount": 9336.04
  },
  {
    "id": "PO-2026-0023",
    "poNumber": "PO-2026-0023",
    "supplierId": "SUP-009",
    "supplierName": "Pioneer Materials",
    "warehouseId": "W-03",
    "orderDate": "2026-08-15",
    "expectedDeliveryDate": "2026-08-22",
    "status": "Received",
    "items": [
      {
        "id": "PO-ITEM-23-0",
        "productId": "P-020",
        "quantityOrdered": 189,
        "quantityFulfilled": 119,
        "unitPrice": 52.05
      },
      {
        "id": "PO-ITEM-23-1",
        "productId": "P-021",
        "quantityOrdered": 247,
        "quantityFulfilled": 75,
        "unitPrice": 43.71
      },
      {
        "id": "PO-ITEM-23-2",
        "productId": "P-022",
        "quantityOrdered": 171,
        "quantityFulfilled": 137,
        "unitPrice": 55.61
      }
    ],
    "totalAmount": 30143.129999999997
  },
  {
    "id": "PO-2026-0024",
    "poNumber": "PO-2026-0024",
    "supplierId": "SUP-010",
    "supplierName": "Stellar Supply Co",
    "warehouseId": "W-01",
    "orderDate": "2026-08-19",
    "expectedDeliveryDate": "2026-08-20",
    "status": "Receiving",
    "items": [
      {
        "id": "PO-ITEM-24-0",
        "productId": "P-023",
        "quantityOrdered": 55,
        "quantityFulfilled": 36,
        "unitPrice": 79.64
      },
      {
        "id": "PO-ITEM-24-1",
        "productId": "P-024",
        "quantityOrdered": 115,
        "quantityFulfilled": 2,
        "unitPrice": 21.65
      },
      {
        "id": "PO-ITEM-24-2",
        "productId": "P-025",
        "quantityOrdered": 88,
        "quantityFulfilled": 8,
        "unitPrice": 3.82
      }
    ],
    "totalAmount": 7206.11
  },
  {
    "id": "PO-2026-0025",
    "poNumber": "PO-2026-0025",
    "supplierId": "SUP-011",
    "supplierName": "Summit Brands",
    "warehouseId": "W-02",
    "orderDate": "2026-08-15",
    "expectedDeliveryDate": "2026-08-21",
    "status": "Draft",
    "items": [
      {
        "id": "PO-ITEM-25-0",
        "productId": "P-026",
        "quantityOrdered": 156,
        "quantityFulfilled": 109,
        "unitPrice": 50.81
      },
      {
        "id": "PO-ITEM-25-1",
        "productId": "P-027",
        "quantityOrdered": 125,
        "quantityFulfilled": 101,
        "unitPrice": 67.56
      },
      {
        "id": "PO-ITEM-25-2",
        "productId": "P-028",
        "quantityOrdered": 187,
        "quantityFulfilled": 66,
        "unitPrice": 14.51
      }
    ],
    "totalAmount": 19084.73
  }
];
export const mockSalesOrders: SalesOrder[] = [
  {
    "id": "SO-20491",
    "soNumber": "SO-20491",
    "customerId": "CUS-MERIDIAN",
    "customerName": "Meridian Retail",
    "orderDate": new Date().toISOString(),
    "status": "Picking",
    "totalAmount": 2880.00,
    "items": [
      {
        "productId": "AC-2048",
        "quantity": 12,
        "unitPrice": 240.00,
        "total": 2880.00
      }
    ]
  },
  {
    "id": "SO-2026-0001",
    "soNumber": "SO-2026-0001",
    "customerId": "CUST-002",
    "customerName": "Beta Retail",
    "warehouseId": "W-02",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-21",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-1-0",
        "productId": "P-003",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 153.06
      },
      {
        "id": "SO-ITEM-1-1",
        "productId": "P-004",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 30.39
      },
      {
        "id": "SO-ITEM-1-2",
        "productId": "P-005",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 143.14
      },
      {
        "id": "SO-ITEM-1-3",
        "productId": "P-006",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 119.59
      }
    ],
    "totalAmount": 3480.6899999999996
  },
  {
    "id": "SO-2026-0002",
    "soNumber": "SO-2026-0002",
    "customerId": "CUST-003",
    "customerName": "Gamma Electronics",
    "warehouseId": "W-03",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-2-0",
        "productId": "P-005",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 143.14
      },
      {
        "id": "SO-ITEM-2-1",
        "productId": "P-006",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 119.59
      },
      {
        "id": "SO-ITEM-2-2",
        "productId": "P-007",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 68.02
      },
      {
        "id": "SO-ITEM-2-3",
        "productId": "P-008",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 31.65
      }
    ],
    "totalAmount": 3253.41
  },
  {
    "id": "SO-2026-0003",
    "soNumber": "SO-2026-0003",
    "customerId": "CUST-004",
    "customerName": "Delta Hardware",
    "warehouseId": "W-01",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-3-0",
        "productId": "P-007",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 68.02
      },
      {
        "id": "SO-ITEM-3-1",
        "productId": "P-008",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 31.65
      },
      {
        "id": "SO-ITEM-3-2",
        "productId": "P-009",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 60.08
      },
      {
        "id": "SO-ITEM-3-3",
        "productId": "P-010",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 54.34
      }
    ],
    "totalAmount": 1384.37
  },
  {
    "id": "SO-2026-0004",
    "soNumber": "SO-2026-0004",
    "customerId": "CUST-005",
    "customerName": "Epsilon Stores",
    "warehouseId": "W-02",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Shipped",
    "items": [
      {
        "id": "SO-ITEM-4-0",
        "productId": "P-009",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 60.08
      },
      {
        "id": "SO-ITEM-4-1",
        "productId": "P-010",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 54.34
      },
      {
        "id": "SO-ITEM-4-2",
        "productId": "P-011",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 40.81
      },
      {
        "id": "SO-ITEM-4-3",
        "productId": "P-012",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 157.52
      }
    ],
    "totalAmount": 906.6300000000001
  },
  {
    "id": "SO-2026-0005",
    "soNumber": "SO-2026-0005",
    "customerId": "CUST-006",
    "customerName": "Zeta Tech",
    "warehouseId": "W-03",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-5-0",
        "productId": "P-011",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 40.81
      },
      {
        "id": "SO-ITEM-5-1",
        "productId": "P-012",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 157.52
      },
      {
        "id": "SO-ITEM-5-2",
        "productId": "P-013",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 166.18
      },
      {
        "id": "SO-ITEM-5-3",
        "productId": "P-014",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 100.62
      }
    ],
    "totalAmount": 2620.4
  },
  {
    "id": "SO-2026-0006",
    "soNumber": "SO-2026-0006",
    "customerId": "CUST-007",
    "customerName": "Eta Logistics",
    "warehouseId": "W-01",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-6-0",
        "productId": "P-013",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 166.18
      },
      {
        "id": "SO-ITEM-6-1",
        "productId": "P-014",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 100.62
      },
      {
        "id": "SO-ITEM-6-2",
        "productId": "P-015",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 67.64
      },
      {
        "id": "SO-ITEM-6-3",
        "productId": "P-016",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 15.31
      }
    ],
    "totalAmount": 1867.0400000000002
  },
  {
    "id": "SO-2026-0007",
    "soNumber": "SO-2026-0007",
    "customerId": "CUST-008",
    "customerName": "Theta Supply",
    "warehouseId": "W-02",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-22",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-7-0",
        "productId": "P-015",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 67.64
      },
      {
        "id": "SO-ITEM-7-1",
        "productId": "P-016",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 15.31
      },
      {
        "id": "SO-ITEM-7-2",
        "productId": "P-017",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 70.01
      },
      {
        "id": "SO-ITEM-7-3",
        "productId": "P-018",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 29.2
      }
    ],
    "totalAmount": 904.87
  },
  {
    "id": "SO-2026-0008",
    "soNumber": "SO-2026-0008",
    "customerId": "CUST-009",
    "customerName": "Iota Manufacturing",
    "warehouseId": "W-03",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-8-0",
        "productId": "P-017",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 70.01
      },
      {
        "id": "SO-ITEM-8-1",
        "productId": "P-018",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 29.2
      },
      {
        "id": "SO-ITEM-8-2",
        "productId": "P-019",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 41.8
      },
      {
        "id": "SO-ITEM-8-3",
        "productId": "P-020",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 85.88
      }
    ],
    "totalAmount": 1830.5100000000002
  },
  {
    "id": "SO-2026-0009",
    "soNumber": "SO-2026-0009",
    "customerId": "CUST-010",
    "customerName": "Kappa Industries",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-22",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-9-0",
        "productId": "P-019",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 41.8
      },
      {
        "id": "SO-ITEM-9-1",
        "productId": "P-020",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 85.88
      },
      {
        "id": "SO-ITEM-9-2",
        "productId": "P-021",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 97.66
      },
      {
        "id": "SO-ITEM-9-3",
        "productId": "P-022",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 99.1
      }
    ],
    "totalAmount": 2361.6199999999994
  },
  {
    "id": "SO-2026-0010",
    "soNumber": "SO-2026-0010",
    "customerId": "CUST-011",
    "customerName": "Lambda Group",
    "warehouseId": "W-02",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-10-0",
        "productId": "P-021",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 97.66
      },
      {
        "id": "SO-ITEM-10-1",
        "productId": "P-022",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 99.1
      },
      {
        "id": "SO-ITEM-10-2",
        "productId": "P-023",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 158.72
      },
      {
        "id": "SO-ITEM-10-3",
        "productId": "P-024",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 42.92
      }
    ],
    "totalAmount": 3077.7
  },
  {
    "id": "SO-2026-0011",
    "soNumber": "SO-2026-0011",
    "customerId": "CUST-012",
    "customerName": "Mu Solutions",
    "warehouseId": "W-03",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Shipped",
    "items": [
      {
        "id": "SO-ITEM-11-0",
        "productId": "P-023",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 158.72
      },
      {
        "id": "SO-ITEM-11-1",
        "productId": "P-024",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 42.92
      },
      {
        "id": "SO-ITEM-11-2",
        "productId": "P-025",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 8.13
      },
      {
        "id": "SO-ITEM-11-3",
        "productId": "P-026",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 92.08
      }
    ],
    "totalAmount": 3612.0600000000004
  },
  {
    "id": "SO-2026-0012",
    "soNumber": "SO-2026-0012",
    "customerId": "CUST-013",
    "customerName": "Nu Enterprises",
    "warehouseId": "W-01",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-12-0",
        "productId": "P-025",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 8.13
      },
      {
        "id": "SO-ITEM-12-1",
        "productId": "P-026",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 92.08
      },
      {
        "id": "SO-ITEM-12-2",
        "productId": "P-027",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 109.68
      },
      {
        "id": "SO-ITEM-12-3",
        "productId": "P-028",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 32.21
      }
    ],
    "totalAmount": 2004.05
  },
  {
    "id": "SO-2026-0013",
    "soNumber": "SO-2026-0013",
    "customerId": "CUST-014",
    "customerName": "Xi Services",
    "warehouseId": "W-02",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-19",
    "status": "Cancelled",
    "items": [
      {
        "id": "SO-ITEM-13-0",
        "productId": "P-027",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 109.68
      },
      {
        "id": "SO-ITEM-13-1",
        "productId": "P-028",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 32.21
      },
      {
        "id": "SO-ITEM-13-2",
        "productId": "P-029",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 94.82
      },
      {
        "id": "SO-ITEM-13-3",
        "productId": "P-030",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 162.22
      }
    ],
    "totalAmount": 3820.9700000000003
  },
  {
    "id": "SO-2026-0014",
    "soNumber": "SO-2026-0014",
    "customerId": "CUST-015",
    "customerName": "Omicron Partners",
    "warehouseId": "W-03",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-21",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-14-0",
        "productId": "P-029",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 94.82
      },
      {
        "id": "SO-ITEM-14-1",
        "productId": "P-030",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 162.22
      },
      {
        "id": "SO-ITEM-14-2",
        "productId": "P-031",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 147.19
      },
      {
        "id": "SO-ITEM-14-3",
        "productId": "P-032",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 14.83
      }
    ],
    "totalAmount": 4044.54
  },
  {
    "id": "SO-2026-0015",
    "soNumber": "SO-2026-0015",
    "customerId": "CUST-016",
    "customerName": "Pi Distribution",
    "warehouseId": "W-01",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-15-0",
        "productId": "P-031",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 147.19
      },
      {
        "id": "SO-ITEM-15-1",
        "productId": "P-032",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 14.83
      },
      {
        "id": "SO-ITEM-15-2",
        "productId": "P-033",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 82.41
      },
      {
        "id": "SO-ITEM-15-3",
        "productId": "P-034",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 66.55
      }
    ],
    "totalAmount": 1687.3999999999999
  },
  {
    "id": "SO-2026-0016",
    "soNumber": "SO-2026-0016",
    "customerId": "CUST-017",
    "customerName": "Rho Trading",
    "warehouseId": "W-02",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-16-0",
        "productId": "P-033",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 82.41
      },
      {
        "id": "SO-ITEM-16-1",
        "productId": "P-034",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 66.55
      },
      {
        "id": "SO-ITEM-16-2",
        "productId": "P-035",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 5.68
      },
      {
        "id": "SO-ITEM-16-3",
        "productId": "P-036",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 50.49
      }
    ],
    "totalAmount": 1619.0900000000001
  },
  {
    "id": "SO-2026-0017",
    "soNumber": "SO-2026-0017",
    "customerId": "CUST-018",
    "customerName": "Sigma Goods",
    "warehouseId": "W-03",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-21",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-17-0",
        "productId": "P-035",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 5.68
      },
      {
        "id": "SO-ITEM-17-1",
        "productId": "P-036",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 50.49
      },
      {
        "id": "SO-ITEM-17-2",
        "productId": "P-037",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 130.66
      },
      {
        "id": "SO-ITEM-17-3",
        "productId": "P-038",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 129.46
      }
    ],
    "totalAmount": 1574.4100000000003
  },
  {
    "id": "SO-2026-0018",
    "soNumber": "SO-2026-0018",
    "customerId": "CUST-019",
    "customerName": "Tau Wholesale",
    "warehouseId": "W-01",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-18-0",
        "productId": "P-037",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 130.66
      },
      {
        "id": "SO-ITEM-18-1",
        "productId": "P-038",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 129.46
      },
      {
        "id": "SO-ITEM-18-2",
        "productId": "P-039",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 26.56
      },
      {
        "id": "SO-ITEM-18-3",
        "productId": "P-040",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 63.51
      }
    ],
    "totalAmount": 3781.8300000000004
  },
  {
    "id": "SO-2026-0019",
    "soNumber": "SO-2026-0019",
    "customerId": "CUST-020",
    "customerName": "Upsilon Brands",
    "warehouseId": "W-02",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-19",
    "status": "Delivered",
    "items": [
      {
        "id": "SO-ITEM-19-0",
        "productId": "P-039",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 26.56
      },
      {
        "id": "SO-ITEM-19-1",
        "productId": "P-040",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 63.51
      },
      {
        "id": "SO-ITEM-19-2",
        "productId": "P-041",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 65.22
      },
      {
        "id": "SO-ITEM-19-3",
        "productId": "P-042",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 102.57
      }
    ],
    "totalAmount": 1780.8599999999997
  },
  {
    "id": "SO-2026-0020",
    "soNumber": "SO-2026-0020",
    "customerId": "CUST-001",
    "customerName": "Acme Corp",
    "warehouseId": "W-03",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-20-0",
        "productId": "P-041",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 65.22
      },
      {
        "id": "SO-ITEM-20-1",
        "productId": "P-042",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 102.57
      },
      {
        "id": "SO-ITEM-20-2",
        "productId": "P-043",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 147.17
      },
      {
        "id": "SO-ITEM-20-3",
        "productId": "P-044",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 79.7
      }
    ],
    "totalAmount": 1905.88
  },
  {
    "id": "SO-2026-0021",
    "soNumber": "SO-2026-0021",
    "customerId": "CUST-002",
    "customerName": "Beta Retail",
    "warehouseId": "W-01",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-21-0",
        "productId": "P-043",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 147.17
      },
      {
        "id": "SO-ITEM-21-1",
        "productId": "P-044",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 79.7
      },
      {
        "id": "SO-ITEM-21-2",
        "productId": "P-045",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 166.49
      },
      {
        "id": "SO-ITEM-21-3",
        "productId": "P-046",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 77.71
      }
    ],
    "totalAmount": 3911.03
  },
  {
    "id": "SO-2026-0022",
    "soNumber": "SO-2026-0022",
    "customerId": "CUST-003",
    "customerName": "Gamma Electronics",
    "warehouseId": "W-02",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-22-0",
        "productId": "P-045",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 166.49
      },
      {
        "id": "SO-ITEM-22-1",
        "productId": "P-046",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 77.71
      },
      {
        "id": "SO-ITEM-22-2",
        "productId": "P-047",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 177.36
      },
      {
        "id": "SO-ITEM-22-3",
        "productId": "P-048",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 69.34
      }
    ],
    "totalAmount": 1417.75
  },
  {
    "id": "SO-2026-0023",
    "soNumber": "SO-2026-0023",
    "customerId": "CUST-004",
    "customerName": "Delta Hardware",
    "warehouseId": "W-03",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-22",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-23-0",
        "productId": "P-047",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 177.36
      },
      {
        "id": "SO-ITEM-23-1",
        "productId": "P-048",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 69.34
      },
      {
        "id": "SO-ITEM-23-2",
        "productId": "P-049",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 123.96
      },
      {
        "id": "SO-ITEM-23-3",
        "productId": "P-050",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 112.52
      }
    ],
    "totalAmount": 4105.06
  },
  {
    "id": "SO-2026-0024",
    "soNumber": "SO-2026-0024",
    "customerId": "CUST-005",
    "customerName": "Epsilon Stores",
    "warehouseId": "W-01",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-24-0",
        "productId": "P-049",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 123.96
      },
      {
        "id": "SO-ITEM-24-1",
        "productId": "P-050",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 112.52
      },
      {
        "id": "SO-ITEM-24-2",
        "productId": "P-001",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 12.67
      },
      {
        "id": "SO-ITEM-24-3",
        "productId": "P-002",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 34.39
      }
    ],
    "totalAmount": 1759.37
  },
  {
    "id": "SO-2026-0025",
    "soNumber": "SO-2026-0025",
    "customerId": "CUST-006",
    "customerName": "Zeta Tech",
    "warehouseId": "W-02",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-25-0",
        "productId": "P-001",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 12.67
      },
      {
        "id": "SO-ITEM-25-1",
        "productId": "P-002",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 34.39
      },
      {
        "id": "SO-ITEM-25-2",
        "productId": "P-003",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 153.06
      },
      {
        "id": "SO-ITEM-25-3",
        "productId": "P-004",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 30.39
      }
    ],
    "totalAmount": 1861.45
  },
  {
    "id": "SO-2026-0026",
    "soNumber": "SO-2026-0026",
    "customerId": "CUST-007",
    "customerName": "Eta Logistics",
    "warehouseId": "W-03",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Delivered",
    "items": [
      {
        "id": "SO-ITEM-26-0",
        "productId": "P-003",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 153.06
      },
      {
        "id": "SO-ITEM-26-1",
        "productId": "P-004",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 30.39
      },
      {
        "id": "SO-ITEM-26-2",
        "productId": "P-005",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 143.14
      },
      {
        "id": "SO-ITEM-26-3",
        "productId": "P-006",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 119.59
      }
    ],
    "totalAmount": 4524.93
  },
  {
    "id": "SO-2026-0027",
    "soNumber": "SO-2026-0027",
    "customerId": "CUST-008",
    "customerName": "Theta Supply",
    "warehouseId": "W-01",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-19",
    "status": "Cancelled",
    "items": [
      {
        "id": "SO-ITEM-27-0",
        "productId": "P-005",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 143.14
      },
      {
        "id": "SO-ITEM-27-1",
        "productId": "P-006",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 119.59
      },
      {
        "id": "SO-ITEM-27-2",
        "productId": "P-007",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 68.02
      },
      {
        "id": "SO-ITEM-27-3",
        "productId": "P-008",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 31.65
      }
    ],
    "totalAmount": 2640.8499999999995
  },
  {
    "id": "SO-2026-0028",
    "soNumber": "SO-2026-0028",
    "customerId": "CUST-009",
    "customerName": "Iota Manufacturing",
    "warehouseId": "W-02",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-28-0",
        "productId": "P-007",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 68.02
      },
      {
        "id": "SO-ITEM-28-1",
        "productId": "P-008",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 31.65
      },
      {
        "id": "SO-ITEM-28-2",
        "productId": "P-009",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 60.08
      },
      {
        "id": "SO-ITEM-28-3",
        "productId": "P-010",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 54.34
      }
    ],
    "totalAmount": 1313.6100000000001
  },
  {
    "id": "SO-2026-0029",
    "soNumber": "SO-2026-0029",
    "customerId": "CUST-010",
    "customerName": "Kappa Industries",
    "warehouseId": "W-03",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-19",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-29-0",
        "productId": "P-009",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 60.08
      },
      {
        "id": "SO-ITEM-29-1",
        "productId": "P-010",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 54.34
      },
      {
        "id": "SO-ITEM-29-2",
        "productId": "P-011",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 40.81
      },
      {
        "id": "SO-ITEM-29-3",
        "productId": "P-012",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 157.52
      }
    ],
    "totalAmount": 2614.15
  },
  {
    "id": "SO-2026-0030",
    "soNumber": "SO-2026-0030",
    "customerId": "CUST-011",
    "customerName": "Lambda Group",
    "warehouseId": "W-01",
    "orderDate": "2026-08-15",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-30-0",
        "productId": "P-011",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 40.81
      },
      {
        "id": "SO-ITEM-30-1",
        "productId": "P-012",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 157.52
      },
      {
        "id": "SO-ITEM-30-2",
        "productId": "P-013",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 166.18
      },
      {
        "id": "SO-ITEM-30-3",
        "productId": "P-014",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 100.62
      }
    ],
    "totalAmount": 2803.54
  },
  {
    "id": "SO-2026-0031",
    "soNumber": "SO-2026-0031",
    "customerId": "CUST-012",
    "customerName": "Mu Solutions",
    "warehouseId": "W-02",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-19",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-31-0",
        "productId": "P-013",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 166.18
      },
      {
        "id": "SO-ITEM-31-1",
        "productId": "P-014",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 100.62
      },
      {
        "id": "SO-ITEM-31-2",
        "productId": "P-015",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 67.64
      },
      {
        "id": "SO-ITEM-31-3",
        "productId": "P-016",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 15.31
      }
    ],
    "totalAmount": 2869.64
  },
  {
    "id": "SO-2026-0032",
    "soNumber": "SO-2026-0032",
    "customerId": "CUST-013",
    "customerName": "Nu Enterprises",
    "warehouseId": "W-03",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Shipped",
    "items": [
      {
        "id": "SO-ITEM-32-0",
        "productId": "P-015",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 67.64
      },
      {
        "id": "SO-ITEM-32-1",
        "productId": "P-016",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 15.31
      },
      {
        "id": "SO-ITEM-32-2",
        "productId": "P-017",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 70.01
      },
      {
        "id": "SO-ITEM-32-3",
        "productId": "P-018",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 29.2
      }
    ],
    "totalAmount": 1946.64
  },
  {
    "id": "SO-2026-0033",
    "soNumber": "SO-2026-0033",
    "customerId": "CUST-014",
    "customerName": "Xi Services",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Delivered",
    "items": [
      {
        "id": "SO-ITEM-33-0",
        "productId": "P-017",
        "quantityOrdered": 7,
        "quantityFulfilled": 0,
        "unitPrice": 70.01
      },
      {
        "id": "SO-ITEM-33-1",
        "productId": "P-018",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 29.2
      },
      {
        "id": "SO-ITEM-33-2",
        "productId": "P-019",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 41.8
      },
      {
        "id": "SO-ITEM-33-3",
        "productId": "P-020",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 85.88
      }
    ],
    "totalAmount": 2100.67
  },
  {
    "id": "SO-2026-0034",
    "soNumber": "SO-2026-0034",
    "customerId": "CUST-015",
    "customerName": "Omicron Partners",
    "warehouseId": "W-02",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Cancelled",
    "items": [
      {
        "id": "SO-ITEM-34-0",
        "productId": "P-019",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 41.8
      },
      {
        "id": "SO-ITEM-34-1",
        "productId": "P-020",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 85.88
      },
      {
        "id": "SO-ITEM-34-2",
        "productId": "P-021",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 97.66
      },
      {
        "id": "SO-ITEM-34-3",
        "productId": "P-022",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 99.1
      }
    ],
    "totalAmount": 2061.14
  },
  {
    "id": "SO-2026-0035",
    "soNumber": "SO-2026-0035",
    "customerId": "CUST-016",
    "customerName": "Pi Distribution",
    "warehouseId": "W-03",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-22",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-35-0",
        "productId": "P-021",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 97.66
      },
      {
        "id": "SO-ITEM-35-1",
        "productId": "P-022",
        "quantityOrdered": 14,
        "quantityFulfilled": 0,
        "unitPrice": 99.1
      },
      {
        "id": "SO-ITEM-35-2",
        "productId": "P-023",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 158.72
      },
      {
        "id": "SO-ITEM-35-3",
        "productId": "P-024",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 42.92
      }
    ],
    "totalAmount": 2523.2200000000003
  },
  {
    "id": "SO-2026-0036",
    "soNumber": "SO-2026-0036",
    "customerId": "CUST-017",
    "customerName": "Rho Trading",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-36-0",
        "productId": "P-023",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 158.72
      },
      {
        "id": "SO-ITEM-36-1",
        "productId": "P-024",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 42.92
      },
      {
        "id": "SO-ITEM-36-2",
        "productId": "P-025",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 8.13
      },
      {
        "id": "SO-ITEM-36-3",
        "productId": "P-026",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 92.08
      }
    ],
    "totalAmount": 2789.3599999999997
  },
  {
    "id": "SO-2026-0037",
    "soNumber": "SO-2026-0037",
    "customerId": "CUST-018",
    "customerName": "Sigma Goods",
    "warehouseId": "W-02",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-37-0",
        "productId": "P-025",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 8.13
      },
      {
        "id": "SO-ITEM-37-1",
        "productId": "P-026",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 92.08
      },
      {
        "id": "SO-ITEM-37-2",
        "productId": "P-027",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 109.68
      },
      {
        "id": "SO-ITEM-37-3",
        "productId": "P-028",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 32.21
      }
    ],
    "totalAmount": 1207.17
  },
  {
    "id": "SO-2026-0038",
    "soNumber": "SO-2026-0038",
    "customerId": "CUST-019",
    "customerName": "Tau Wholesale",
    "warehouseId": "W-03",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-38-0",
        "productId": "P-027",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 109.68
      },
      {
        "id": "SO-ITEM-38-1",
        "productId": "P-028",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 32.21
      },
      {
        "id": "SO-ITEM-38-2",
        "productId": "P-029",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 94.82
      },
      {
        "id": "SO-ITEM-38-3",
        "productId": "P-030",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 162.22
      }
    ],
    "totalAmount": 4063.49
  },
  {
    "id": "SO-2026-0039",
    "soNumber": "SO-2026-0039",
    "customerId": "CUST-020",
    "customerName": "Upsilon Brands",
    "warehouseId": "W-01",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-24",
    "status": "Shipped",
    "items": [
      {
        "id": "SO-ITEM-39-0",
        "productId": "P-029",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 94.82
      },
      {
        "id": "SO-ITEM-39-1",
        "productId": "P-030",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 162.22
      },
      {
        "id": "SO-ITEM-39-2",
        "productId": "P-031",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 147.19
      },
      {
        "id": "SO-ITEM-39-3",
        "productId": "P-032",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 14.83
      }
    ],
    "totalAmount": 3617.03
  },
  {
    "id": "SO-2026-0040",
    "soNumber": "SO-2026-0040",
    "customerId": "CUST-001",
    "customerName": "Acme Corp",
    "warehouseId": "W-02",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-21",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-40-0",
        "productId": "P-031",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 147.19
      },
      {
        "id": "SO-ITEM-40-1",
        "productId": "P-032",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 14.83
      },
      {
        "id": "SO-ITEM-40-2",
        "productId": "P-033",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 82.41
      },
      {
        "id": "SO-ITEM-40-3",
        "productId": "P-034",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 66.55
      }
    ],
    "totalAmount": 3050.85
  },
  {
    "id": "SO-2026-0041",
    "soNumber": "SO-2026-0041",
    "customerId": "CUST-002",
    "customerName": "Beta Retail",
    "warehouseId": "W-03",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Cancelled",
    "items": [
      {
        "id": "SO-ITEM-41-0",
        "productId": "P-033",
        "quantityOrdered": 13,
        "quantityFulfilled": 0,
        "unitPrice": 82.41
      },
      {
        "id": "SO-ITEM-41-1",
        "productId": "P-034",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 66.55
      },
      {
        "id": "SO-ITEM-41-2",
        "productId": "P-035",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 5.68
      },
      {
        "id": "SO-ITEM-41-3",
        "productId": "P-036",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 50.49
      }
    ],
    "totalAmount": 2446.28
  },
  {
    "id": "SO-2026-0042",
    "soNumber": "SO-2026-0042",
    "customerId": "CUST-003",
    "customerName": "Gamma Electronics",
    "warehouseId": "W-01",
    "orderDate": "2026-08-13",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-42-0",
        "productId": "P-035",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 5.68
      },
      {
        "id": "SO-ITEM-42-1",
        "productId": "P-036",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 50.49
      },
      {
        "id": "SO-ITEM-42-2",
        "productId": "P-037",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 130.66
      },
      {
        "id": "SO-ITEM-42-3",
        "productId": "P-038",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 129.46
      }
    ],
    "totalAmount": 2381.34
  },
  {
    "id": "SO-2026-0043",
    "soNumber": "SO-2026-0043",
    "customerId": "CUST-004",
    "customerName": "Delta Hardware",
    "warehouseId": "W-02",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-22",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-43-0",
        "productId": "P-037",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 130.66
      },
      {
        "id": "SO-ITEM-43-1",
        "productId": "P-038",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 129.46
      },
      {
        "id": "SO-ITEM-43-2",
        "productId": "P-039",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 26.56
      },
      {
        "id": "SO-ITEM-43-3",
        "productId": "P-040",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 63.51
      }
    ],
    "totalAmount": 3821.59
  },
  {
    "id": "SO-2026-0044",
    "soNumber": "SO-2026-0044",
    "customerId": "CUST-005",
    "customerName": "Epsilon Stores",
    "warehouseId": "W-03",
    "orderDate": "2026-08-19",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-44-0",
        "productId": "P-039",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 26.56
      },
      {
        "id": "SO-ITEM-44-1",
        "productId": "P-040",
        "quantityOrdered": 11,
        "quantityFulfilled": 0,
        "unitPrice": 63.51
      },
      {
        "id": "SO-ITEM-44-2",
        "productId": "P-041",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 65.22
      },
      {
        "id": "SO-ITEM-44-3",
        "productId": "P-042",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 102.57
      }
    ],
    "totalAmount": 1852.6100000000001
  },
  {
    "id": "SO-2026-0045",
    "soNumber": "SO-2026-0045",
    "customerId": "CUST-006",
    "customerName": "Zeta Tech",
    "warehouseId": "W-01",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-45-0",
        "productId": "P-041",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 65.22
      },
      {
        "id": "SO-ITEM-45-1",
        "productId": "P-042",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 102.57
      },
      {
        "id": "SO-ITEM-45-2",
        "productId": "P-043",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 147.17
      },
      {
        "id": "SO-ITEM-45-3",
        "productId": "P-044",
        "quantityOrdered": 6,
        "quantityFulfilled": 0,
        "unitPrice": 79.7
      }
    ],
    "totalAmount": 2951.62
  },
  {
    "id": "SO-2026-0046",
    "soNumber": "SO-2026-0046",
    "customerId": "CUST-007",
    "customerName": "Eta Logistics",
    "warehouseId": "W-02",
    "orderDate": "2026-08-17",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Shipped",
    "items": [
      {
        "id": "SO-ITEM-46-0",
        "productId": "P-043",
        "quantityOrdered": 2,
        "quantityFulfilled": 0,
        "unitPrice": 147.17
      },
      {
        "id": "SO-ITEM-46-1",
        "productId": "P-044",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 79.7
      },
      {
        "id": "SO-ITEM-46-2",
        "productId": "P-045",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 166.49
      },
      {
        "id": "SO-ITEM-46-3",
        "productId": "P-046",
        "quantityOrdered": 12,
        "quantityFulfilled": 0,
        "unitPrice": 77.71
      }
    ],
    "totalAmount": 2457.81
  },
  {
    "id": "SO-2026-0047",
    "soNumber": "SO-2026-0047",
    "customerId": "CUST-008",
    "customerName": "Theta Supply",
    "warehouseId": "W-03",
    "orderDate": "2026-08-18",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Delivered",
    "items": [
      {
        "id": "SO-ITEM-47-0",
        "productId": "P-045",
        "quantityOrdered": 1,
        "quantityFulfilled": 0,
        "unitPrice": 166.49
      },
      {
        "id": "SO-ITEM-47-1",
        "productId": "P-046",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 77.71
      },
      {
        "id": "SO-ITEM-47-2",
        "productId": "P-047",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 177.36
      },
      {
        "id": "SO-ITEM-47-3",
        "productId": "P-048",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 69.34
      }
    ],
    "totalAmount": 2628.29
  },
  {
    "id": "SO-2026-0048",
    "soNumber": "SO-2026-0048",
    "customerId": "CUST-009",
    "customerName": "Iota Manufacturing",
    "warehouseId": "W-01",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Packed",
    "items": [
      {
        "id": "SO-ITEM-48-0",
        "productId": "P-047",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 177.36
      },
      {
        "id": "SO-ITEM-48-1",
        "productId": "P-048",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 69.34
      },
      {
        "id": "SO-ITEM-48-2",
        "productId": "P-049",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 123.96
      },
      {
        "id": "SO-ITEM-48-3",
        "productId": "P-050",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 112.52
      }
    ],
    "totalAmount": 2685.34
  },
  {
    "id": "SO-2026-0049",
    "soNumber": "SO-2026-0049",
    "customerId": "CUST-010",
    "customerName": "Kappa Industries",
    "warehouseId": "W-02",
    "orderDate": "2026-08-16",
    "requiredDeliveryDate": "2026-08-20",
    "status": "Pending Allocation",
    "items": [
      {
        "id": "SO-ITEM-49-0",
        "productId": "P-049",
        "quantityOrdered": 3,
        "quantityFulfilled": 0,
        "unitPrice": 123.96
      },
      {
        "id": "SO-ITEM-49-1",
        "productId": "P-050",
        "quantityOrdered": 15,
        "quantityFulfilled": 0,
        "unitPrice": 112.52
      },
      {
        "id": "SO-ITEM-49-2",
        "productId": "P-001",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 12.67
      },
      {
        "id": "SO-ITEM-49-3",
        "productId": "P-002",
        "quantityOrdered": 4,
        "quantityFulfilled": 0,
        "unitPrice": 34.39
      }
    ],
    "totalAmount": 2247.9199999999996
  },
  {
    "id": "SO-2026-0050",
    "soNumber": "SO-2026-0050",
    "customerId": "CUST-011",
    "customerName": "Lambda Group",
    "warehouseId": "W-03",
    "orderDate": "2026-08-14",
    "requiredDeliveryDate": "2026-08-23",
    "status": "Picking",
    "items": [
      {
        "id": "SO-ITEM-50-0",
        "productId": "P-001",
        "quantityOrdered": 8,
        "quantityFulfilled": 0,
        "unitPrice": 12.67
      },
      {
        "id": "SO-ITEM-50-1",
        "productId": "P-002",
        "quantityOrdered": 9,
        "quantityFulfilled": 0,
        "unitPrice": 34.39
      },
      {
        "id": "SO-ITEM-50-2",
        "productId": "P-003",
        "quantityOrdered": 5,
        "quantityFulfilled": 0,
        "unitPrice": 153.06
      },
      {
        "id": "SO-ITEM-50-3",
        "productId": "P-004",
        "quantityOrdered": 10,
        "quantityFulfilled": 0,
        "unitPrice": 30.39
      }
    ],
    "totalAmount": 1480.0700000000002
  }
];
export const mockActivityLogs: ActivityLog[] = [
  {
    "id": "ACT-1",
    "title": "System Initialization",
    "timestamp": "2026-08-18T15:41:09.209Z",
    "type": "system",
    "description": "System initialized with demo data"
  },
  {
    "id": "ACT-2",
    "title": "Order Shipped",
    "timestamp": "2026-08-19T14:41:09.209Z",
    "type": "outbound",
    "description": "SO-2026-0032 shipped via UPS"
  },
  {
    "id": "ACT-3",
    "title": "Stock Received",
    "timestamp": "2026-08-19T13:41:09.209Z",
    "type": "inbound",
    "description": "PO-2026-0010 received at NY-MAIN"
  }
];
export const mockStaff: StaffMember[] = [
  {
    "id": "EMP-001",
    "firstName": "James",
    "lastName": "Smith",
    "email": "james.smith@acrely.com",
    "role": "Admin",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-002",
    "firstName": "Mary",
    "lastName": "Johnson",
    "email": "mary.johnson@acrely.com",
    "role": "Warehouse Manager",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-003",
    "firstName": "Robert",
    "lastName": "Williams",
    "email": "robert.williams@acrely.com",
    "role": "Supervisor",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-004",
    "firstName": "Patricia",
    "lastName": "Brown",
    "email": "patricia.brown@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-005",
    "firstName": "John",
    "lastName": "Jones",
    "email": "john.jones@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-006",
    "firstName": "Jennifer",
    "lastName": "Garcia",
    "email": "jennifer.garcia@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-007",
    "firstName": "Michael",
    "lastName": "Miller",
    "email": "michael.miller@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-008",
    "firstName": "Linda",
    "lastName": "Davis",
    "email": "linda.davis@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-009",
    "firstName": "David",
    "lastName": "Rodriguez",
    "email": "david.rodriguez@acrely.com",
    "role": "Admin",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-010",
    "firstName": "Elizabeth",
    "lastName": "Martinez",
    "email": "elizabeth.martinez@acrely.com",
    "role": "Warehouse Manager",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-011",
    "firstName": "William",
    "lastName": "Hernandez",
    "email": "william.hernandez@acrely.com",
    "role": "Supervisor",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-012",
    "firstName": "Barbara",
    "lastName": "Lopez",
    "email": "barbara.lopez@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-013",
    "firstName": "Richard",
    "lastName": "Gonzalez",
    "email": "richard.gonzalez@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-014",
    "firstName": "Susan",
    "lastName": "Wilson",
    "email": "susan.wilson@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-015",
    "firstName": "Joseph",
    "lastName": "Anderson",
    "email": "joseph.anderson@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-016",
    "firstName": "Jessica",
    "lastName": "Thomas",
    "email": "jessica.thomas@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-017",
    "firstName": "Thomas",
    "lastName": "Taylor",
    "email": "thomas.taylor@acrely.com",
    "role": "Admin",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  },
  {
    "id": "EMP-018",
    "firstName": "Sarah",
    "lastName": "Moore",
    "email": "sarah.moore@acrely.com",
    "role": "Warehouse Manager",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-03"
    ]
  },
  {
    "id": "EMP-019",
    "firstName": "Charles",
    "lastName": "Jackson",
    "email": "charles.jackson@acrely.com",
    "role": "Supervisor",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-01"
    ]
  },
  {
    "id": "EMP-020",
    "firstName": "Karen",
    "lastName": "Martin",
    "email": "karen.martin@acrely.com",
    "role": "Worker",
    "permissions": {} as any,
    "status": "Active",
    "assignedWarehouseIds": [
      "W-02"
    ]
  }
];
export const mockLocations: LocationBin[] = [
  {
    "id": "A01-B03-S02",
    "warehouseId": "W-001",
    "zone": "A01",
    "aisle": "A01",
    "rack": "B03",
    "shelf": "S02",
    "barcode": "LOC-A01-B03-S02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-1",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-01-01",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-PIC-2",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-01-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-3",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-01-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-4",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-01-04",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-PIC-5",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-01-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-6",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-02-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-7",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-02-02",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-PIC-8",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-02-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-9",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-02-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-10",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-02-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-11",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-03-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-12",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-03-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-13",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-03-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-14",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-03-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-15",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-03-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-16",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-04-01",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-PIC-17",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-04-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-18",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-04-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-19",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-04-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-PIC-20",
    "warehouseId": "W-01",
    "zoneId": "Z-PICK",
    "code": "P-04-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-01-BUL-1",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-01-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-2",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-01-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-3",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-01-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-4",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-01-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-5",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-01-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-6",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-02-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-7",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-02-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-8",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-02-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-9",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-02-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-10",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-02-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-11",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-03-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-12",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-03-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-13",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-03-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-14",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-03-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-15",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-03-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-16",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-04-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-17",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-04-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-18",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-04-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-19",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-04-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-BUL-20",
    "warehouseId": "W-01",
    "zoneId": "Z-BULK",
    "code": "B-04-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-1",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-2",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-3",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-4",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-5",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-6",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-7",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-8",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-9",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-10",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-11",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-12",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-13",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-14",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-15",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-16",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-17",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-18",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-19",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-REC-20",
    "warehouseId": "W-01",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-1",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-01-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-2",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-01-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-3",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-01-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-4",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-01-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-5",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-01-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-6",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-02-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-7",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-02-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-8",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-02-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-9",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-02-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-10",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-02-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-11",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-03-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-12",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-03-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-13",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-03-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-14",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-03-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-15",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-03-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-16",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-04-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-17",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-04-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-18",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-04-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-19",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-04-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-STA-20",
    "warehouseId": "W-01",
    "zoneId": "Z-STAGING",
    "code": "S-04-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-1",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-01-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-2",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-01-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-3",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-01-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-4",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-01-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-5",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-01-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-6",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-02-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-7",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-02-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-8",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-02-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-9",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-02-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-10",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-02-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-11",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-03-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-12",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-03-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-13",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-03-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-14",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-03-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-15",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-03-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-16",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-04-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-17",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-04-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-18",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-04-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-19",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-04-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-01-RET-20",
    "warehouseId": "W-01",
    "zoneId": "Z-RETURNS",
    "code": "R-04-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-PIC-1",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-01-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-2",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-01-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-3",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-01-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-4",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-01-04",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-PIC-5",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-01-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-6",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-02-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-7",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-02-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-8",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-02-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-9",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-02-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-10",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-02-05",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-PIC-11",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-03-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-12",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-03-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-13",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-03-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-14",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-03-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-15",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-03-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-16",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-04-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-17",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-04-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-18",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-04-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-19",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-04-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-PIC-20",
    "warehouseId": "W-02",
    "zoneId": "Z-PICK",
    "code": "P-04-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-02-BUL-1",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-01-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-2",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-01-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-3",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-01-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-4",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-01-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-5",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-01-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-6",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-02-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-7",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-02-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-8",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-02-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-9",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-02-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-10",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-02-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-11",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-03-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-12",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-03-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-13",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-03-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-14",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-03-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-15",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-03-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-16",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-04-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-17",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-04-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-18",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-04-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-19",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-04-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-BUL-20",
    "warehouseId": "W-02",
    "zoneId": "Z-BULK",
    "code": "B-04-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-1",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-2",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-3",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-4",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-5",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-6",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-7",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-8",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-9",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-10",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-11",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-12",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-13",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-14",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-15",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-16",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-17",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-18",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-19",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-REC-20",
    "warehouseId": "W-02",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-1",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-01-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-2",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-01-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-3",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-01-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-4",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-01-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-5",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-01-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-6",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-02-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-7",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-02-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-8",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-02-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-9",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-02-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-10",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-02-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-11",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-03-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-12",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-03-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-13",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-03-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-14",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-03-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-15",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-03-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-16",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-04-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-17",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-04-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-18",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-04-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-19",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-04-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-STA-20",
    "warehouseId": "W-02",
    "zoneId": "Z-STAGING",
    "code": "S-04-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-1",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-01-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-2",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-01-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-3",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-01-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-4",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-01-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-5",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-01-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-6",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-02-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-7",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-02-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-8",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-02-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-9",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-02-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-10",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-02-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-11",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-03-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-12",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-03-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-13",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-03-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-14",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-03-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-15",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-03-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-16",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-04-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-17",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-04-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-18",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-04-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-19",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-04-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-02-RET-20",
    "warehouseId": "W-02",
    "zoneId": "Z-RETURNS",
    "code": "R-04-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-PIC-1",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-01-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-2",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-01-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-3",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-01-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-4",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-01-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-5",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-01-05",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-PIC-6",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-02-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-7",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-02-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-8",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-02-03",
    "type": "Pick",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-PIC-9",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-02-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-10",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-02-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-11",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-03-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-12",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-03-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-13",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-03-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-14",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-03-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-15",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-03-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-16",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-04-01",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-17",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-04-02",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-18",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-04-03",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-19",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-04-04",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-PIC-20",
    "warehouseId": "W-03",
    "zoneId": "Z-PICK",
    "code": "P-04-05",
    "type": "Pick",
    "status": "Active"
  },
  {
    "id": "LOC-W-03-BUL-1",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-01-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-2",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-01-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-3",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-01-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-4",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-01-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-5",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-01-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-6",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-02-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-7",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-02-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-8",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-02-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-9",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-02-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-10",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-02-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-11",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-03-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-12",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-03-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-13",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-03-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-14",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-03-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-15",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-03-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-16",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-04-01",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-17",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-04-02",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-18",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-04-03",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-19",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-04-04",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-BUL-20",
    "warehouseId": "W-03",
    "zoneId": "Z-BULK",
    "code": "B-04-05",
    "type": "Bulk",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-1",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-2",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-3",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-4",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-5",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-01-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-6",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-7",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-8",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-9",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-10",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-02-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-11",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-12",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-13",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-14",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-15",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-03-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-16",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-01",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-17",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-02",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-18",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-03",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-19",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-04",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-REC-20",
    "warehouseId": "W-03",
    "zoneId": "Z-RECEIVING",
    "code": "R-04-05",
    "type": "Receiving",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-1",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-01-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-2",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-01-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-3",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-01-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-4",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-01-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-5",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-01-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-6",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-02-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-7",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-02-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-8",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-02-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-9",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-02-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-10",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-02-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-11",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-03-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-12",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-03-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-13",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-03-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-14",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-03-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-15",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-03-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-16",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-04-01",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-17",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-04-02",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-18",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-04-03",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-19",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-04-04",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-STA-20",
    "warehouseId": "W-03",
    "zoneId": "Z-STAGING",
    "code": "S-04-05",
    "type": "Staging",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-1",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-01-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-2",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-01-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-3",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-01-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-4",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-01-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-5",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-01-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-6",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-02-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-7",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-02-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-8",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-02-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-9",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-02-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-10",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-02-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-11",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-03-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-12",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-03-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-13",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-03-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-14",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-03-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-15",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-03-05",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-16",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-04-01",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-17",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-04-02",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-18",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-04-03",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-19",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-04-04",
    "type": "Returns",
    "status": "Empty"
  },
  {
    "id": "LOC-W-03-RET-20",
    "warehouseId": "W-03",
    "zoneId": "Z-RETURNS",
    "code": "R-04-05",
    "type": "Returns",
    "status": "Empty"
  }
];
export const mockInventoryItems: InventoryItem[] = [
  {
    "id": "INV-AC-2048-1",
    "productId": "AC-2048",
    "locationBinId": "A01-B03-S02", "warehouseId": "W-001",
    "quantity": 240,
    "batchNumber": "B-2048-1",
    "status": "Available"
  },
  {
    "id": "INV-P-001-W-01",
    "productId": "P-001",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-15",
    "quantity": 49,
    "status": "Available",
    "batchNumber": "B-2026-56",
    "expiryDate": "2026-10-20"
  },
  {
    "id": "INV-P-001-W-01-RES",
    "productId": "P-001",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-15",
    "quantity": 22,
    "status": "Reserved"
  },
  {
    "id": "INV-P-001-W-02",
    "productId": "P-001",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 203,
    "status": "Available",
    "batchNumber": "B-2026-479",
    "expiryDate": "2026-08-23"
  },
  {
    "id": "INV-P-001-W-02-RES",
    "productId": "P-001",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 24,
    "status": "Reserved"
  },
  {
    "id": "INV-P-002-W-01",
    "productId": "P-002",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-3",
    "quantity": 243,
    "status": "Available",
    "batchNumber": "B-2026-0",
    "expiryDate": "2026-09-22"
  },
  {
    "id": "INV-P-002-W-01-RES",
    "productId": "P-002",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-3",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-002-W-02",
    "productId": "P-002",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 144,
    "status": "Available",
    "batchNumber": "B-2026-584",
    "expiryDate": "2026-11-03"
  },
  {
    "id": "INV-P-002-W-02-RES",
    "productId": "P-002",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 17,
    "status": "Reserved"
  },
  {
    "id": "INV-P-003-W-03",
    "productId": "P-003",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 148,
    "status": "Available",
    "batchNumber": "B-2026-495",
    "expiryDate": "2026-08-19"
  },
  {
    "id": "INV-P-003-W-03-RES",
    "productId": "P-003",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 25,
    "status": "Reserved"
  },
  {
    "id": "INV-P-004-W-01",
    "productId": "P-004",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-12",
    "quantity": 22,
    "status": "Available",
    "batchNumber": "B-2026-328",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-004-W-01-RES",
    "productId": "P-004",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-12",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-004-W-03",
    "productId": "P-004",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 88,
    "status": "Available",
    "batchNumber": "B-2026-858",
    "expiryDate": "2026-09-14"
  },
  {
    "id": "INV-P-004-W-03-RES",
    "productId": "P-004",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 6,
    "status": "Reserved"
  },
  {
    "id": "INV-P-005-W-01",
    "productId": "P-005",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 156,
    "status": "Available",
    "batchNumber": "B-2026-979",
    "expiryDate": "2026-12-10"
  },
  {
    "id": "INV-P-005-W-01-RES",
    "productId": "P-005",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 8,
    "status": "Reserved"
  },
  {
    "id": "INV-P-005-W-02",
    "productId": "P-005",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-15",
    "quantity": 311,
    "status": "Available",
    "batchNumber": "B-2026-320",
    "expiryDate": "2026-09-14"
  },
  {
    "id": "INV-P-005-W-02-RES",
    "productId": "P-005",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-15",
    "quantity": 20,
    "status": "Reserved"
  },
  {
    "id": "INV-P-006-W-01",
    "productId": "P-006",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-12",
    "quantity": 82,
    "status": "Available",
    "batchNumber": "B-2026-360",
    "expiryDate": "2026-09-25"
  },
  {
    "id": "INV-P-006-W-01-RES",
    "productId": "P-006",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-12",
    "quantity": 10,
    "status": "Reserved"
  },
  {
    "id": "INV-P-006-W-02",
    "productId": "P-006",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-13",
    "quantity": 192,
    "status": "Available",
    "batchNumber": "B-2026-440",
    "expiryDate": "2026-08-24"
  },
  {
    "id": "INV-P-006-W-02-RES",
    "productId": "P-006",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-13",
    "quantity": 10,
    "status": "Reserved"
  },
  {
    "id": "INV-P-007-W-02",
    "productId": "P-007",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-16",
    "quantity": 17,
    "status": "Available",
    "batchNumber": "B-2026-485",
    "expiryDate": "2026-10-04"
  },
  {
    "id": "INV-P-007-W-02-RES",
    "productId": "P-007",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-16",
    "quantity": 13,
    "status": "Reserved"
  },
  {
    "id": "INV-P-007-W-03",
    "productId": "P-007",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-6",
    "quantity": 370,
    "status": "Available",
    "batchNumber": "B-2026-960",
    "expiryDate": "2026-09-30"
  },
  {
    "id": "INV-P-007-W-03-RES",
    "productId": "P-007",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-6",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-008-W-01",
    "productId": "P-008",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 100,
    "status": "Available",
    "batchNumber": "B-2026-381",
    "expiryDate": "2026-09-26"
  },
  {
    "id": "INV-P-008-W-01-RES",
    "productId": "P-008",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-009-W-01",
    "productId": "P-009",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-9",
    "quantity": 230,
    "status": "Available",
    "batchNumber": "B-2026-181",
    "expiryDate": "2026-10-17"
  },
  {
    "id": "INV-P-009-W-01-RES",
    "productId": "P-009",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-9",
    "quantity": 8,
    "status": "Reserved"
  },
  {
    "id": "INV-P-009-W-02",
    "productId": "P-009",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-11",
    "quantity": 39,
    "status": "Available",
    "batchNumber": "B-2026-750",
    "expiryDate": "2026-12-08"
  },
  {
    "id": "INV-P-009-W-02-RES",
    "productId": "P-009",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-11",
    "quantity": 17,
    "status": "Reserved"
  },
  {
    "id": "INV-P-010-W-02",
    "productId": "P-010",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-7",
    "quantity": 323,
    "status": "Available",
    "batchNumber": "B-2026-548",
    "expiryDate": "2026-11-05"
  },
  {
    "id": "INV-P-010-W-02-RES",
    "productId": "P-010",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-7",
    "quantity": 26,
    "status": "Reserved"
  },
  {
    "id": "INV-P-010-W-03",
    "productId": "P-010",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-3",
    "quantity": 233,
    "status": "Available",
    "batchNumber": "B-2026-291",
    "expiryDate": "2026-10-09"
  },
  {
    "id": "INV-P-010-W-03-RES",
    "productId": "P-010",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-3",
    "quantity": 4,
    "status": "Reserved"
  },
  {
    "id": "INV-P-011-W-01",
    "productId": "P-011",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 94,
    "status": "Available",
    "batchNumber": "B-2026-655",
    "expiryDate": "2026-11-21"
  },
  {
    "id": "INV-P-011-W-02",
    "productId": "P-011",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-12",
    "quantity": 147,
    "status": "Available",
    "batchNumber": "B-2026-395",
    "expiryDate": "2026-09-07"
  },
  {
    "id": "INV-P-011-W-02-RES",
    "productId": "P-011",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-12",
    "quantity": 15,
    "status": "Reserved"
  },
  {
    "id": "INV-P-011-W-03",
    "productId": "P-011",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 87,
    "status": "Available",
    "batchNumber": "B-2026-386",
    "expiryDate": "2026-10-16"
  },
  {
    "id": "INV-P-011-W-03-RES",
    "productId": "P-011",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 12,
    "status": "Reserved"
  },
  {
    "id": "INV-P-012-W-01",
    "productId": "P-012",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-5",
    "quantity": 362,
    "status": "Available",
    "batchNumber": "B-2026-864",
    "expiryDate": "2026-11-11"
  },
  {
    "id": "INV-P-012-W-01-RES",
    "productId": "P-012",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-5",
    "quantity": 23,
    "status": "Reserved"
  },
  {
    "id": "INV-P-012-W-02",
    "productId": "P-012",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 235,
    "status": "Available",
    "batchNumber": "B-2026-822",
    "expiryDate": "2026-12-07"
  },
  {
    "id": "INV-P-012-W-02-RES",
    "productId": "P-012",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 11,
    "status": "Reserved"
  },
  {
    "id": "INV-P-013-W-02",
    "productId": "P-013",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-14",
    "quantity": 408,
    "status": "Available",
    "batchNumber": "B-2026-383",
    "expiryDate": "2026-10-11"
  },
  {
    "id": "INV-P-013-W-02-RES",
    "productId": "P-013",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-14",
    "quantity": 22,
    "status": "Reserved"
  },
  {
    "id": "INV-P-013-W-03",
    "productId": "P-013",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-1",
    "quantity": 94,
    "status": "Available",
    "batchNumber": "B-2026-891",
    "expiryDate": "2026-11-24"
  },
  {
    "id": "INV-P-013-W-03-RES",
    "productId": "P-013",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-1",
    "quantity": 15,
    "status": "Reserved"
  },
  {
    "id": "INV-P-014-W-03",
    "productId": "P-014",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 210,
    "status": "Available",
    "batchNumber": "B-2026-265",
    "expiryDate": "2026-11-20"
  },
  {
    "id": "INV-P-014-W-03-RES",
    "productId": "P-014",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-015-W-01",
    "productId": "P-015",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 73,
    "status": "Available",
    "batchNumber": "B-2026-981",
    "expiryDate": "2026-09-05"
  },
  {
    "id": "INV-P-015-W-01-RES",
    "productId": "P-015",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-016-W-01",
    "productId": "P-016",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 90,
    "status": "Available",
    "batchNumber": "B-2026-290",
    "expiryDate": "2026-10-13"
  },
  {
    "id": "INV-P-016-W-01-RES",
    "productId": "P-016",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 27,
    "status": "Reserved"
  },
  {
    "id": "INV-P-016-W-02",
    "productId": "P-016",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 281,
    "status": "Available",
    "batchNumber": "B-2026-966",
    "expiryDate": "2026-10-02"
  },
  {
    "id": "INV-P-016-W-02-RES",
    "productId": "P-016",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 19,
    "status": "Reserved"
  },
  {
    "id": "INV-P-016-W-03",
    "productId": "P-016",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 323,
    "status": "Available",
    "batchNumber": "B-2026-105",
    "expiryDate": "2026-09-22"
  },
  {
    "id": "INV-P-016-W-03-RES",
    "productId": "P-016",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 18,
    "status": "Reserved"
  },
  {
    "id": "INV-P-017-W-01",
    "productId": "P-017",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 294,
    "status": "Available",
    "batchNumber": "B-2026-128",
    "expiryDate": "2026-10-11"
  },
  {
    "id": "INV-P-017-W-01-RES",
    "productId": "P-017",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 19,
    "status": "Reserved"
  },
  {
    "id": "INV-P-017-W-02",
    "productId": "P-017",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 26,
    "status": "Available",
    "batchNumber": "B-2026-878",
    "expiryDate": "2026-10-20"
  },
  {
    "id": "INV-P-017-W-02-RES",
    "productId": "P-017",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-017-W-03",
    "productId": "P-017",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-17",
    "quantity": 293,
    "status": "Available",
    "batchNumber": "B-2026-326",
    "expiryDate": "2026-09-05"
  },
  {
    "id": "INV-P-017-W-03-RES",
    "productId": "P-017",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-17",
    "quantity": 17,
    "status": "Reserved"
  },
  {
    "id": "INV-P-018-W-02",
    "productId": "P-018",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 384,
    "status": "Available",
    "batchNumber": "B-2026-997",
    "expiryDate": "2026-10-09"
  },
  {
    "id": "INV-P-018-W-02-RES",
    "productId": "P-018",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 23,
    "status": "Reserved"
  },
  {
    "id": "INV-P-018-W-03",
    "productId": "P-018",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-7",
    "quantity": 96,
    "status": "Available",
    "batchNumber": "B-2026-604",
    "expiryDate": "2026-12-01"
  },
  {
    "id": "INV-P-018-W-03-RES",
    "productId": "P-018",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-7",
    "quantity": 11,
    "status": "Reserved"
  },
  {
    "id": "INV-P-019-W-01",
    "productId": "P-019",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 209,
    "status": "Available",
    "batchNumber": "B-2026-424",
    "expiryDate": "2026-11-04"
  },
  {
    "id": "INV-P-019-W-01-RES",
    "productId": "P-019",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 28,
    "status": "Reserved"
  },
  {
    "id": "INV-P-019-W-02",
    "productId": "P-019",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-15",
    "quantity": 201,
    "status": "Available",
    "batchNumber": "B-2026-442",
    "expiryDate": "2026-12-07"
  },
  {
    "id": "INV-P-019-W-02-RES",
    "productId": "P-019",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-15",
    "quantity": 28,
    "status": "Reserved"
  },
  {
    "id": "INV-P-019-W-03",
    "productId": "P-019",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-20",
    "quantity": 206,
    "status": "Available",
    "batchNumber": "B-2026-223",
    "expiryDate": "2026-11-18"
  },
  {
    "id": "INV-P-019-W-03-RES",
    "productId": "P-019",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-20",
    "quantity": 1,
    "status": "Reserved"
  },
  {
    "id": "INV-P-020-W-01",
    "productId": "P-020",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 104,
    "status": "Available",
    "batchNumber": "B-2026-338",
    "expiryDate": "2026-11-23"
  },
  {
    "id": "INV-P-020-W-01-RES",
    "productId": "P-020",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 21,
    "status": "Reserved"
  },
  {
    "id": "INV-P-020-W-02",
    "productId": "P-020",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 345,
    "status": "Available",
    "batchNumber": "B-2026-39",
    "expiryDate": "2026-12-05"
  },
  {
    "id": "INV-P-020-W-02-RES",
    "productId": "P-020",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 28,
    "status": "Reserved"
  },
  {
    "id": "INV-P-020-W-03",
    "productId": "P-020",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-18",
    "quantity": 23,
    "status": "Available",
    "batchNumber": "B-2026-440",
    "expiryDate": "2026-10-05"
  },
  {
    "id": "INV-P-020-W-03-RES",
    "productId": "P-020",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-18",
    "quantity": 15,
    "status": "Reserved"
  },
  {
    "id": "INV-P-021-W-01",
    "productId": "P-021",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 274,
    "status": "Available",
    "batchNumber": "B-2026-64",
    "expiryDate": "2026-12-10"
  },
  {
    "id": "INV-P-021-W-01-RES",
    "productId": "P-021",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-18",
    "quantity": 27,
    "status": "Reserved"
  },
  {
    "id": "INV-P-021-W-02",
    "productId": "P-021",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 309,
    "status": "Available",
    "batchNumber": "B-2026-391",
    "expiryDate": "2026-11-11"
  },
  {
    "id": "INV-P-021-W-02-RES",
    "productId": "P-021",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 20,
    "status": "Reserved"
  },
  {
    "id": "INV-P-021-W-03",
    "productId": "P-021",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 253,
    "status": "Available",
    "batchNumber": "B-2026-854",
    "expiryDate": "2026-10-30"
  },
  {
    "id": "INV-P-021-W-03-RES",
    "productId": "P-021",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 27,
    "status": "Reserved"
  },
  {
    "id": "INV-P-022-W-01",
    "productId": "P-022",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 237,
    "status": "Available",
    "batchNumber": "B-2026-528",
    "expiryDate": "2026-10-24"
  },
  {
    "id": "INV-P-022-W-01-RES",
    "productId": "P-022",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-022-W-03",
    "productId": "P-022",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-13",
    "quantity": 397,
    "status": "Available",
    "batchNumber": "B-2026-925",
    "expiryDate": "2026-08-28"
  },
  {
    "id": "INV-P-022-W-03-RES",
    "productId": "P-022",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-13",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-023-W-01",
    "productId": "P-023",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 318,
    "status": "Available",
    "batchNumber": "B-2026-268",
    "expiryDate": "2026-10-17"
  },
  {
    "id": "INV-P-023-W-01-RES",
    "productId": "P-023",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-023-W-02",
    "productId": "P-023",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-3",
    "quantity": 267,
    "status": "Available",
    "batchNumber": "B-2026-30",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-023-W-02-RES",
    "productId": "P-023",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-3",
    "quantity": 25,
    "status": "Reserved"
  },
  {
    "id": "INV-P-023-W-03",
    "productId": "P-023",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 395,
    "status": "Available",
    "batchNumber": "B-2026-511",
    "expiryDate": "2026-09-26"
  },
  {
    "id": "INV-P-023-W-03-RES",
    "productId": "P-023",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 25,
    "status": "Reserved"
  },
  {
    "id": "INV-P-024-W-01",
    "productId": "P-024",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 115,
    "status": "Available",
    "batchNumber": "B-2026-998",
    "expiryDate": "2026-12-06"
  },
  {
    "id": "INV-P-024-W-01-RES",
    "productId": "P-024",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 13,
    "status": "Reserved"
  },
  {
    "id": "INV-P-024-W-02",
    "productId": "P-024",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-13",
    "quantity": 350,
    "status": "Available",
    "batchNumber": "B-2026-629",
    "expiryDate": "2026-09-01"
  },
  {
    "id": "INV-P-024-W-03",
    "productId": "P-024",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-19",
    "quantity": 52,
    "status": "Available",
    "batchNumber": "B-2026-381",
    "expiryDate": "2026-10-13"
  },
  {
    "id": "INV-P-024-W-03-RES",
    "productId": "P-024",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-19",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-025-W-02",
    "productId": "P-025",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-14",
    "quantity": 386,
    "status": "Available",
    "batchNumber": "B-2026-306",
    "expiryDate": "2026-12-03"
  },
  {
    "id": "INV-P-025-W-02-RES",
    "productId": "P-025",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-14",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-025-W-03",
    "productId": "P-025",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 53,
    "status": "Available",
    "batchNumber": "B-2026-585",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-025-W-03-RES",
    "productId": "P-025",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-4",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-026-W-01",
    "productId": "P-026",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 103,
    "status": "Available",
    "batchNumber": "B-2026-660",
    "expiryDate": "2026-11-10"
  },
  {
    "id": "INV-P-026-W-01-RES",
    "productId": "P-026",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-026-W-02",
    "productId": "P-026",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-5",
    "quantity": 256,
    "status": "Available",
    "batchNumber": "B-2026-879",
    "expiryDate": "2026-11-29"
  },
  {
    "id": "INV-P-026-W-02-RES",
    "productId": "P-026",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-5",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-026-W-03",
    "productId": "P-026",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-14",
    "quantity": 198,
    "status": "Available",
    "batchNumber": "B-2026-755",
    "expiryDate": "2026-12-01"
  },
  {
    "id": "INV-P-026-W-03-RES",
    "productId": "P-026",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-14",
    "quantity": 4,
    "status": "Reserved"
  },
  {
    "id": "INV-P-027-W-01",
    "productId": "P-027",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 365,
    "status": "Available",
    "batchNumber": "B-2026-739",
    "expiryDate": "2026-09-05"
  },
  {
    "id": "INV-P-027-W-01-RES",
    "productId": "P-027",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 23,
    "status": "Reserved"
  },
  {
    "id": "INV-P-027-W-03",
    "productId": "P-027",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 350,
    "status": "Available",
    "batchNumber": "B-2026-514",
    "expiryDate": "2026-09-17"
  },
  {
    "id": "INV-P-027-W-03-RES",
    "productId": "P-027",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 6,
    "status": "Reserved"
  },
  {
    "id": "INV-P-028-W-01",
    "productId": "P-028",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 76,
    "status": "Available",
    "batchNumber": "B-2026-480",
    "expiryDate": "2026-10-14"
  },
  {
    "id": "INV-P-028-W-01-RES",
    "productId": "P-028",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 2,
    "status": "Reserved"
  },
  {
    "id": "INV-P-028-W-02",
    "productId": "P-028",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 45,
    "status": "Available",
    "batchNumber": "B-2026-913",
    "expiryDate": "2026-11-29"
  },
  {
    "id": "INV-P-028-W-02-RES",
    "productId": "P-028",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-028-W-03",
    "productId": "P-028",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-16",
    "quantity": 340,
    "status": "Available",
    "batchNumber": "B-2026-149",
    "expiryDate": "2026-10-21"
  },
  {
    "id": "INV-P-028-W-03-RES",
    "productId": "P-028",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-16",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-029-W-01",
    "productId": "P-029",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-13",
    "quantity": 14,
    "status": "Available",
    "batchNumber": "B-2026-921",
    "expiryDate": "2026-11-18"
  },
  {
    "id": "INV-P-029-W-01-RES",
    "productId": "P-029",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-13",
    "quantity": 7,
    "status": "Reserved"
  },
  {
    "id": "INV-P-029-W-02",
    "productId": "P-029",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-8",
    "quantity": 268,
    "status": "Available",
    "batchNumber": "B-2026-866",
    "expiryDate": "2026-09-27"
  },
  {
    "id": "INV-P-029-W-02-RES",
    "productId": "P-029",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-8",
    "quantity": 13,
    "status": "Reserved"
  },
  {
    "id": "INV-P-029-W-03",
    "productId": "P-029",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-14",
    "quantity": 237,
    "status": "Available",
    "batchNumber": "B-2026-772",
    "expiryDate": "2026-09-30"
  },
  {
    "id": "INV-P-029-W-03-RES",
    "productId": "P-029",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-14",
    "quantity": 4,
    "status": "Reserved"
  },
  {
    "id": "INV-P-030-W-01",
    "productId": "P-030",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-10",
    "quantity": 147,
    "status": "Available",
    "batchNumber": "B-2026-119",
    "expiryDate": "2026-11-10"
  },
  {
    "id": "INV-P-030-W-01-RES",
    "productId": "P-030",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-10",
    "quantity": 20,
    "status": "Reserved"
  },
  {
    "id": "INV-P-030-W-03",
    "productId": "P-030",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-13",
    "quantity": 104,
    "status": "Available",
    "batchNumber": "B-2026-113",
    "expiryDate": "2026-11-22"
  },
  {
    "id": "INV-P-030-W-03-RES",
    "productId": "P-030",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-13",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-031-W-02",
    "productId": "P-031",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-2",
    "quantity": 171,
    "status": "Available",
    "batchNumber": "B-2026-793",
    "expiryDate": "2026-10-04"
  },
  {
    "id": "INV-P-031-W-02-RES",
    "productId": "P-031",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-2",
    "quantity": 29,
    "status": "Reserved"
  },
  {
    "id": "INV-P-031-W-03",
    "productId": "P-031",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-6",
    "quantity": 340,
    "status": "Available",
    "batchNumber": "B-2026-479",
    "expiryDate": "2026-10-11"
  },
  {
    "id": "INV-P-031-W-03-RES",
    "productId": "P-031",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-6",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-032-W-02",
    "productId": "P-032",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-19",
    "quantity": 32,
    "status": "Available",
    "batchNumber": "B-2026-187",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-032-W-02-RES",
    "productId": "P-032",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-19",
    "quantity": 11,
    "status": "Reserved"
  },
  {
    "id": "INV-P-032-W-03",
    "productId": "P-032",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-17",
    "quantity": 64,
    "status": "Available",
    "batchNumber": "B-2026-164",
    "expiryDate": "2026-08-26"
  },
  {
    "id": "INV-P-032-W-03-RES",
    "productId": "P-032",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-17",
    "quantity": 5,
    "status": "Reserved"
  },
  {
    "id": "INV-P-033-W-01",
    "productId": "P-033",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-10",
    "quantity": 349,
    "status": "Available",
    "batchNumber": "B-2026-30",
    "expiryDate": "2026-09-28"
  },
  {
    "id": "INV-P-033-W-01-RES",
    "productId": "P-033",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-10",
    "quantity": 29,
    "status": "Reserved"
  },
  {
    "id": "INV-P-033-W-02",
    "productId": "P-033",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-20",
    "quantity": 314,
    "status": "Available",
    "batchNumber": "B-2026-637",
    "expiryDate": "2026-10-31"
  },
  {
    "id": "INV-P-033-W-02-RES",
    "productId": "P-033",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-20",
    "quantity": 21,
    "status": "Reserved"
  },
  {
    "id": "INV-P-033-W-03",
    "productId": "P-033",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-11",
    "quantity": 408,
    "status": "Available",
    "batchNumber": "B-2026-5",
    "expiryDate": "2026-09-16"
  },
  {
    "id": "INV-P-034-W-01",
    "productId": "P-034",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 94,
    "status": "Available",
    "batchNumber": "B-2026-775",
    "expiryDate": "2026-11-02"
  },
  {
    "id": "INV-P-034-W-01-RES",
    "productId": "P-034",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-034-W-02",
    "productId": "P-034",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 80,
    "status": "Available",
    "batchNumber": "B-2026-750",
    "expiryDate": "2026-09-07"
  },
  {
    "id": "INV-P-034-W-02-RES",
    "productId": "P-034",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-6",
    "quantity": 15,
    "status": "Reserved"
  },
  {
    "id": "INV-P-034-W-03",
    "productId": "P-034",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 55,
    "status": "Available",
    "batchNumber": "B-2026-132",
    "expiryDate": "2026-10-12"
  },
  {
    "id": "INV-P-034-W-03-RES",
    "productId": "P-034",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 6,
    "status": "Reserved"
  },
  {
    "id": "INV-P-035-W-03",
    "productId": "P-035",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-1",
    "quantity": 378,
    "status": "Available",
    "batchNumber": "B-2026-686",
    "expiryDate": "2026-11-22"
  },
  {
    "id": "INV-P-035-W-03-RES",
    "productId": "P-035",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-1",
    "quantity": 19,
    "status": "Reserved"
  },
  {
    "id": "INV-P-036-W-02",
    "productId": "P-036",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 322,
    "status": "Available",
    "batchNumber": "B-2026-474",
    "expiryDate": "2026-10-07"
  },
  {
    "id": "INV-P-036-W-02-RES",
    "productId": "P-036",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-17",
    "quantity": 29,
    "status": "Reserved"
  },
  {
    "id": "INV-P-036-W-03",
    "productId": "P-036",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-19",
    "quantity": 155,
    "status": "Available",
    "batchNumber": "B-2026-431",
    "expiryDate": "2026-08-23"
  },
  {
    "id": "INV-P-036-W-03-RES",
    "productId": "P-036",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-19",
    "quantity": 25,
    "status": "Reserved"
  },
  {
    "id": "INV-P-037-W-01",
    "productId": "P-037",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 187,
    "status": "Available",
    "batchNumber": "B-2026-588",
    "expiryDate": "2026-12-10"
  },
  {
    "id": "INV-P-037-W-01-RES",
    "productId": "P-037",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-19",
    "quantity": 17,
    "status": "Reserved"
  },
  {
    "id": "INV-P-037-W-03",
    "productId": "P-037",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 69,
    "status": "Available",
    "batchNumber": "B-2026-890",
    "expiryDate": "2026-11-17"
  },
  {
    "id": "INV-P-037-W-03-RES",
    "productId": "P-037",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-12",
    "quantity": 28,
    "status": "Reserved"
  },
  {
    "id": "INV-P-038-W-02",
    "productId": "P-038",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-20",
    "quantity": 393,
    "status": "Available",
    "batchNumber": "B-2026-476",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-038-W-02-RES",
    "productId": "P-038",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-20",
    "quantity": 12,
    "status": "Reserved"
  },
  {
    "id": "INV-P-039-W-01",
    "productId": "P-039",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 72,
    "status": "Available",
    "batchNumber": "B-2026-384",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-039-W-01-RES",
    "productId": "P-039",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-039-W-02",
    "productId": "P-039",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-7",
    "quantity": 160,
    "status": "Available",
    "batchNumber": "B-2026-55",
    "expiryDate": "2026-11-22"
  },
  {
    "id": "INV-P-039-W-02-RES",
    "productId": "P-039",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-7",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-039-W-03",
    "productId": "P-039",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 377,
    "status": "Available",
    "batchNumber": "B-2026-244",
    "expiryDate": "2026-11-21"
  },
  {
    "id": "INV-P-039-W-03-RES",
    "productId": "P-039",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-15",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-040-W-01",
    "productId": "P-040",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-2",
    "quantity": 392,
    "status": "Available",
    "batchNumber": "B-2026-895",
    "expiryDate": "2026-12-06"
  },
  {
    "id": "INV-P-040-W-02",
    "productId": "P-040",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-18",
    "quantity": 231,
    "status": "Available",
    "batchNumber": "B-2026-168",
    "expiryDate": "2026-11-07"
  },
  {
    "id": "INV-P-040-W-02-RES",
    "productId": "P-040",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-18",
    "quantity": 24,
    "status": "Reserved"
  },
  {
    "id": "INV-P-041-W-01",
    "productId": "P-041",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 296,
    "status": "Available",
    "batchNumber": "B-2026-170",
    "expiryDate": "2026-11-03"
  },
  {
    "id": "INV-P-041-W-01-RES",
    "productId": "P-041",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-17",
    "quantity": 11,
    "status": "Reserved"
  },
  {
    "id": "INV-P-041-W-03",
    "productId": "P-041",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 59,
    "status": "Available",
    "batchNumber": "B-2026-502",
    "expiryDate": "2026-11-19"
  },
  {
    "id": "INV-P-041-W-03-RES",
    "productId": "P-041",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 6,
    "status": "Reserved"
  },
  {
    "id": "INV-P-042-W-01",
    "productId": "P-042",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-15",
    "quantity": 123,
    "status": "Available",
    "batchNumber": "B-2026-612",
    "expiryDate": "2026-11-13"
  },
  {
    "id": "INV-P-042-W-01-RES",
    "productId": "P-042",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-15",
    "quantity": 20,
    "status": "Reserved"
  },
  {
    "id": "INV-P-042-W-02",
    "productId": "P-042",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 235,
    "status": "Available",
    "batchNumber": "B-2026-308",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-042-W-02-RES",
    "productId": "P-042",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-9",
    "quantity": 23,
    "status": "Reserved"
  },
  {
    "id": "INV-P-042-W-03",
    "productId": "P-042",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-2",
    "quantity": 301,
    "status": "Available",
    "batchNumber": "B-2026-334",
    "expiryDate": "2026-09-15"
  },
  {
    "id": "INV-P-042-W-03-RES",
    "productId": "P-042",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-2",
    "quantity": 18,
    "status": "Reserved"
  },
  {
    "id": "INV-P-043-W-01",
    "productId": "P-043",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-3",
    "quantity": 307,
    "status": "Available",
    "batchNumber": "B-2026-428",
    "expiryDate": "2026-09-03"
  },
  {
    "id": "INV-P-043-W-01-RES",
    "productId": "P-043",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-3",
    "quantity": 17,
    "status": "Reserved"
  },
  {
    "id": "INV-P-043-W-02",
    "productId": "P-043",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 153,
    "status": "Available",
    "batchNumber": "B-2026-144",
    "expiryDate": "2026-10-11"
  },
  {
    "id": "INV-P-043-W-02-RES",
    "productId": "P-043",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-1",
    "quantity": 21,
    "status": "Reserved"
  },
  {
    "id": "INV-P-043-W-03",
    "productId": "P-043",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-6",
    "quantity": 173,
    "status": "Available",
    "batchNumber": "B-2026-737",
    "expiryDate": "2026-11-12"
  },
  {
    "id": "INV-P-044-W-01",
    "productId": "P-044",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-14",
    "quantity": 276,
    "status": "Available",
    "batchNumber": "B-2026-958",
    "expiryDate": "2026-12-09"
  },
  {
    "id": "INV-P-044-W-01-RES",
    "productId": "P-044",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-14",
    "quantity": 14,
    "status": "Reserved"
  },
  {
    "id": "INV-P-044-W-02",
    "productId": "P-044",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-19",
    "quantity": 35,
    "status": "Available",
    "batchNumber": "B-2026-847",
    "expiryDate": "2026-11-04"
  },
  {
    "id": "INV-P-044-W-02-RES",
    "productId": "P-044",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-19",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-045-W-01",
    "productId": "P-045",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 130,
    "status": "Available",
    "batchNumber": "B-2026-737",
    "expiryDate": "2026-10-08"
  },
  {
    "id": "INV-P-045-W-01-RES",
    "productId": "P-045",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-6",
    "quantity": 20,
    "status": "Reserved"
  },
  {
    "id": "INV-P-045-W-03",
    "productId": "P-045",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-10",
    "quantity": 209,
    "status": "Available",
    "batchNumber": "B-2026-202",
    "expiryDate": "2026-11-30"
  },
  {
    "id": "INV-P-045-W-03-RES",
    "productId": "P-045",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-10",
    "quantity": 22,
    "status": "Reserved"
  },
  {
    "id": "INV-P-046-W-01",
    "productId": "P-046",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-14",
    "quantity": 378,
    "status": "Available",
    "batchNumber": "B-2026-351",
    "expiryDate": "2026-11-02"
  },
  {
    "id": "INV-P-046-W-01-RES",
    "productId": "P-046",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-14",
    "quantity": 29,
    "status": "Reserved"
  },
  {
    "id": "INV-P-046-W-02",
    "productId": "P-046",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-16",
    "quantity": 335,
    "status": "Available",
    "batchNumber": "B-2026-763",
    "expiryDate": "2026-10-29"
  },
  {
    "id": "INV-P-046-W-02-RES",
    "productId": "P-046",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-16",
    "quantity": 15,
    "status": "Reserved"
  },
  {
    "id": "INV-P-046-W-03",
    "productId": "P-046",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-13",
    "quantity": 157,
    "status": "Available",
    "batchNumber": "B-2026-146",
    "expiryDate": "2026-10-26"
  },
  {
    "id": "INV-P-047-W-01",
    "productId": "P-047",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-9",
    "quantity": 252,
    "status": "Available",
    "batchNumber": "B-2026-857",
    "expiryDate": "2026-12-02"
  },
  {
    "id": "INV-P-047-W-01-RES",
    "productId": "P-047",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-9",
    "quantity": 3,
    "status": "Reserved"
  },
  {
    "id": "INV-P-047-W-02",
    "productId": "P-047",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-8",
    "quantity": 394,
    "status": "Available",
    "batchNumber": "B-2026-142",
    "expiryDate": "2026-11-24"
  },
  {
    "id": "INV-P-047-W-02-RES",
    "productId": "P-047",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-8",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-047-W-03",
    "productId": "P-047",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-7",
    "quantity": 141,
    "status": "Available",
    "batchNumber": "B-2026-908",
    "expiryDate": "2026-12-09"
  },
  {
    "id": "INV-P-047-W-03-RES",
    "productId": "P-047",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-7",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-048-W-01",
    "productId": "P-048",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-20",
    "quantity": 111,
    "status": "Available",
    "batchNumber": "B-2026-150",
    "expiryDate": "2026-11-08"
  },
  {
    "id": "INV-P-048-W-01-RES",
    "productId": "P-048",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-20",
    "quantity": 28,
    "status": "Reserved"
  },
  {
    "id": "INV-P-048-W-02",
    "productId": "P-048",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-11",
    "quantity": 209,
    "status": "Available",
    "batchNumber": "B-2026-312",
    "expiryDate": "2026-10-04"
  },
  {
    "id": "INV-P-048-W-02-RES",
    "productId": "P-048",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-11",
    "quantity": 18,
    "status": "Reserved"
  },
  {
    "id": "INV-P-048-W-03",
    "productId": "P-048",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-11",
    "quantity": 138,
    "status": "Available",
    "batchNumber": "B-2026-448",
    "expiryDate": "2026-12-02"
  },
  {
    "id": "INV-P-048-W-03-RES",
    "productId": "P-048",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-11",
    "quantity": 9,
    "status": "Reserved"
  },
  {
    "id": "INV-P-049-W-01",
    "productId": "P-049",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-11",
    "quantity": 328,
    "status": "Available",
    "batchNumber": "B-2026-348",
    "expiryDate": "2026-11-23"
  },
  {
    "id": "INV-P-049-W-01-RES",
    "productId": "P-049",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-11",
    "quantity": 19,
    "status": "Reserved"
  },
  {
    "id": "INV-P-049-W-02",
    "productId": "P-049",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-5",
    "quantity": 156,
    "status": "Available",
    "batchNumber": "B-2026-598",
    "expiryDate": "2026-10-04"
  },
  {
    "id": "INV-P-049-W-02-RES",
    "productId": "P-049",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-5",
    "quantity": 7,
    "status": "Reserved"
  },
  {
    "id": "INV-P-049-W-03",
    "productId": "P-049",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-20",
    "quantity": 354,
    "status": "Available",
    "batchNumber": "B-2026-508",
    "expiryDate": "2026-09-20"
  },
  {
    "id": "INV-P-049-W-03-RES",
    "productId": "P-049",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-20",
    "quantity": 1,
    "status": "Reserved"
  },
  {
    "id": "INV-P-050-W-01",
    "productId": "P-050",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 71,
    "status": "Available",
    "batchNumber": "B-2026-764",
    "expiryDate": "2026-10-09"
  },
  {
    "id": "INV-P-050-W-01-RES",
    "productId": "P-050",
    "warehouseId": "W-01",
    "locationBinId": "LOC-W-01-PIC-8",
    "quantity": 16,
    "status": "Reserved"
  },
  {
    "id": "INV-P-050-W-02",
    "productId": "P-050",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-18",
    "quantity": 287,
    "status": "Available",
    "batchNumber": "B-2026-391",
    "expiryDate": "2026-11-25"
  },
  {
    "id": "INV-P-050-W-02-RES",
    "productId": "P-050",
    "warehouseId": "W-02",
    "locationBinId": "LOC-W-02-PIC-18",
    "quantity": 26,
    "status": "Reserved"
  },
  {
    "id": "INV-P-050-W-03",
    "productId": "P-050",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 220,
    "status": "Available",
    "batchNumber": "B-2026-326",
    "expiryDate": "2026-12-12"
  },
  {
    "id": "INV-P-050-W-03-RES",
    "productId": "P-050",
    "warehouseId": "W-03",
    "locationBinId": "LOC-W-03-PIC-9",
    "quantity": 8,
    "status": "Reserved"
  }
];

