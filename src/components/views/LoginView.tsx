import React, { useState } from 'react';
import { Mail, Lock, Building2, ArrowRight, ShieldCheck, Eye, EyeOff, Sun, Moon, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { SecurityAlertModal } from '../modals/SecurityAlertModal';
import { useExperience } from '../../context/ExperienceContext';
import { securityEngine } from '../../utils/securityManager';
import { OtpForm } from './auth/OtpForm';
import { LockoutScreen } from './auth/LockoutScreen';

interface LoginViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  onSignIn: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSignIn , onShowToast}) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { playSound, triggerHaptic } = useExperience();

  // Form input states
  const [email, setEmail] = useState<string>('demo-owner@example.com');
  const [password, setPassword] = useState<string>('demo2026');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [attemptsRemaining, setAttemptsRemaining] = useState<number | null>(null);
  
  // Auth view state
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);
  const [requiresOtp, setRequiresOtp] = useState<boolean>(false);

  // Security alert modal
  const [isAlertModalOpen, setIsAlertModalOpen] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setAttemptsRemaining(null);

    try {
      // Small simulated delay for demo realism
      await new Promise(resolve => setTimeout(resolve, 600));
      const res = securityEngine.attemptLogin(email, password);
      
      if (res.success) {
        playSound('login');
        triggerHaptic('success');
        onSignIn();
      } else {
        if (res.lockedOut) {
          if (res.requiresOtp) {
            setRequiresOtp(true);
          } else if (res.remainingSeconds) {
            setLockoutUntil(Date.now() + res.remainingSeconds * 1000);
          }
          triggerHaptic('error');
        } else {
          setError(res.message || 'Authentication failed');
          triggerHaptic('error');
        }
      }
    } catch (err: any) {
      setError('An error occurred during sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenAlertEmailModal = () => {
    setIsAlertModalOpen(true);
  };

  return (
    <div className="w-full flex-1 bg-[#F8FAFC] dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] flex flex-col justify-between items-center p-4 sm:p-6 lg:p-8 font-sans antialiased select-none transition-colors duration-150">
      {/* Top Header Badge / System Indicator */}
      <div className="w-full max-w-5xl flex justify-between items-center py-2 text-xs text-gray-500 dark:text-[#94A3B8]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-medium text-gray-600 dark:text-[#CBD5E1]">Enterprise Logistics Portal</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="p-1.5 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-lg text-gray-600 dark:text-[#CBD5E1] hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors cursor-pointer"
            title={`Toggle theme`}
          >
            {resolvedTheme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-amber-500" />}
          </button>
        </div>
      </div>

      {/* Main Centered Layout */}
      <main className="w-full max-w-5xl my-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 pt-8 lg:pt-0">
        
        {/* Left: Login Card */}
        <div className="w-full max-w-md bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-2xl shadow-xl p-8 sm:p-10 transition-all duration-300 shrink-0">
          {/* Header */}
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#2563EB] text-white rounded-2xl shadow-md mb-2 ring-4 ring-blue-50 dark:ring-blue-950">
              <Building2 className="w-7 h-7 stroke-[2.2]" />
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
              Acrely WMS
            </h1>
            <div className="flex flex-col items-center gap-1.5">
              <span className="bg-blue-50 dark:bg-blue-950/80 text-[#2563EB] dark:text-blue-400 border border-blue-200 dark:border-blue-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest">
                Demo Environment
              </span>
              <p className="text-xs text-gray-500 dark:text-[#94A3B8] font-medium">
                Interactive Demo
              </p>
            </div>
          </div>

          {/* Login / Auth Flow */}
          {requiresOtp ? (
            <OtpForm 
              email={email} 
              onSuccess={() => {
                playSound('login');
                triggerHaptic('success');
                onSignIn();
              }} 
              onBack={() => setRequiresOtp(false)}
              onShowToast={onShowToast}
            />
          ) : lockoutUntil ? (
            <LockoutScreen 
              lockoutUntil={lockoutUntil} 
              onExpired={() => setLockoutUntil(null)} 
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium text-center space-y-1">
                  <div>{error}</div>
                  {attemptsRemaining !== null && attemptsRemaining > 0 && (
                    <div className="text-xs opacity-80">{attemptsRemaining} attempt{attemptsRemaining !== 1 ? 's' : ''} remaining.</div>
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-semibold text-[#111827] dark:text-[#CBD5E1]">
                  Email Address
                </label>
                <div className="relative rounded-xl">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-[#64748B]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#334155] text-[#111827] dark:text-[#F8FAFC] text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors font-medium placeholder-gray-400 dark:placeholder:text-[#64748B]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="block text-xs font-semibold text-[#111827] dark:text-[#CBD5E1]">
                  Password
                </label>
                <div className="relative rounded-xl">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-[#64748B]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#334155] text-[#111827] dark:text-[#F8FAFC] text-sm rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors font-medium placeholder-gray-400 dark:placeholder:text-[#64748B]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 dark:text-[#64748B] dark:hover:text-[#F8FAFC] focus:outline-none z-10 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2563EB] hover:bg-[#3B82F6] active:bg-[#1d4ed8] text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Enter Demo</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleOpenAlertEmailModal}
                    className="text-[11px] font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:underline cursor-pointer flex items-center gap-1 opacity-90"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Security Log Preview &rarr;
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Right: Demo Details */}
        <div className="w-full max-w-md lg:max-w-sm flex flex-col space-y-6 lg:pl-6 text-[#111827] dark:text-[#F8FAFC]">
          <div>
            <h2 className="text-xl font-bold mb-2">Demo Environment</h2>
            <p className="text-sm text-gray-600 dark:text-[#94A3B8] leading-relaxed">
              Explore Acrely WMS using sample warehouse data. Discover our comprehensive operational tools and workflows.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-[#64748B]">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {[
                'Warehouse dashboard',
                'Inventory & stock visibility',
                'Receiving & putaway',
                'Picking, packing & dispatch',
                'Orders & operations',
                'Reports & operational insights',
                'Zeta AI preview'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-100 dark:bg-[#1E293B] rounded-xl p-4 border border-[#E5E7EB] dark:border-[#334155]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-[#CBD5E1] mb-1.5">
              Demo limitations
            </h3>
            <p className="text-xs text-gray-600 dark:text-[#94A3B8] leading-relaxed">
              This environment is frontend-only and uses sample data. No real customer or production data is used.
            </p>
          </div>
        </div>

      </main>

      {/* Footer copyright */}
      <footer className="w-full max-w-5xl text-center py-6 px-4 text-[11px] text-gray-500 dark:text-[#64748B] font-medium space-y-1">
        <p className="font-bold text-gray-700 dark:text-[#CBD5E1]">
          © 2026 Acrely Real Estate. All Rights Reserved.
        </p>
      </footer>

      {/* Security Alert Email Modal */}
      <SecurityAlertModal
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        alert={{
          id: 'SEC-DEMO-PREVIEW',
          subject: 'Security Alert: Multiple Failed Login Attempts',
          recipientEmail: 'demo-owner@example.com',
          timestamp: new Date().toLocaleString(),
          ipAddress: '192.0.2.10',
          deviceBrowser: 'Demo Browser on Demo OS',
          location: 'Demo Environment',
          failedAttempts: 5,
          lockoutDurationMinutes: 2,
          attemptedEmail: 'demo-owner@example.com',
          status: 'SENT'
        }}
      />
    </div>
  );
};
