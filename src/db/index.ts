// Mock db for DEMO mode to avoid loading native LibSQL modules
// The frontend uses local mock state anyway.

export const db: any = {
  select: () => ({
    from: (table: any) => {
      const mockResult: any[] = [];
      const chain = Object.assign(Promise.resolve(mockResult), {
        orderBy: () => chain,
        where: () => Object.assign(Promise.resolve(null), { get: () => Promise.resolve(null) }),
        limit: () => chain
      });
      return chain;
    }
  }),
  insert: () => ({ values: () => Promise.resolve({}) }),
  update: () => ({ set: () => ({ where: () => Promise.resolve({}) }) }),
  transaction: async (cb: any) => cb(db)
};
