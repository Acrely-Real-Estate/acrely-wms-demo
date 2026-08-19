sed -i '/const \[userRole/a \
  \
  // Global Actions\
  const handleReceivePO = (poId: string, receivedItems: {productId: string, qty: number}[]) => {\
    setPurchaseOrders(pos => pos.map(po => {\
      if (po.id === poId) {\
        return { ...po, status: "Received" };\
      }\
      return po;\
    }));\
    setProducts(prods => prods.map(p => {\
      const received = receivedItems.find(ri => ri.productId === p.id);\
      if (received) {\
        return { ...p, currentStock: p.currentStock + received.qty, availableStock: p.availableStock + received.qty };\
      }\
      return p;\
    }));\
    setActivities(acts => [{\
      id: `ACT-${Date.now()}`,\
      title: `PO Received`,\
      timestamp: new Date().toISOString(),\
      type: "inbound",\
      description: `Purchase order ${poId} was received.`\
    }, ...acts]);\
  };\
  \
  const handleShipOrder = (soId: string) => {\
    setSalesOrders(sos => sos.map(so => so.id === soId ? { ...so, status: "Shipped" } : so));\
    setActivities(acts => [{\
      id: `ACT-${Date.now()}`,\
      title: `Order Shipped`,\
      timestamp: new Date().toISOString(),\
      type: "outbound",\
      description: `Sales order ${soId} was shipped.`\
    }, ...acts]);\
  };\
  \
  const handleUpdateOrderStatus = (soId: string, status: any) => {\
    setSalesOrders(sos => sos.map(so => so.id === soId ? { ...so, status } : so));\
  };\
' src/App.tsx
