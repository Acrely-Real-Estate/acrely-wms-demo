import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.js';
import { warehouses, inventory, organizations, users, roles, products, inventoryTransactions } from './src/db/schema.js';
const eq = (a: any, b: any) => {};
const desc = (a: any) => {};
import { InventoryService } from './server/services/InventoryService.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API ROUTES ---

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Acrely WMS API is running' });
  });

  // Warehouses
  app.get('/api/warehouses', async (req, res) => {
    try {
      const allWarehouses = await db.select().from(warehouses);
      res.json(allWarehouses);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch warehouses' });
    }
  });

  // Products
  app.get('/api/products', async (req, res) => {
    try {
      const allProducts = await db.select().from(products);
      res.json(allProducts);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  // Inventory
  app.get('/api/inventory', async (req, res) => {
    try {
      const allInventory = await db.select().from(inventory);
      res.json(allInventory);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch inventory' });
    }
  });

  app.get('/api/inventory/transactions', async (req, res) => {
    try {
      const txns = await db.select().from(inventoryTransactions).orderBy(desc(inventoryTransactions.createdAt)).limit(50);
      res.json(txns);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch transactions' });
    }
  });

  // Users
  app.get('/api/users', async (req, res) => {
    try {
      const allUsers = await db.select().from(users);
      res.json(allUsers);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  });

  // Receiving -> Putaway (Simulated transaction)
  app.post('/api/receiving', async (req, res) => {
    try {
      const { organizationId, warehouseId, locationId, productId, quantity, referenceDocument, userId } = req.body;
      
      if (!organizationId || !warehouseId || !locationId || !productId || !quantity) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const result = await InventoryService.adjustInventory({
        organizationId,
        warehouseId,
        locationId,
        productId,
        quantityChange: quantity,
        type: 'receipt',
        userId,
        referenceDocument,
        reason: 'Received from supplier'
      });

      res.json({ success: true, transaction: result });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Receiving failed' });
    }
  });

  // Dispatch / Picking
  app.post('/api/dispatch', async (req, res) => {
    try {
      const { organizationId, warehouseId, locationId, productId, quantity, referenceDocument, userId } = req.body;
      
      if (!organizationId || !warehouseId || !locationId || !productId || !quantity) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const result = await InventoryService.adjustInventory({
        organizationId,
        warehouseId,
        locationId,
        productId,
        quantityChange: -quantity, // Dispatch reduces inventory
        type: 'dispatch',
        userId,
        referenceDocument,
        reason: 'Dispatched to customer'
      });

      res.json({ success: true, transaction: result });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Dispatch failed' });
    }
  });

  // --- VITE MIDDLEWARE (Development) or STATIC (Production) ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Express 4 wildcard catch-all for SPA
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
