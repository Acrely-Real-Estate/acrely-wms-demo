import React, { useEffect, useState } from 'react';
import { AlertTriangle, ShieldCheck, Mail, MapPin, Globe, Cpu, User, Clock, ShieldAlert, X, ChevronRight, Activity, ArrowRight } from 'lucide-react';
import { securityEngine, SecurityAlert } from '../../utils/securityManager';

interface SecurityAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityAlertModal: React.FC<SecurityAlertModalProps> = ({
  isOpen,
  onClose
}) => {
  const [logs, setLogs] = useState<SecurityAlert[]>([]);

  useEffect(() => {
    if (isOpen) {
      setLogs(securityEngine.getAlerts());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-2xl shadow-2xl overflow-hidden z-10 my-auto animate-scaleUp">
        
        {/* Top Security Banner */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-200">
                ACRELY WMS
              </span>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                Security Log Preview
                <span className="px-1.5 py-0.5 bg-blue-900/50 text-[9px] uppercase tracking-wider rounded border border-blue-700/50">Demo</span>
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-[#111827] dark:text-[#F8FAFC] max-h-[80vh] overflow-y-auto">
          {logs.length === 0 ? (
            <div className="text-center p-8 text-gray-500 flex flex-col items-center">
              <Activity className="w-12 h-12 text-gray-300 dark:text-slate-700 mb-4" />
              <p>No recent security events.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {logs.map(log => (
                <div key={log.id} className="p-4 bg-slate-50 dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-xl flex items-start gap-4">
                  <div className={`mt-0.5 w-2 h-2 rounded-full ${
                    log.status === 'SENT' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-[#111827] dark:text-[#F8FAFC]">{log.subject}</h4>
                      <span className="text-xs text-gray-500 font-mono">{log.timestamp}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-[#CBD5E1]">
                      Failed Attempts: {log.failedAttempts} | IP: {log.ipAddress} | Location: {log.location}
                    </p>
                    <p className="text-[10px] text-gray-400 font-mono pt-1">Target: {log.attemptedEmail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="pt-4 mt-2 text-[11px] text-gray-500 dark:text-[#94A3B8] border-t border-[#E5E7EB] dark:border-[#334155] flex items-center justify-between">
            <span>Acrely WMS Security Operations Center (Simulation)</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Close</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
