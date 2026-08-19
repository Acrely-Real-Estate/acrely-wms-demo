import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// Organizations (Multi-tenant boundary)
export const organizations = sqliteTable('organizations', {
  id: text('id').primaryKey(), // UUID
  name: text('name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// Users
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  email: text('email').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  passwordHash: text('password_hash').notNull(),
  roleId: text('role_id').references(() => roles.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// Roles (RBAC)
export const roles = sqliteTable('roles', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  name: text('name').notNull(),
  permissions: text('permissions', { mode: 'json' }).notNull(), // JSON array of permission strings
});

// Warehouses
export const warehouses = sqliteTable('warehouses', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  name: text('name').notNull(),
  code: text('code').notNull(),
  address: text('address'),
});

// Zones
export const zones = sqliteTable('zones', {
  id: text('id').primaryKey(),
  warehouseId: text('warehouse_id').notNull().references(() => warehouses.id),
  name: text('name').notNull(),
  code: text('code').notNull(),
});

// Locations
export const locations = sqliteTable('locations', {
  id: text('id').primaryKey(),
  zoneId: text('zone_id').notNull().references(() => zones.id),
  code: text('code').notNull(),
  type: text('type').notNull(), // pick, bulk, staging, etc
});

// Products / SKUs
export const products = sqliteTable('products', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  sku: text('sku').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  price: real('price'),
  weight: real('weight'),
});

// Inventory Ledger (Transactions)
export const inventoryTransactions = sqliteTable('inventory_transactions', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  warehouseId: text('warehouse_id').notNull().references(() => warehouses.id),
  locationId: text('location_id').notNull().references(() => locations.id),
  productId: text('product_id').notNull().references(() => products.id),
  userId: text('user_id').references(() => users.id),
  type: text('type').notNull(), // receipt, putaway, pick, dispatch, adjustment
  quantity: integer('quantity').notNull(), // positive or negative
  beforeQuantity: integer('before_quantity').notNull(),
  afterQuantity: integer('after_quantity').notNull(),
  referenceDocument: text('reference_document'),
  reason: text('reason'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// Current Inventory (Materialized view / computed state representing current stock)
export const inventory = sqliteTable('inventory', {
  id: text('id').primaryKey(),
  organizationId: text('organization_id').notNull().references(() => organizations.id),
  warehouseId: text('warehouse_id').notNull().references(() => warehouses.id),
  locationId: text('location_id').notNull().references(() => locations.id),
  productId: text('product_id').notNull().references(() => products.id),
  quantity: integer('quantity').notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});
