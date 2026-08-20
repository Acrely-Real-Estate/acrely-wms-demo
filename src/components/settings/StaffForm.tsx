import React, { useState, useEffect } from 'react';
import { StaffMember, StaffRole, StaffPermissions, WmsModule } from '../../types';
import { X, Save } from 'lucide-react';
import { RoleSelector } from './RoleSelector';
import { PermissionMatrix } from './PermissionMatrix';

const defaultPermissions: StaffPermissions = {
  dashboard: { view: true, create: false, edit: false, delete: false },
  operations: { view: true, create: false, edit: false, delete: false },
  receiving: { view: true, create: true, edit: false, delete: false },
  putaway: { view: true, create: true, edit: false, delete: false },
  inventory: { view: true, create: false, edit: false, delete: false },
  products: { view: true, create: false, edit: false, delete: false },
  locations: { view: true, create: false, edit: false, delete: false },
  orders: { view: true, create: false, edit: false, delete: false },
  picking: { view: true, create: true, edit: false, delete: false },
  packing: { view: true, create: true, edit: false, delete: false },
  shipping: { view: true, create: true, edit: false, delete: false },
  returns: { view: true, create: true, edit: false, delete: false },
  transfers: { view: true, create: true, edit: false, delete: false },
  cycleCount: { view: true, create: true, edit: false, delete: false },
  barcode: { view: true, create: false, edit: false, delete: false },
  suppliers: { view: true, create: false, edit: false, delete: false },
  customers: { view: true, create: false, edit: false, delete: false },
  employees: { view: false, create: false, edit: false, delete: false },
  reports: { view: true, create: false, edit: false, delete: false },
  documents: { view: true, create: false, edit: false, delete: false },
  settings: { view: false, create: false, edit: false, delete: false },
  profile: { view: true, create: true, edit: true, delete: false },
};

interface StaffFormProps {
  isOpen: boolean;
  initialData?: StaffMember;
  onSave: (staff: Partial<StaffMember>) => void;
  onCancel: () => void;
}

export const StaffForm: React.FC<StaffFormProps> = ({
  isOpen,
  initialData,
  onSave,
  onCancel
}) => {
  if (!isOpen) return null;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  
  const [role, setRole] = useState<StaffRole>('Custom');
  const [permissions, setPermissions] = useState<StaffPermissions>(defaultPermissions);

  useEffect(() => {
    if (initialData) {
      setFirstName(initialData.firstName || '');
      setLastName(initialData.lastName || '');
      setPhone(initialData.phone || '');
      setEmail(initialData.email || '');
      setRole(initialData.role || 'Custom');
      setPermissions(initialData.permissions || defaultPermissions);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(initialData?.id ? { id: initialData.id } : {}),
      firstName,
      lastName,
      phone,
      email,
      role,
      permissions,
      status: initialData?.status || 'Active',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="fixed inset-0" onClick={onCancel} aria-hidden="true" />
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden max-h-[85vh] flex flex-col z-10">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0F172A]/50">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {initialData ? 'Edit Staff Member' : 'Add New Staff Member'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Configure profile, role, and module permissions.
            </p>
          </div>
          <button 
          onClick={onCancel}
          className="p-2 text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">First Name</label>
              <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} required className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Last Name</label>
              <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} required className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
              <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
            Role & Access Level
          </h3>
          <RoleSelector 
            value={role} 
            onChange={(newRole, predefinedPermissions) => {
              setRole(newRole);
              if (predefinedPermissions) setPermissions(predefinedPermissions);
            }} 
          />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Module Permissions
            </h3>
            {role === 'Admin' && (
              <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
                Full Access
              </span>
            )}
          </div>
          
          <PermissionMatrix
            permissions={permissions}
            onChange={setPermissions}
            role={role}
          />
        </section>
      </div>

      <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A]/50 flex justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Save className="w-4 h-4" />
          {initialData ? 'Save Changes' : 'Create Staff Member'}
        </button>
      </div>
      </div>
    </div>
  );
};
