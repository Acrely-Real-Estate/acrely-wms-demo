import React from 'react';
import { StaffRole, StaffPermissions } from '../../types';
import { Shield, UserCheck, Briefcase, Calculator, Users, Wrench } from 'lucide-react';

interface RoleSelectorProps {
  value: StaffRole;
  onChange: (role: StaffRole, permissions?: StaffPermissions) => void;
  disabled?: boolean;
}

const ROLE_DESCRIPTIONS: Record<StaffRole, { title: string; description: string; icon: React.ReactNode }> = {
  'Admin': {
    title: 'Admin',
    description: 'Full system control. Automatically possesses View, Create, Edit, and Delete authority on all modules.',
    icon: <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
  },
  'Warehouse Manager': {
    title: 'Warehouse Manager',
    description: 'Operational lead. Can manage warehouses, inventory, and staff.',
    icon: <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
  },
  'Supervisor': {
    title: 'Supervisor',
    description: 'Shift supervisor. Can view reports, inbound/outbound logistics, and barcode center.',
    icon: <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
  },
  'Worker': {
    title: 'Worker',
    description: 'Warehouse associate. Can view tasks, scan barcodes, and process orders.',
    icon: <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" />
  },
  'Custom': {
    title: 'Custom Role',
    description: 'Tailored permissions matrix configured granularly per module and operation type.',
    icon: <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400" />
  }
};

export const RoleSelector: React.FC<RoleSelectorProps> = ({
  value,
  onChange,
  disabled = false
}) => {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-[#111827] dark:text-[#CBD5E1]">
        Assign Staff Role <span className="text-rose-500">*</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {(Object.keys(ROLE_DESCRIPTIONS) as StaffRole[]).map((role) => {
          const isSelected = value === role;
          const info = ROLE_DESCRIPTIONS[role];
          return (
            <button
              key={role}
              type="button"
              disabled={disabled}
              onClick={() => onChange(role)}
              className={`p-3 rounded-[10px] border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#2563EB] bg-blue-50/40 dark:bg-blue-950/40 ring-2 ring-[#2563EB]/20 shadow-2xs'
                  : 'border-[#E5E7EB] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-slate-50 dark:hover:bg-[#273549]'
              } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center gap-2 mb-1">
                {info.icon}
                <span className="font-bold text-xs text-[#111827] dark:text-[#F8FAFC]">{info.title}</span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-[#94A3B8] leading-relaxed">{info.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
