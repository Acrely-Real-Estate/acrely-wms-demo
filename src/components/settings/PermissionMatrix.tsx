import React from 'react';
import { StaffRole, StaffPermissions, WmsModule } from '../../types';
import { ShieldCheck } from 'lucide-react';

interface PermissionMatrixProps {
  permissions: StaffPermissions;
  onChange: (permissions: StaffPermissions) => void;
  role: StaffRole;
  isOwnerRole?: boolean;
}

const MODULE_LABELS: Record<WmsModule, { name: string; description: string }> = {
  dashboard: { name: 'Dashboard', description: 'Overview and KPIs' },
  operations: { name: 'Operations', description: 'Warehouse operations center' },
  receiving: { name: 'Receiving', description: 'Inbound receiving workflow' },
  putaway: { name: 'Putaway', description: 'Inbound putaway tasks' },
  inventory: { name: 'Inventory', description: 'Stock levels and tracking' },
  products: { name: 'Products', description: 'Catalog and SKUs' },
  locations: { name: 'Locations', description: 'Warehouse locations and bins' },
  orders: { name: 'Orders', description: 'Sales orders and allocation' },
  picking: { name: 'Picking', description: 'Outbound picking tasks' },
  packing: { name: 'Packing', description: 'Outbound packing workflow' },
  shipping: { name: 'Shipping', description: 'Dispatch and carrier management' },
  returns: { name: 'Returns', description: 'Returns and RMA processing' },
  transfers: { name: 'Transfers', description: 'Internal bin transfers' },
  cycleCount: { name: 'Cycle Count', description: 'Inventory cycle counting' },
  barcode: { name: 'Barcode Center', description: 'Label generation' },
  suppliers: { name: 'Suppliers', description: 'Vendor management' },
  customers: { name: 'Customers', description: 'Client management' },
  employees: { name: 'Employees', description: 'Staff directory' },
  reports: { name: 'Reports', description: 'Analytics and data exports' },
  documents: { name: 'Documents', description: 'Document management' },
  settings: { name: 'Settings', description: 'System configuration' },
  profile: { name: 'User Profile', description: 'User account and activity details' },
};

export const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  permissions,
  onChange,
  role,
  isOwnerRole = role === 'Admin'
}) => {
  const modulesList = Object.keys(MODULE_LABELS) as WmsModule[];

  const handleToggle = (moduleKey: WmsModule, action: 'view' | 'create' | 'edit' | 'delete') => {
    if (isOwnerRole) return;
    const updated = {
      ...permissions,
      [moduleKey]: {
        ...permissions[moduleKey],
        [action]: !permissions[moduleKey]?.[action]
      }
    };
    if (action === 'view' && permissions[moduleKey]?.view) {
      updated[moduleKey] = { view: false, create: false, edit: false, delete: false };
    }
    if (action !== 'view' && !permissions[moduleKey]?.view) {
      updated[moduleKey].view = true;
    }
    onChange(updated);
  };

  const handleToggleColumn = (action: 'view' | 'create' | 'edit' | 'delete') => {
    if (isOwnerRole) return;
    const allChecked = modulesList.every((mod) => permissions[mod]?.[action]);
    const updated = { ...permissions };
    modulesList.forEach((mod) => {
      updated[mod] = {
        ...updated[mod],
        [action]: !allChecked
      };
      if (action !== 'view' && !allChecked) {
        updated[mod].view = true;
      }
    });
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-xs font-bold text-[#111827] dark:text-[#F8FAFC] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
            Module Access & Operational Permissions
          </h4>
          <p className="text-[11px] text-gray-500 dark:text-[#94A3B8]">
            {isOwnerRole
              ? 'Admin automatically possesses full View, Create, Edit, and Delete privileges on all system modules.'
              : 'Customize granular operational permissions for each module below.'}
          </p>
        </div>
        {isOwnerRole && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 border border-[#2563EB]/30 dark:border-blue-800 rounded-md text-[11px] font-bold">
            All Granted (Admin)
          </span>
        )}
      </div>
      <div className="border border-[#E5E7EB] dark:border-[#334155] rounded-[10px] overflow-hidden bg-white dark:bg-[#1E293B] text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-[#1E293B] border-b border-[#E5E7EB] dark:border-[#334155] text-gray-600 dark:text-[#CBD5E1] font-bold">
              <tr>
                <th className="px-4 py-2.5">System Module</th>
                <th className="px-3 py-2.5 text-center w-20">
                  <button type="button" disabled={isOwnerRole} onClick={() => handleToggleColumn('view')} className="hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer">View</button>
                </th>
                <th className="px-3 py-2.5 text-center w-20">
                  <button type="button" disabled={isOwnerRole} onClick={() => handleToggleColumn('create')} className="hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer">Create</button>
                </th>
                <th className="px-3 py-2.5 text-center w-20">
                  <button type="button" disabled={isOwnerRole} onClick={() => handleToggleColumn('edit')} className="hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer">Edit</button>
                </th>
                <th className="px-3 py-2.5 text-center w-20">
                  <button type="button" disabled={isOwnerRole} onClick={() => handleToggleColumn('delete')} className="hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer">Delete</button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#334155]">
              {modulesList.map((modKey) => {
                const info = MODULE_LABELS[modKey];
                const perm = isOwnerRole
                  ? { view: true, create: true, edit: true, delete: true }
                  : permissions[modKey] || { view: false, create: false, edit: false, delete: false };
                return (
                  <tr key={modKey} className="hover:bg-slate-50/60 dark:hover:bg-[#273549]/50">
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-[#111827] dark:text-[#F8FAFC]">{info.name}</div>
                      <div className="text-[10px] text-gray-500 dark:text-[#94A3B8]">{info.description}</div>
                    </td>
                    {(['view', 'create', 'edit', 'delete'] as const).map((action) => (
                      <td key={action} className="px-3 py-2.5 text-center">
                        <label className="inline-flex items-center justify-center cursor-pointer">
                          <input type="checkbox" disabled={isOwnerRole} checked={perm[action]} onChange={() => handleToggle(modKey, action)} className="w-4 h-4 text-[#2563EB] rounded focus:ring-[#2563EB] disabled:opacity-80" />
                        </label>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
