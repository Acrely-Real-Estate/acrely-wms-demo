import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  User,
  Settings,
  ChevronDown,
  ArrowRight,
  PackageCheck
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AppNotification } from '../../types/notifications';
import { WmsModule } from '../../types';

interface NavbarProps {
  onMenuClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: AppNotification[];
  onMarkNotificationAsRead: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onLogout: () => void;
  userName: string;
  onNavigate?: (module: WmsModule) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onMenuClick,
  searchQuery,
  setSearchQuery,
  notifications,
  onMarkNotificationAsRead,
  onMarkAllNotificationsAsRead,
  onLogout,
  userName,
  onNavigate
}) => {
  const { theme, setTheme } = useTheme();
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-4 sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-slate-700 dark:text-slate-300 lg:hidden"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 items-center justify-between gap-x-4 lg:gap-x-6">
        {/* Acrely WMS Branding */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0">
          <div className="hidden lg:flex w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 items-center justify-center font-semibold shrink-0">
            <PackageCheck className="w-5 h-5" />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Acrely WMS</h1>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide">Warehouse Management System</span>
          </div>
        </div>

        {/* Search Bar - hidden on mobile, visible on lg */}
        <form className="relative hidden lg:flex flex-1 max-w-md ml-auto mr-4" action="#" method="GET" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search-field" className="sr-only">
            Search WMS
          </label>
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-4 text-slate-400 pl-3"
              aria-hidden="true"
            />
            <input
              id="search-field"
              className="block h-9 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#1E293B] pl-9 pr-4 py-1.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder:text-slate-400 transition-colors"
              placeholder="Search products, SKUs, orders..."
              type="search"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
        </form>

        <div className="flex items-center gap-x-3 lg:gap-x-5 shrink-0">
          
          <button
            type="button"
            className="flex items-center justify-center p-2 text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <span className="sr-only">Toggle theme</span>
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notificationsRef}>
            <button
              type="button"
              className="relative flex items-center justify-center p-2 text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            >
              <span className="sr-only">View notifications</span>
              <Bell className="h-5 w-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-[#0F172A]" />
              )}
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute right-0 z-10 mt-2.5 w-80 origin-top-right rounded-md bg-white dark:bg-slate-800 py-2 shadow-lg ring-1 ring-slate-900/5 dark:ring-slate-700 focus:outline-none">
                <div className="px-4 py-2 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={onMarkAllNotificationsAsRead}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-slate-500">
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        className={`px-4 py-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer ${
                          !notification.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                        }`}
                        onClick={() => {
                          if (!notification.isRead) {
                            onMarkNotificationAsRead(notification.id);
                          }
                        }}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <p className={`text-sm font-medium ${
                            !notification.isRead ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                          }`}>
                            {notification.title}
                          </p>
                          {!notification.isRead && (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                          {new Date(notification.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Separator */}
          <div className="hidden lg:block h-6 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

          {/* Profile dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <span className="sr-only">Open user menu</span>
              <div 
                className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold cursor-pointer"
                onClick={(e) => {
                  if (onNavigate) {
                    e.stopPropagation();
                    setIsProfileOpen(false);
                    onNavigate('profile');
                  }
                }}
              >
                {userName.charAt(0)}
              </div>
              <span className="hidden lg:flex lg:items-center">
                <span 
                  className="text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors" 
                  aria-hidden="true"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.stopPropagation();
                      setIsProfileOpen(false);
                      onNavigate('profile');
                    }
                  }}
                >
                  {userName}
                </span>
                <ChevronDown className="ml-1.5 h-4 w-4 text-slate-400" aria-hidden="true" />
              </span>
            </button>
            
            {isProfileOpen && (
              <div className="absolute right-0 z-10 mt-2.5 w-48 origin-top-right rounded-md bg-white dark:bg-slate-800 py-1 shadow-lg ring-1 ring-slate-900/5 dark:ring-slate-700 focus:outline-none">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 mb-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Signed in as</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate font-semibold">Admin</p>
                </div>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    if (onNavigate) onNavigate('profile');
                  }}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <User className="h-4 w-4 mr-2" />
                  Your Profile
                </button>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    if (onNavigate) onNavigate('settings');
                  }}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </button>
                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />
                <button
                  onClick={onLogout}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 cursor-pointer"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
