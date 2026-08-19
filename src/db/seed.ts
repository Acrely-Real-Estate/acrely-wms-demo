import { db } from './index.js';
import {
  organizations,
  users,
  roles,
  warehouses,
  zones,
  locations,
  products,
  inventory,
  inventoryTransactions,
} from './schema.js';

async function seed() {
  console.log('Seeding database...');
  
  // Organization
  const orgId = 'org-1';
  await db.insert(organizations).values({
    id: orgId,
    name: 'Acrely Demo Organization',
    createdAt: new Date(),
  }).onConflictDoNothing();

  // Role
  const roleId = 'role-1';
  await db.insert(roles).values({
    id: roleId,
    organizationId: orgId,
    name: 'Admin',
    permissions: JSON.stringify(['*']),
  }).onConflictDoNothing();

  // User
  const userId = 'user-1';
  await db.insert(users).values({
    id: userId,
    organizationId: orgId,
    email: 'admin@acrely.com',
    firstName: 'Admin',
    lastName: 'User',
    passwordHash: 'fake-hash',
    roleId: roleId,
    createdAt: new Date(),
  }).onConflictDoNothing();

  // Warehouses
  const bham = 'wh-bham';
  const manc = 'wh-manc';
  await db.insert(warehouses).values([
    { id: bham, organizationId: orgId, name: 'Birmingham Distribution Centre', code: 'BHAM-01', address: '123 Bham St' },
    { id: manc, organizationId: orgId, name: 'Manchester Fulfilment Hub', code: 'MANC-01', address: '456 Manc Rd' },
  ]).onConflictDoNothing();

  // Zones
  const zoneBham = 'zone-bham-1';
  await db.insert(zones).values([
    { id: zoneBham, warehouseId: bham, name: 'Main Racking', code: 'MAIN' },
  ]).onConflictDoNothing();

  // Locations
  const locBham1 = 'loc-bham-1';
  await db.insert(locations).values([
    { id: locBham1, zoneId: zoneBham, code: 'A-01-03', type: 'pick' },
  ]).onConflictDoNothing();

  // Products
  const prodApple = 'prod-1';
  const prodBanana = 'prod-2';
  await db.insert(products).values([
    { id: prodApple, organizationId: orgId, sku: 'SKU-APP-01', name: 'Fresh Apples', description: 'Freshly picked apples', price: 1.5, weight: 0.2 },
    { id: prodBanana, organizationId: orgId, sku: 'SKU-BAN-01', name: 'Fresh Bananas', description: 'Freshly picked bananas', price: 1.2, weight: 0.3 },
  ]).onConflictDoNothing();

  console.log('Seeding complete.');
}

seed().catch((err) => {
  console.error('Seeding failed', err);
  process.exit(1);
});
