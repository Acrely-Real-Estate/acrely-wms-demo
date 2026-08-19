import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Clock, 
  Building2, 
  Activity, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2, 
  Search, 
  Laptop, 
  Lock, 
  LogOut,
  BadgeCheck,
  Plus
} from 'lucide-react';
import { StaffMember, ActivityLog, WmsModule } from '../../types';

interface UserProfileViewProps {
  user?: StaffMember;
  activities: ActivityLog[];
  onUpdateUser?: (updated: Partial<StaffMember>) => void;
  onNavigate?: (module: WmsModule) => void;
  onShowToast?: (message: string, type?: 'success' | 'error') => void;
  onLogout?: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  activities = [],
  onUpdateUser,
  onNavigate,
  onShowToast,
  onLogout
}) => {
  // Default fallback user if props not provided
  const currentUser: StaffMember = user || {
    id: 'STAFF-01',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@acrely.com',
    phone: '+1 (555) 019-2834',
    role: 'Admin',
    status: 'Active',
    assignedWarehouseIds: ['W-01', 'W-02'],
    lastLogin: new Date().toISOString(),
    permissions: {} as any
  };

  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState(currentUser.firstName);
  const [lastName, setLastName] = useState(currentUser.lastName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone || '');

  const [activityFilter, setActivityFilter] = useState<'all' | 'inbound' | 'outbound' | 'inventory' | 'security' | 'system'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // New activity form state
  const [isAddLogOpen, setIsAddLogOpen] = useState(false);
  const [newLogTitle, setNewLogTitle] = useState('');
  const [newLogDesc, setNewLogDesc] = useState('');
  const [newLogType, setNewLogType] = useState<ActivityLog['type']>('system');

  const [userActivities, setUserActivities] = useState<ActivityLog[]>(activities);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({
        firstName,
        lastName,
        email,
        phone
      });
    }
    setIsEditing(false);
    if (onShowToast) {
      onShowToast('Profile information updated successfully!', 'success');
    }
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogTitle.trim()) return;

    const newLog: ActivityLog = {
      id: `AL-${Date.now()}`,
      title: newLogTitle,
      description: newLogDesc || 'User logged manual action.',
      type: newLogType,
      timestamp: new Date().toISOString()
    };

    setUserActivities([newLog, ...userActivities]);
    setNewLogTitle('');
    setNewLogDesc('');
    setIsAddLogOpen(false);

    if (onShowToast) {
      onShowToast('New activity logged to profile!', 'success');
    }
  };

  const filteredActivities = userActivities.filter(log => {
    const matchesFilter = activityFilter === 'all' || log.type === activityFilter;
    const matchesSearch = log.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          log.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-x-auto overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative p-6 flex justify-end items-start">
          <div className="flex gap-2">
            {onNavigate && (
              <button 
                onClick={() => onNavigate('settings')}
                className="px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                Security Settings
              </button>
            )}
            {onLogout && (
              <button 
                onClick={onLogout}
                className="px-3 py-1.5 bg-red-500/80 hover:bg-red-600 backdrop-blur-md text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        <div className="px-6 pb-6 relative flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-12">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-2xl bg-slate-900 text-white font-bold text-3xl flex items-center justify-center border-4 border-white dark:border-[#1E293B] shadow-md shrink-0">
              {firstName.charAt(0)}{lastName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {firstName} {lastName}
                </h1>
                <span className="p-1 text-blue-600 dark:text-blue-400">
                  <BadgeCheck className="w-5 h-5" />
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                <span>{email}</span>
                <span>•</span>
                <span className="font-medium text-indigo-600 dark:text-indigo-400">{currentUser.role}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4" /> Cancel
                </>
              ) : (
                <>
                  <Edit3 className="w-4 h-4" /> Edit Profile
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Profile Details & Quick Editing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Account Details / Edit Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Account Details
            </h2>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-sm mt-4 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </form>
            ) : (
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                  <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Email Address</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                  <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Phone</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{phone || 'Not provided'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Role & Access</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{currentUser.role}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                  <Building2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Assigned Hubs</p>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {currentUser.assignedWarehouseIds?.length 
                        ? `${currentUser.assignedWarehouseIds.length} Warehouses` 
                        : 'All Facilities (Global Admin)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                  <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Last Login</p>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {new Date(currentUser.lastLogin || Date.now()).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Security & System Info Card */}
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Laptop className="w-5 h-5 text-indigo-600" />
              Security Status
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl text-emerald-800 dark:text-emerald-400">
                <span className="font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Two-Factor Auth
                </span>
                <span className="px-2 py-0.5 bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 font-bold rounded-full text-[10px]">
                  ENABLED
                </span>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                <span className="text-slate-500">Session Security</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">AES-256 Encrypted</span>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-[#0F172A]/50 rounded-xl">
                <span className="text-slate-500">Device Origin</span>
                <span className="font-semibold text-slate-900 dark:text-white">macOS • Chrome</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: User Activity Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  Recent User Activities
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Audit logs and actions executed during current and past sessions.
                </p>
              </div>

              <button
                onClick={() => setIsAddLogOpen(true)}
                className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Log Action
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search activity logs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                {(['all', 'inbound', 'outbound', 'inventory', 'security', 'system'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setActivityFilter(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                      activityFilter === type
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Add Log Modal / Drawer */}
            {isAddLogOpen && (
              <form onSubmit={handleAddLog} className="mb-6 p-4 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/50 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider">
                    Log Manual Activity
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsAddLogOpen(false)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Activity Title (e.g., Verified Inventory Batch P-001)"
                      value={newLogTitle}
                      onChange={(e) => setNewLogTitle(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <select
                      value={newLogType}
                      onChange={(e) => setNewLogType(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white capitalize"
                    >
                      <option value="system">System</option>
                      <option value="inbound">Inbound</option>
                      <option value="outbound">Outbound</option>
                      <option value="inventory">Inventory</option>
                      <option value="security">Security</option>
                    </select>
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Activity Description / Details"
                  value={newLogDesc}
                  onChange={(e) => setNewLogDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white"
                />

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddLogOpen(false)}
                    className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:underline cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-purple-600 text-white font-semibold rounded-lg text-xs hover:bg-purple-700 cursor-pointer"
                  >
                    Submit Log
                  </button>
                </div>
              </form>
            )}

            {/* Activities Timeline */}
            <div className="space-y-3">
              {filteredActivities.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <Activity className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No activities found</p>
                  <p className="text-xs text-slate-500 mt-1">Try adjusting your filters or search terms.</p>
                </div>
              ) : (
                filteredActivities.map((log) => {
                  const getTypeStyle = (type: ActivityLog['type']) => {
                    switch (type) {
                      case 'inbound':
                        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
                      case 'outbound':
                        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-400 border-purple-200 dark:border-purple-800';
                      case 'inventory':
                        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-400 border-blue-200 dark:border-blue-800';
                      case 'security':
                        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
                      default:
                        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                    }
                  };

                  return (
                    <div
                      key={log.id}
                      className="p-4 bg-slate-50 dark:bg-[#0F172A]/50 border border-slate-200 dark:border-slate-800/80 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getTypeStyle(log.type)}`}>
                            {log.type}
                          </span>
                          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                            {log.title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {log.description}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
