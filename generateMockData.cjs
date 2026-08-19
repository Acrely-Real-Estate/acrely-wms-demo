const fs = require('fs');

const warehouses = [
  { id: 'W-01', code: 'NY-MAIN', name: 'New York Main Distribution Center', status: 'Active', totalCapacitySqFt: 150000, usedCapacitySqFt: 120000, address: '100 Logistics Way, New York, NY 10001', managerName: 'John Smith' },
  { id: 'W-02', code: 'CA-WEST', name: 'California West Hub', status: 'Active', totalCapacitySqFt: 200000, usedCapacitySqFt: 180000, address: '200 Supply Chain Blvd, Los Angeles, CA 90001', managerName: 'Jane Doe' },
  { id: 'W-03', code: 'TX-SOUTH', name: 'Texas Distribution Center', status: 'Active', totalCapacitySqFt: 100000, usedCapacitySqFt: 45000, address: '500 Southern Hwy, Austin, TX 78701', managerName: 'Michael Brown' }
];

const categoryData = {
  'Electronics': [
    { n: 'Wireless Barcode Scanner', u: 'Piece', w: 0.5 },
    { n: 'Industrial Tablet', u: 'Piece', w: 1.2 },
    { n: 'Network Switch 24-port', u: 'Piece', w: 3.5 },
    { n: 'Cat6 Ethernet Cable', u: 'Roll', w: 5.0 },
    { n: 'Thermal Label Printer', u: 'Piece', w: 2.5 }
  ],
  'Office Supplies': [
    { n: 'Printer Paper A4', u: 'Box', w: 12.0 },
    { n: 'Ballpoint Pens Blue', u: 'Box', w: 0.5 },
    { n: 'Sticky Notes 3x3', u: 'Box', w: 0.8 },
    { n: 'Dry Erase Markers', u: 'Set', w: 0.3 },
    { n: 'Stapler Heavy Duty', u: 'Piece', w: 0.9 }
  ],
  'Safety Equipment': [
    { n: 'High Visibility Vest', u: 'Piece', w: 0.3 },
    { n: 'Steel Toe Boots (Size 10)', u: 'Pair', w: 1.8 },
    { n: 'Safety Goggles', u: 'Piece', w: 0.1 },
    { n: 'Work Gloves Leather', u: 'Pair', w: 0.2 },
    { n: 'Hard Hat Yellow', u: 'Piece', w: 0.4 }
  ],
  'Packaging': [
    { n: 'Corrugated Box 12x12x12', u: 'Pallet', w: 50.0 },
    { n: 'Bubble Wrap Roll 24"', u: 'Roll', w: 8.0 },
    { n: 'Packing Tape Clear', u: 'Box', w: 4.5 },
    { n: 'Stretch Film Pallet Wrap', u: 'Roll', w: 15.0 },
    { n: 'Poly Mailers 10x13', u: 'Box', w: 6.0 }
  ],
  'Tools': [
    { n: 'Pallet Jack Manual', u: 'Piece', w: 75.0 },
    { n: 'Utility Knife', u: 'Piece', w: 0.2 },
    { n: 'Tape Measure 25ft', u: 'Piece', w: 0.4 },
    { n: 'Cordless Drill 20V', u: 'Piece', w: 3.5 },
    { n: 'Socket Set 100pc', u: 'Set', w: 8.5 }
  ]
};

const brands = ['AcrelyTech', 'GlobalSafe', 'PackMaster', 'OfficePro', 'IndustrialEdge', 'LogisticsGear'];

const products = [];
let pIdx = 1;
for (const [cat, items] of Object.entries(categoryData)) {
  for (let i = 0; i < 10; i++) {
    const item = items[i % items.length];
    const cp = parseFloat((Math.random() * 80 + 2).toFixed(2));
    const sp = parseFloat((cp * (1.3 + Math.random())).toFixed(2));
    const reorder = Math.floor(Math.random() * 40) + 10;
    const nameSuffix = i >= 5 ? ` (Variant ${i-4})` : '';
    products.push({
      id: `P-${String(pIdx).padStart(3, '0')}`,
      sku: `SKU-${cat.substring(0,3).toUpperCase()}-${String(pIdx).padStart(3, '0')}`,
      barcode: `890123456${String(pIdx).padStart(3, '0')}`,
      name: `${item.n}${nameSuffix}`,
      category: cat,
      brand: brands[pIdx % brands.length],
      unit: item.u,
      weightKg: item.w,
      costPrice: cp,
      sellingPrice: sp,
      reorderLevel: reorder,
      currentStock: 0,
      reservedStock: 0,
      availableStock: 0,
      status: 'Active'
    });
    pIdx++;
  }
}

const supplierNames = ['TechFlow Solutions', 'Global Packaging Inc', 'SafeGuard Industrial', 'Office Depot Direct', 'QuickShip Supplies', 'Apex Manufacturing', 'Vertex Distribution', 'Horizon Logistics', 'Pioneer Materials', 'Stellar Supply Co', 'Summit Brands', 'Northeast Tools', 'WestCoast Imports', 'Southern Wholesale', 'Central Distributors'];
const suppliers = supplierNames.map((name, i) => ({
  id: `SUP-${String(i+1).padStart(3, '0')}`,
  name: name,
  code: `SUP${i+1}`,
  contactPerson: `Account Rep ${i+1}`,
  email: `orders@${name.replace(/\s+/g, '').toLowerCase()}.com`,
  phone: `555-1${String(i).padStart(2, '0')}-0000`,
  address: `${100 * (i+1)} Industrial Pkwy, Logistics City, LC 1000${i}`,
  status: 'Active'
}));

const customerNames = ['Acme Corp', 'Beta Retail', 'Gamma Electronics', 'Delta Hardware', 'Epsilon Stores', 'Zeta Tech', 'Eta Logistics', 'Theta Supply', 'Iota Manufacturing', 'Kappa Industries', 'Lambda Group', 'Mu Solutions', 'Nu Enterprises', 'Xi Services', 'Omicron Partners', 'Pi Distribution', 'Rho Trading', 'Sigma Goods', 'Tau Wholesale', 'Upsilon Brands'];
const customers = customerNames.map((name, i) => ({
  id: `CUST-${String(i+1).padStart(3, '0')}`,
  name: name,
  code: `CUS${i+1}`,
  contactPerson: `Buyer ${i+1}`,
  email: `purchasing@${name.replace(/\s+/g, '').toLowerCase()}.com`,
  phone: `555-2${String(i).padStart(2, '0')}-0000`,
  address: `${200 * (i+1)} Commerce Blvd, Market City, MC 2000${i}`,
  status: 'Active'
}));

const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const roles = ['Admin', 'Warehouse Manager', 'Supervisor', 'Worker', 'Worker', 'Worker', 'Worker', 'Worker'];

const staff = [];
for (let i = 0; i < 20; i++) {
  staff.push({
    id: `EMP-${String(i+1).padStart(3, '0')}`,
    firstName: firstNames[i],
    lastName: lastNames[i],
    email: `${firstNames[i].toLowerCase()}.${lastNames[i].toLowerCase()}@acrely.com`,
    role: roles[i % roles.length],
    permissions: {},
    status: 'Active',
    assignedWarehouseIds: [warehouses[i % warehouses.length].id],
  });
}

const locations = [];
warehouses.forEach(wh => {
  const types = ['Pick', 'Bulk', 'Receiving', 'Staging', 'Returns'];
  types.forEach(t => {
    for (let i = 1; i <= 20; i++) {
      locations.push({
        id: `LOC-${wh.id}-${t.substring(0,3).toUpperCase()}-${i}`,
        warehouseId: wh.id,
        zoneId: `Z-${t.toUpperCase()}`,
        code: `${t.substring(0,1).toUpperCase()}-0${Math.floor((i-1)/5)+1}-0${(i-1)%5+1}`,
        type: t,
        status: 'Empty'
      });
    }
  });
});

const inventoryItems = [];
products.forEach(p => {
  warehouses.forEach(wh => {
    if (Math.random() > 0.2) {
      const qty = Math.floor(Math.random() * 400) + p.reorderLevel;
      const res = Math.floor(Math.random() * Math.min(qty, 30));
      p.currentStock += qty;
      p.reservedStock += res;
      p.availableStock += (qty - res);

      const locs = locations.filter(l => l.warehouseId === wh.id && l.type === 'Pick');
      const loc = locs[Math.floor(Math.random() * locs.length)];
      loc.status = 'Partial';

      inventoryItems.push({
        id: `INV-${p.id}-${wh.id}`,
        productId: p.id,
        warehouseId: wh.id,
        locationBinId: loc.id,
        quantity: qty - res,
        status: 'Available',
        batchNumber: `B-${new Date().getFullYear()}-${Math.floor(Math.random()*1000)}`,
        expiryDate: new Date(Date.now() + Math.random() * 10000000000).toISOString().split('T')[0]
      });
      
      if (res > 0) {
        inventoryItems.push({
          id: `INV-${p.id}-${wh.id}-RES`,
          productId: p.id,
          warehouseId: wh.id,
          locationBinId: loc.id,
          quantity: res,
          status: 'Reserved'
        });
      }
    } else {
      // Overstock or Low Stock scenario
      if (Math.random() > 0.5) {
         // low stock
         p.currentStock += 5;
         p.availableStock += 5;
      }
    }
  });
});

const purchaseOrders = [];
for (let i = 1; i <= 25; i++) {
  const sup = suppliers[i % suppliers.length];
  const wh = warehouses[i % warehouses.length];
  const items = [];
  let total = 0;
  for (let j = 0; j < 3; j++) {
    const p = products[(i * 3 + j) % products.length];
    const qty = Math.floor(Math.random() * 200) + 50;
    items.push({
      id: `PO-ITEM-${i}-${j}`,
      productId: p.id,
      quantityOrdered: qty,
      quantityFulfilled: Math.floor(Math.random() * qty),
      unitPrice: p.costPrice
    });
    total += qty * p.costPrice;
  }
  const statuses = ['Draft', 'Sent', 'Receiving', 'Received', 'Cancelled'];
  let status = statuses[i % statuses.length];
  // Force some to Receiving for dashboard
  if (i % 4 === 0) status = 'Receiving';
  purchaseOrders.push({
    id: `PO-2026-${String(i).padStart(4, '0')}`,
    poNumber: `PO-2026-${String(i).padStart(4, '0')}`,
    supplierId: sup.id,
    supplierName: sup.name,
    warehouseId: wh.id,
    orderDate: new Date(Date.now() - Math.random() * 1000000000).toISOString().split('T')[0],
    expectedDeliveryDate: new Date(Date.now() + (Math.random() * 5 - 2) * 86400000).toISOString().split('T')[0],
    status: status,
    items: items,
    totalAmount: total
  });
}

const salesOrders = [];
for (let i = 1; i <= 50; i++) {
  const cus = customers[i % customers.length];
  const wh = warehouses[i % warehouses.length];
  const items = [];
  let total = 0;
  for (let j = 0; j < 4; j++) {
    const p = products[(i * 2 + j) % products.length];
    const qty = Math.floor(Math.random() * 15) + 1;
    items.push({
      id: `SO-ITEM-${i}-${j}`,
      productId: p.id,
      quantityOrdered: qty,
      quantityFulfilled: 0,
      unitPrice: p.sellingPrice
    });
    total += qty * p.sellingPrice;
  }
  const statuses = ['Draft', 'Pending Allocation', 'Picking', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
  let status = statuses[i % statuses.length];
  // Force some to Picking or Packed for dashboard
  if (i % 5 === 0) status = 'Picking';
  if (i % 6 === 0) status = 'Packed';
  if (i % 7 === 0) status = 'Pending Allocation';
  
  salesOrders.push({
    id: `SO-2026-${String(i).padStart(4, '0')}`,
    soNumber: `SO-2026-${String(i).padStart(4, '0')}`,
    customerId: cus.id,
    customerName: cus.name,
    warehouseId: wh.id,
    orderDate: new Date(Date.now() - Math.random() * 500000000).toISOString().split('T')[0],
    requiredDeliveryDate: new Date(Date.now() + (Math.random() * 5) * 86400000).toISOString().split('T')[0],
    status: status,
    items: items,
    totalAmount: total
  });
}

const activities = [
  { id: 'ACT-1', title: 'System Initialization', timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'system', description: 'System initialized with demo data' },
  { id: 'ACT-2', title: 'Order Shipped', timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'outbound', description: 'SO-2026-0032 shipped via UPS' },
  { id: 'ACT-3', title: 'Stock Received', timestamp: new Date(Date.now() - 7200000).toISOString(), type: 'inbound', description: 'PO-2026-0010 received at NY-MAIN' }
];

const fileContent = `
import { 
  Warehouse, Product, Supplier, Customer, PurchaseOrder, SalesOrder, ActivityLog, StaffMember, LocationBin, InventoryItem
} from '../types';

export const mockWarehouses: Warehouse[] = ${JSON.stringify(warehouses, null, 2)};
export const mockProducts: Product[] = ${JSON.stringify(products, null, 2)};
export const mockSuppliers: Supplier[] = ${JSON.stringify(suppliers, null, 2)};
export const mockCustomers: Customer[] = ${JSON.stringify(customers, null, 2)};
export const mockPurchaseOrders: PurchaseOrder[] = ${JSON.stringify(purchaseOrders, null, 2)};
export const mockSalesOrders: SalesOrder[] = ${JSON.stringify(salesOrders, null, 2)};
export const mockActivityLogs: ActivityLog[] = ${JSON.stringify(activities, null, 2)};
export const mockStaff: StaffMember[] = ${JSON.stringify(staff, null, 2)};
export const mockLocations: LocationBin[] = ${JSON.stringify(locations, null, 2)};
export const mockInventoryItems: InventoryItem[] = ${JSON.stringify(inventoryItems, null, 2)};
`;

fs.writeFileSync('src/data/mockData.ts', fileContent);
console.log('Mock data generated successfully!');
