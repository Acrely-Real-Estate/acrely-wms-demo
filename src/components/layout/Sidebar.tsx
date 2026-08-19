import React from 'react';
import {
  LayoutDashboard,
  Box,
  Package,
  Barcode,
  ArrowDownToLine,
  ArrowUpFromLine,
  Building2,
  Users,
  Building,
  BarChart3,
  Settings,
  ChevronRight,
  ShieldCheck,
  PackageCheck,
  Workflow,
  Download,
  Upload,
  ClipboardList,
  UserSquare2,
  FileText,
  Map,
  Truck,
  RotateCcw,
  ListOrdered,
  Scan,
  CheckSquare,
} from 'lucide-react';
import { WmsModule } from '../../types';
import { ZetaIcon } from "../zeta/ZetaIcon";

interface SidebarProps {
  activeTab: WmsModule | 'zeta-ai';
  setActiveTab: (tab: WmsModule) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenZeta: () => void;
}

interface NavMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  category?: string;
  isAction?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isMobileOpen,
  onCloseMobile,
  onOpenZeta
}) => {
  const menuItems: NavMenuItem[] = [
    { category: 'Core', id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { category: 'Core', id: 'operations', label: 'Operations', icon: <Workflow className="w-4 h-4" /> },
    
    { category: 'Inbound', id: 'receiving', label: 'Receiving', icon: <Download className="w-4 h-4" /> },
    { category: 'Inbound', id: 'putaway', label: 'Putaway', icon: <ArrowDownToLine className="w-4 h-4" /> },
    
    { category: 'Inventory', id: 'inventory', label: 'Inventory', icon: <Box className="w-4 h-4" /> },
    { category: 'Inventory', id: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
    { category: 'Inventory', id: 'locations', label: 'Warehouse Locations', icon: <Map className="w-4 h-4" /> },
    
    { category: 'Outbound', id: 'orders', label: 'Orders', icon: <ClipboardList className="w-4 h-4" /> },
    { category: 'Outbound', id: 'picking', label: 'Picking', icon: <Scan className="w-4 h-4" /> },
    { category: 'Outbound', id: 'packing', label: 'Packing', icon: <PackageCheck className="w-4 h-4" /> },
    { category: 'Outbound', id: 'shipping', label: 'Shipping', icon: <Truck className="w-4 h-4" /> },
    
    { category: 'Logistics', id: 'returns', label: 'Returns', icon: <RotateCcw className="w-4 h-4" /> },
    { category: 'Logistics', id: 'transfers', label: 'Transfers', icon: <ArrowUpFromLine className="w-4 h-4" /> },
    { category: 'Logistics', id: 'cycleCount', label: 'Cycle Count', icon: <CheckSquare className="w-4 h-4" /> },
    { category: 'Logistics', id: 'barcode', label: 'Barcode Center', icon: <Barcode className="w-4 h-4" /> },
    
    { category: 'AI Assistant', id: 'zeta-ai', label: 'Zeta AI', icon: <ZetaIcon className="w-4 h-4" />, badge: 'Preview', isAction: true },
    
    { category: 'Directory', id: 'suppliers', label: 'Suppliers', icon: <Building className="w-4 h-4" /> },
    { category: 'Directory', id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
    { category: 'Directory', id: 'employees', label: 'Employees', icon: <UserSquare2 className="w-4 h-4" /> },
    
    { category: 'System', id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { category: 'System', id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
    { category: 'System', id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  const handleSelect = (id: string) => {
    if (id === 'zeta-ai') {
      onOpenZeta();
      onCloseMobile();
      return;
    }
    setActiveTab(id as WmsModule);
    onCloseMobile();
  };

  const renderNavGroup = (category: string) => {
    const items = menuItems.filter(item => item.category === category);
    if (items.length === 0) return null;
    return (
      <div key={category} className="mb-4">
        <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 dark:text-[#64748B] uppercase tracking-wider">
          {category}
        </div>
        <div className="space-y-0.5">
          {items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB]/10 dark:bg-blue-900/40 text-[#2563EB] dark:text-blue-400 font-semibold'
                    : item.isAction
                      ? 'text-[#2563EB] dark:text-blue-400 hover:bg-[#2563EB]/10 dark:hover:bg-blue-900/40'
                      : 'text-gray-600 dark:text-[#CBD5E1] hover:text-[#111827] dark:hover:text-[#F8FAFC] hover:bg-slate-100 dark:hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive || item.isAction ? 'text-[#2563EB] dark:text-blue-400' : 'text-gray-400 dark:text-[#64748B]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                      isActive ? 'bg-[#2563EB] text-white' : item.isAction ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' : 'bg-gray-100 dark:bg-[#1E293B] text-gray-600 dark:text-[#CBD5E1]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#020617] border-r border-[#E5E7EB] dark:border-[#334155] w-64 shrink-0 transition-colors duration-150">
      {/* Portfolio Info Box */}
      <div className="p-4 border-b border-[#E5E7EB] dark:border-[#334155]">
        <div className="p-3 bg-slate-50 dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-[12px] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-[#2563EB] dark:text-blue-400 flex items-center justify-center font-semibold">
              <PackageCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#111827] dark:text-[#F8FAFC]">Acrely WMS</p>
              <p className="text-[10px] text-gray-500 dark:text-[#94A3B8]">Enterprise Operations</p>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-[#64748B]" />
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-3 overflow-y-auto">
        {renderNavGroup('Core')}
        {renderNavGroup('Inbound')}
        {renderNavGroup('Inventory')}
        {renderNavGroup('Outbound')}
        {renderNavGroup('Logistics')}
        {renderNavGroup('Directory')}
        {renderNavGroup('System')}
      </nav>

      {/* Footer Banner */}
      <div className="p-4 border-t border-[#E5E7EB] dark:border-[#334155]">
        <div className="p-3 bg-slate-50 dark:bg-[#1E293B] rounded-[12px] border border-[#E5E7EB] dark:border-[#334155]">
          <div className="flex items-center gap-2 text-[#16A34A] dark:text-[#22C55E] mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-semibold">System Active</span>
          </div>
          <p className="text-[11px] text-gray-500 dark:text-[#94A3B8] leading-tight">
            Connected to distribution network.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block sticky top-16 h-[calc(100vh-4rem)]">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#020617] shadow-xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
