import React, { useState, useEffect } from 'react';
import { DEMO_MODE } from './config';
import { DemoBanner } from './components/demo/DemoBanner';
import { DemoDisclaimer } from './components/demo/DemoDisclaimer';
import { ScrollCTA } from './components/demo/ScrollCTA';
import { ZetaAIPanel } from './components/zeta/ZetaAIPanel';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { OperationsView } from './components/views/OperationsView';
import { SettingsView } from './components/views/SettingsView';
import { BarcodeCenterView } from './components/views/BarcodeCenterView';
import { SuppliersView } from "./components/views/SuppliersView";
import { CustomersView } from "./components/views/CustomersView";
import { EmployeesView } from "./components/views/EmployeesView";
import { WelcomeModal } from './components/demo/WelcomeModal';
import { DemoProgressIndicator } from './components/demo/DemoProgressIndicator';
import { OrderFulfilledModal } from './components/demo/OrderFulfilledModal';
import { useDemo } from './context/DemoContext';

import { ProductsView } from './components/views/ProductsView';
import { ReceivingView } from './components/views/ReceivingView';
import { PutawayView } from './components/views/PutawayView';
import { CycleCountView } from './components/views/CycleCountView';
import { TransfersView } from './components/views/TransfersView';
import { ReturnsView } from './components/views/ReturnsView';
import { ReportsView } from './components/views/ReportsView';
import { OrdersView } from './components/views/OrdersView';
import { PickingView } from './components/views/PickingView';
import { PackingView } from './components/views/PackingView';
import { ShippingView } from './components/views/ShippingView';
import { InventoryView } from './components/views/InventoryView';
import { LocationsView } from './components/views/LocationsView';
import { UserProfileView } from './components/views/UserProfileView';
import { LoginView } from './components/views/LoginView';
import { useExperience } from './context/ExperienceContext';
import {
  WmsModule,
  Warehouse,
  Product,
  Supplier,
  Customer,
  PurchaseOrder,
  SalesOrder,
  ActivityLog,
  SystemSettings,
  StaffMember,
  StaffRole
} from './types';
import {
  mockWarehouses,
  mockProducts,
  mockSuppliers,
  mockCustomers,
  mockPurchaseOrders,
  mockSalesOrders,
  mockActivityLogs,
  mockStaff,
  mockLocations,
  mockInventoryItems
} from './data/mockData';
import { initialNotifications } from './data/mockNotifications';
import { AppNotification } from './types/notifications';
import { CheckCircle2, AlertCircle, X, Settings2 } from 'lucide-react';

const DEFAULT_SETTINGS: SystemSettings = {
  companyName: 'Acrely Global Supply',
  currencySymbol: '$',
  measurementUnit: 'Metric',
  emailNotifications: true,
  smsAlerts: false,
  lowStockAlerts: true,
  appearanceMode: 'light',
  enableUiSounds: true,
  enableHaptics: true,
  enableAnimations: true
};

export default function App() {
  const { settings: experienceSettings, playSound, triggerHaptic } = useExperience();

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState<WmsModule | 'login'>('login');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // WMS Data State
  const [warehouses, setWarehouses] = useState<Warehouse[]>(mockWarehouses);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(mockPurchaseOrders);
  const [salesOrders, setSalesOrders] = useState<SalesOrder[]>(mockSalesOrders);
  const [locations, setLocations] = useState(mockLocations);
  const [inventoryItems, setInventoryItems] = useState(mockInventoryItems);
  
  // System State
  const [activities, setActivities] = useState<ActivityLog[]>(mockActivityLogs);
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(mockStaff);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);
  const [userRole, setStaffRole] = useState<StaffRole>('Admin');
  
  // Global Actions
  const handleReceivePO = (poId: string, receivedItems: {productId: string, qty: number}[]) => {
    setPurchaseOrders(pos => pos.map(po => {
      if (po.id === poId) {
        return { ...po, status: "Received" };
      }
      return po;
    }));
    setProducts(prods => prods.map(p => {
      const received = receivedItems.find(ri => ri.productId === p.id);
      if (received) {
        return { ...p, currentStock: p.currentStock + received.qty, availableStock: p.availableStock + received.qty };
      }
      return p;
    }));
    
    // Update inventory items for demo realism
    setInventoryItems(items => {
      const newItems = [...items];
      receivedItems.forEach(ri => {
        const existing = newItems.find(i => i.productId === ri.productId);
        if (existing) {
          existing.quantity += ri.qty;
        } else {
          newItems.push({
            id: `INV-${Date.now()}`,
            productId: ri.productId,
            warehouseId: 'W-001',
            locationBinId: 'A01-B03-S02',
            quantity: ri.qty,
            status: 'Available',
            lastUpdated: new Date().toISOString()
          } as any);
        }
      });
      return newItems;
    });

    setActivities(acts => [{
      id: `ACT-${Date.now()}`,
      title: `PO Received`,
      timestamp: new Date().toISOString(),
      type: "inbound",
      description: `Purchase order ${poId} was received.`
    }, ...acts]);
  };
  
  const handleShipOrder = (soId: string) => {
    setSalesOrders(sos => sos.map(so => so.id === soId ? { ...so, status: "Shipped" } : so));
    setActivities(acts => [{
      id: `ACT-${Date.now()}`,
      title: `Order Shipped`,
      timestamp: new Date().toISOString(),
      type: "outbound",
      description: `Sales order ${soId} was shipped.`
    }, ...acts]);
  };
  
  const handleUpdateOrderStatus = (soId: string, status: any) => {
    setSalesOrders(sos => sos.map(so => so.id === soId ? { ...so, status } : so));
  };

  
  // Demo Mode State
  const [isZetaOpen, setIsZetaOpen] = useState<boolean>(false);
  const { currentStep, isActive } = useDemo();

  useEffect(() => {
    if (isActive) {
      if (currentStep === 'receiving') setActiveTab('receiving');
      else if (currentStep === 'putaway') setActiveTab('putaway');
      else if (currentStep === 'inventory') setActiveTab('inventory');
      else if (currentStep === 'orders') setActiveTab('orders');
      else if (currentStep === 'picking') setActiveTab('picking');
      else if (currentStep === 'packing') setActiveTab('packing');
      else if (currentStep === 'dispatch') setActiveTab('shipping');
      else if (currentStep === 'complete') setActiveTab('dashboard');
    }
  }, [currentStep, isActive]);
  
  // Backend Data Fetch
  useEffect(() => {
    // If we're fully logged in and not on login screen
    if (!DEMO_MODE && activeTab !== 'login') {
      const fetchBackendData = async () => {
        try {
          // Attempt to load from real backend
          const [whRes, prodRes, usersRes] = await Promise.all([
            fetch('/api/warehouses'),
            fetch('/api/products'), // Ensure this endpoint exists in server.ts if you call it
            fetch('/api/users')
          ]);
          
          if (whRes.ok) {
            const whData = await whRes.json();
            // Transform and set data if needed, or stick with mocks if backend returns empty (seed logic)
            if (whData && whData.length > 0) {
              // Map DB schemas to React frontend schemas
              // setWarehouses(whData.map(w => ...))
            }
          }
        } catch (e) {
          console.warn('Backend API not fully ready, falling back to mock data:', e);
        }
      };
      
      fetchBackendData();
    }
  }, [activeTab]);
  
  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Load Settings from LocalStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('acrelyWmsSettings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error('Failed to parse settings');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('acrelyWmsSettings', JSON.stringify(settings));
  }, [settings]);

  // Apply Theme
  useEffect(() => {
    if (settings.appearanceMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.appearanceMode]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    if (type === 'success') {
      playSound('success');
    } else {
      playSound('error');
    }
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const logActivity = (title: string, description: string, type: ActivityLog['type']) => {
    const newLog: ActivityLog = {
      id: `AL-${Date.now()}`,
      title,
      description,
      type,
      timestamp: new Date().toISOString()
    };
    setActivities((prev) => [newLog, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // --- LOGIN VIEW ---
  if (activeTab === 'login') {
    return (
      <div className="flex flex-col min-h-screen">
        {DEMO_MODE && <DemoBanner />}
        <div className="flex-1 flex">
          <LoginView
            onSignIn={() => {
              setActiveTab('dashboard');
              showToast('Welcome back to Acrely WMS', 'success');
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-900 dark:text-slate-50 transition-colors duration-150">
      {DEMO_MODE && <DemoBanner />}
      <div className="flex flex-1 w-full relative">
        {/* Sidebar */}
      <Sidebar
        activeTab={activeTab as WmsModule}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          playSound('click');
        }}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onOpenZeta={() => setIsZetaOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onMenuClick={() => setIsMobileSidebarOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          onMarkNotificationAsRead={markNotificationAsRead}
          onMarkAllNotificationsAsRead={markAllNotificationsAsRead}
          onLogout={() => {
            playSound('click');
            setActiveTab('login');
          }}
          userName={staffMembers[0]?.firstName || 'User'}
          onNavigate={(tab) => {
            setActiveTab(tab);
            playSound('click');
          }}
        />

        {/* Global Toast */}
        {toast && (
          <div className="fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl shadow-lg shadow-black/5 animate-in slide-in-from-top-2 fade-in duration-200">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500" />
            )}
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {toast.message}
            </span>
            <button
              onClick={() => setToast(null)}
              className="ml-4 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        )}

          {/* Main Content */}
          <main id="main-scroll-container" className="flex-1 p-4 lg:p-8 overflow-auto">
            {activeTab === 'dashboard' && (
              <>
                <DashboardView onNavigate={setActiveTab}
                  warehouses={warehouses}
                  products={products}
                  salesOrders={salesOrders}
                  purchaseOrders={purchaseOrders}
                 onShowToast={showToast} />
                {DEMO_MODE && <DemoDisclaimer />}
              </>
            )}

          {activeTab === 'operations' && (
            <OperationsView onNavigate={setActiveTab}  onShowToast={showToast} />
          )}

          {activeTab === 'receiving' && (
            <ReceivingView purchaseOrders={purchaseOrders} onUpdatePO={(po) => setPurchaseOrders(purchaseOrders.map(p => p.id === po.id ? po : p))} onReceive={(poId, items) => handleReceivePO(poId, items)} onShowToast={showToast} />
          )}

          {activeTab === 'putaway' && (
            <PutawayView  onShowToast={showToast} />
          )}

          {activeTab === 'inventory' && (
            <InventoryView 
              products={products} 
              inventoryItems={inventoryItems}
              locations={locations}
              warehouses={warehouses}
              onShowToast={showToast} 
            />
          )}

          {activeTab === 'locations' && (
            <LocationsView warehouses={warehouses}  onShowToast={showToast} />
          )}

          {activeTab === 'products' && (
            <ProductsView products={products} onAddProduct={(prod) => setProducts([...products, prod])} onShowToast={showToast} />
          )}

          {activeTab === 'orders' && (
            <OrdersView salesOrders={salesOrders} onUpdateOrder={(order) => setSalesOrders(salesOrders.map(o => o.id === order.id ? order : o))} onShowToast={showToast} />
          )}

          {activeTab === 'picking' && (
            <PickingView salesOrders={salesOrders} onUpdateOrder={(order) => setSalesOrders(salesOrders.map(o => o.id === order.id ? order : o))} onShowToast={showToast} />
          )}

          {activeTab === 'packing' && (
            <PackingView salesOrders={salesOrders} onUpdateOrder={(order) => setSalesOrders(salesOrders.map(o => o.id === order.id ? order : o))} onShowToast={showToast} />
          )}

          {activeTab === 'shipping' && (
            <ShippingView salesOrders={salesOrders} onUpdateOrder={(order) => setSalesOrders(salesOrders.map(o => o.id === order.id ? order : o))} onShowToast={showToast} />
          )}

          {activeTab === 'cycleCount' && (
            <CycleCountView 
              warehouses={warehouses}
              staffMembers={staffMembers}
              onShowToast={showToast} 
            />
          )}

          {activeTab === 'transfers' && (
            <TransfersView 
              warehouses={warehouses}
              products={products}
              onShowToast={showToast} 
            />
          )}

          {activeTab === 'returns' && (
            <ReturnsView  onShowToast={showToast} />
          )}

          {activeTab === 'suppliers' && (
            <SuppliersView suppliers={suppliers} purchaseOrders={purchaseOrders} onAddSupplier={(s) => setSuppliers([...suppliers, s])} onShowToast={showToast} />
          )}
          {activeTab === 'customers' && (
            <CustomersView customers={customers} salesOrders={salesOrders} onAddCustomer={(c) => setCustomers([...customers, c])} onShowToast={showToast} />
          )}
          {activeTab === 'employees' && (
            <EmployeesView staff={staffMembers} onUpdateEmployee={(emp) => setStaffMembers(staffMembers.map(s => s.id === emp.id ? emp : s))} onShowToast={showToast} />
          )}

          {activeTab === 'reports' && (
            <ReportsView  onShowToast={showToast} />
          )}

          {activeTab === 'barcode' && (
            <BarcodeCenterView products={products}  onShowToast={showToast} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={(newSettings) => setSettings(newSettings)}
              userRole={userRole}
              onRoleChange={(role) => {
                setStaffRole(role);
                showToast(`User role updated to ${role}`);
              }}
              staffMembers={staffMembers}
              onSaveStaffMember={(staff) => {
                if (staff.id) {
                  setStaffMembers(prev => prev.map(s => s.id === staff.id ? { ...s, ...staff } as StaffMember : s));
                } else {
                  const newStaff: StaffMember = {
                    ...staff,
                    id: `SM-${Date.now()}`,
                    status: 'Active',
                    permissions: staff.permissions || {
                      dashboard: { view: true, create: false, edit: false, delete: false },
                      operations: { view: true, create: false, edit: false, delete: false },
                      receiving: { view: true, create: false, edit: false, delete: false },
                      putaway: { view: true, create: false, edit: false, delete: false },
                      inventory: { view: true, create: false, edit: false, delete: false },
                      products: { view: true, create: false, edit: false, delete: false },
                      locations: { view: true, create: false, edit: false, delete: false },
                      orders: { view: true, create: false, edit: false, delete: false },
                      picking: { view: true, create: false, edit: false, delete: false },
                      packing: { view: true, create: false, edit: false, delete: false },
                      shipping: { view: true, create: false, edit: false, delete: false },
                      returns: { view: true, create: false, edit: false, delete: false },
                      transfers: { view: true, create: false, edit: false, delete: false },
                      cycleCount: { view: true, create: false, edit: false, delete: false },
                      barcode: { view: true, create: false, edit: false, delete: false },
                      suppliers: { view: true, create: false, edit: false, delete: false },
                      customers: { view: true, create: false, edit: false, delete: false },
                      employees: { view: true, create: false, edit: false, delete: false },
                      reports: { view: true, create: false, edit: false, delete: false },
                      documents: { view: true, create: false, edit: false, delete: false },
                      settings: { view: false, create: false, edit: false, delete: false },
                      profile: { view: true, create: true, edit: true, delete: false }
                    },
                    lastLogin: 'Never'
                  } as StaffMember;
                  setStaffMembers(prev => [...prev, newStaff]);
                }
              }}
              onResetStaffPassword={(staffId, newPassword) => {
                // In a real app we'd update the DB. For demo, we just log activity or do nothing visible.
                logActivity('Password Reset', `Password reset for staff ${staffId}`, 'security');
              }}
              onToggleDisableStaff={(staff) => {
                setStaffMembers(prev => prev.map(s => s.id === staff.id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s));
              }}
              onMoveStaffToRecycleBin={(staff) => {
                setStaffMembers(prev => prev.filter(s => s.id !== staff.id));
                showToast(`Removed staff member ${staff.firstName}`);
              }}
              onDeleteEditorAccount={() => {}}
              onDeleteDocument={() => {}}
              onShowToast={showToast}
            />
          )}

          {activeTab === 'profile' && (
            <UserProfileView
              user={staffMembers[0]}
              activities={activities}
              onUpdateUser={(updated) => {
                setStaffMembers(prev => prev.map((s, idx) => idx === 0 ? { ...s, ...updated } : s));
                logActivity('Profile Updated', 'User updated account details', 'system');
              }}
              onNavigate={(tab) => {
                setActiveTab(tab);
                playSound('click');
              }}
              onShowToast={showToast}
              onLogout={() => {
                playSound('click');
                setActiveTab('login');
              }}
            />
          )}

          {/* Placeholders for new views */}
          {!['dashboard', 'operations', 'receiving', 'putaway', 'inventory', 'locations', 'products', 'orders', 'picking', 'packing', 'shipping', 'transfers', 'returns', 'cycleCount', 'reports', 'barcode', 'settings', 'profile', 'suppliers', 'customers', 'employees'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center h-64 text-center mt-12">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4">
                <Settings2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold mb-2 capitalize">{activeTab} Module</h2><p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">Coming soon in the Acrely WMS roadmap.</p>
            </div>
          )}

          {/* App-wide Footer */}
          <footer className="mt-12 pt-6 border-t border-[#E5E7EB] dark:border-[#334155] text-center text-[11px] text-gray-500 dark:text-[#64748B] font-medium space-y-1 pb-6">
            <p className="font-bold text-gray-700 dark:text-[#CBD5E1]">
              © 2026 Acrely Real Estate. All Rights Reserved.
            </p>
            <p className="max-w-3xl mx-auto text-[10px] leading-relaxed text-gray-400 dark:text-[#64748B]">
              Acrely WMS is a proprietary warehouse management application developed by Acrely Real Estate.
            </p>
          </footer>
        </main>
      </div>

      {DEMO_MODE && (
        <>
          <ScrollCTA scrollContainerId="main-scroll-container" />
        </>
      )}
      
      <ZetaAIPanel isOpen={isZetaOpen} onClose={() => setIsZetaOpen(false)} onOpen={() => setIsZetaOpen(true)} />
      <WelcomeModal />
      <DemoProgressIndicator />
      <OrderFulfilledModal onExplore={() => setActiveTab('dashboard')} />
      </div>
    </div>
  );
}
