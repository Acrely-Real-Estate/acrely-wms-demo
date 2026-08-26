const fs = require('fs');
const path = require('path');

const mockDataPath = path.join(__dirname, 'src', 'data', 'mockData.ts');
let content = fs.readFileSync(mockDataPath, 'utf8');

const demoProduct = `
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
  },`;

const demoSupplier = `
  {
    "id": "SUP-MERIDIAN",
    "name": "Meridian Supply Co.",
    "contactPerson": "Sarah Jenkins",
    "email": "sarah@meridiansupply.demo",
    "phone": "555-010-0921",
    "address": "100 Meridian Way, Enterprise City",
    "status": "Active",
    "rating": 4.9
  },`;

const demoCustomer = `
  {
    "id": "CUS-MERIDIAN",
    "name": "Meridian Retail",
    "email": "orders@meridianretail.demo",
    "phone": "555-019-1122",
    "address": "200 Retail Blvd, Commerce Town",
    "status": "Active",
    "totalOrders": 142
  },`;

const demoPO = `
  {
    "id": "PO-10482",
    "supplierId": "SUP-MERIDIAN",
    "expectedDate": new Date().toISOString(),
    "status": "Pending",
    "totalAmount": 28800.00,
    "items": [
      {
        "productId": "AC-2048",
        "quantity": 240,
        "unitPrice": 120.00,
        "total": 28800.00
      }
    ]
  },`;

const demoSO = `
  {
    "id": "SO-20491",
    "customerId": "CUS-MERIDIAN",
    "orderDate": new Date().toISOString(),
    "status": "Processing",
    "totalAmount": 2880.00,
    "items": [
      {
        "productId": "AC-2048",
        "quantity": 12,
        "unitPrice": 240.00,
        "total": 2880.00
      }
    ]
  },`;

const demoLocation = `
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
  },`;

const demoInventory = `
  {
    "id": "INV-AC-2048-1",
    "productId": "AC-2048",
    "locationId": "A01-B03-S02",
    "quantity": 240,
    "batchNumber": "B-2048-1",
    "status": "Available"
  },`;

content = content.replace('export const mockProducts: Product[] = [', 'export const mockProducts: Product[] = [' + demoProduct);
content = content.replace('export const mockSuppliers: Supplier[] = [', 'export const mockSuppliers: Supplier[] = [' + demoSupplier);
content = content.replace('export const mockCustomers: Customer[] = [', 'export const mockCustomers: Customer[] = [' + demoCustomer);
content = content.replace('export const mockPurchaseOrders: PurchaseOrder[] = [', 'export const mockPurchaseOrders: PurchaseOrder[] = [' + demoPO);
content = content.replace('export const mockSalesOrders: SalesOrder[] = [', 'export const mockSalesOrders: SalesOrder[] = [' + demoSO);
content = content.replace('export const mockLocations: LocationBin[] = [', 'export const mockLocations: LocationBin[] = [' + demoLocation);
content = content.replace('export const mockInventoryItems: InventoryItem[] = [', 'export const mockInventoryItems: InventoryItem[] = [' + demoInventory);

fs.writeFileSync(mockDataPath, content);
console.log('Demo data injected successfully.');
