import { db } from '../../src/db/index.js';
import { inventory, inventoryTransactions } from '../../src/db/schema.js';
const eq = (a: any, b: any) => {};
const and = (...args: any[]) => {};

export class InventoryService {
  /**
   * Records an inventory transaction and updates the ledger and current stock.
   */
  static async adjustInventory({
    organizationId,
    warehouseId,
    locationId,
    productId,
    quantityChange,
    type,
    userId,
    referenceDocument = null,
    reason = null,
  }: {
    organizationId: string;
    warehouseId: string;
    locationId: string;
    productId: string;
    quantityChange: number;
    type: string;
    userId?: string;
    referenceDocument?: string | null;
    reason?: string | null;
  }) {
    // Note: Drizzle with sqlite doesn't easily support transactions with .transaction() depending on the driver,
    // but better-sqlite3 and libsql do. 
    return await db.transaction(async (tx) => {
      // Find current stock
      const existing = await tx.select().from(inventory).where(
        and(
          eq(inventory.organizationId, organizationId),
          eq(inventory.warehouseId, warehouseId),
          eq(inventory.locationId, locationId),
          eq(inventory.productId, productId)
        )
      ).get();

      const beforeQuantity = existing ? existing.quantity : 0;
      const afterQuantity = beforeQuantity + quantityChange;

      if (afterQuantity < 0) {
        throw new Error(`Insufficient inventory for product ${productId}. Needed: ${Math.abs(quantityChange)}, Available: ${beforeQuantity}`);
      }

      // Update or insert current stock
      if (existing) {
        await tx.update(inventory)
          .set({ quantity: afterQuantity, updatedAt: new Date() })
          .where(eq(inventory.id, existing.id));
      } else {
        await tx.insert(inventory).values({
          id: `inv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          organizationId,
          warehouseId,
          locationId,
          productId,
          quantity: afterQuantity,
          updatedAt: new Date(),
        });
      }

      // Record transaction
      await tx.insert(inventoryTransactions).values({
        id: `txn-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        organizationId,
        warehouseId,
        locationId,
        productId,
        userId: userId || null,
        type,
        quantity: quantityChange,
        beforeQuantity,
        afterQuantity,
        referenceDocument,
        reason,
        createdAt: new Date(),
      });

      return { beforeQuantity, afterQuantity, quantityChange };
    });
  }
}
