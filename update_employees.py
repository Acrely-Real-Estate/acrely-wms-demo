import re

with open('src/components/views/EmployeesView.tsx', 'r') as f:
    content = f.read()

# Update imports
content = content.replace(
    "import { Search, Shield, UserCog, Mail, MapPin, Hash, Briefcase, Clock, Activity, CheckCircle2, XCircle } from 'lucide-react';",
    "import { Search, Shield, UserCog, Mail, MapPin, Hash, Briefcase, Clock, Activity, CheckCircle2, XCircle, X, Check } from 'lucide-react';"
)

# Update component signature
content = content.replace(
    "export const EmployeesView: React.FC<{ staff: StaffMember[] }> = ({ staff }) => {",
    "export const EmployeesView: React.FC<{ staff: StaffMember[], onUpdateEmployee?: (e: StaffMember) => void, onShowToast?: (m: string, t: 'success'|'error') => void }> = ({ staff, onUpdateEmployee, onShowToast }) => {"
)

# Add state variables
state_injection = """  const [activeProfile, setActiveProfile] = useState<StaffMember | null>(null);
  const [activeAccess, setActiveAccess] = useState<StaffMember | null>(null);
  const [editRole, setEditRole] = useState<string>('');"""
content = content.replace("const [search, setSearch] = useState('');", "const [search, setSearch] = useState('');\n" + state_injection)

# Update buttons
buttons_regex = r'<button className="flex-1 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">\s*View Profile\s*</button>\s*<button className="flex-1 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">\s*Edit Access\s*</button>'
new_buttons = """<button onClick={() => setActiveProfile(member)} className="flex-1 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">
                  View Profile
                </button>
                <button onClick={() => { setActiveAccess(member); setEditRole(member.role); }} className="flex-1 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">
                  Edit Access
                </button>"""
content = re.sub(buttons_regex, new_buttons, content)


modals_code = """
      {/* Profile Modal */}
      {activeProfile && (() => {
        const hashId = parseInt(activeProfile.id.replace(/\\D/g, '')) || 0;
        const shifts = ["1st Shift (06:00 - 14:00)", "2nd Shift (14:00 - 22:00)", "3rd Shift (22:00 - 06:00)"];
        const shift = shifts[hashId % shifts.length];
        const performance = 85 + (hashId % 15);
        const departments = ["Inbound Operations", "Outbound Logistics", "Inventory Control", "Quality Assurance"];
        const department = departments[hashId % departments.length];

        return (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => setActiveProfile(null)}>
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md border border-slate-200 dark:border-slate-800 overflow-hidden" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><UserCog className="w-5 h-5 text-emerald-600" /> Employee Profile</h3>
                <button onClick={() => setActiveProfile(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-2xl font-bold">
                    {activeProfile.firstName.charAt(0)}{activeProfile.lastName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{activeProfile.firstName} {activeProfile.lastName}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-sm font-medium text-slate-500 flex items-center gap-1">
                        <Hash className="w-3.5 h-3.5" />
                        {activeProfile.id}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><Shield className="w-4 h-4" /> Role</span>
                    <span className="font-medium text-slate-900 dark:text-white capitalize">{activeProfile.role.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><Briefcase className="w-4 h-4" /> Department</span>
                    <span className="font-medium text-slate-900 dark:text-white">{department}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</span>
                    <span className="font-medium text-slate-900 dark:text-white">{(activeProfile.assignedWarehouseIds && activeProfile.assignedWarehouseIds.length > 0) ? activeProfile.assignedWarehouseIds[0] : 'All Locations'}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><Clock className="w-4 h-4" /> Shift</span>
                    <span className="font-medium text-slate-900 dark:text-white">{shift}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><Activity className="w-4 h-4" /> Efficiency</span>
                    <span className={`font-medium ${performance >= 95 ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'}`}>{performance}%</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-slate-500 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Status</span>
                    <span className="font-medium text-slate-900 dark:text-white capitalize">{activeProfile.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Access Modal */}
      {activeAccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => setActiveAccess(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-lg border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><Shield className="w-5 h-5 text-emerald-600" /> Edit Access</h3>
              <button onClick={() => setActiveAccess(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg mb-6 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-white">{activeAccess.firstName} {activeAccess.lastName}</div>
                  <div className="text-xs text-slate-500">{activeAccess.id}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Current Role</div>
                  <div className="text-sm font-medium text-slate-900 dark:text-white capitalize">{activeAccess.role.replace('_', ' ')}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Role Assignment</label>
                  <select 
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Warehouse Manager">Warehouse Manager</option>
                    <option value="Supervisor">Supervisor</option>
                    <option value="Worker">Worker</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Module Permissions (Demo)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Dashboard', 'Receiving', 'Putaway', 'Inventory', 'Products', 'Warehouse Locations', 'Orders', 'Picking', 'Packing', 'Shipping', 'Returns', 'Transfers', 'Cycle Count', 'Barcode Center', 'Suppliers', 'Customers', 'Employees'].map(mod => (
                      <label key={mod} className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors
                          ${['Admin', 'Warehouse Manager'].includes(editRole) ? 'bg-emerald-500 border-emerald-500' : 
                            (editRole === 'Worker' && ['Picking', 'Packing', 'Shipping', 'Putaway', 'Receiving'].includes(mod) ? 'bg-emerald-500 border-emerald-500' : 
                            (editRole === 'Supervisor' && mod !== 'Settings' && mod !== 'Employees' ? 'bg-emerald-500 border-emerald-500' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'))}`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{mod}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 shrink-0 flex justify-end gap-3 bg-slate-50 dark:bg-slate-900/50">
              <button 
                onClick={() => setActiveAccess(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (onUpdateEmployee) {
                    onUpdateEmployee({
                      ...activeAccess,
                      role: editRole as any
                    });
                  }
                  setActiveAccess(null);
                  onShowToast?.('Access updated successfully.', 'success');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
"""

content = content.replace("    </div>\n  );\n};", modals_code + "    </div>\n  );\n};")

with open('src/components/views/EmployeesView.tsx', 'w') as f:
    f.write(content)

