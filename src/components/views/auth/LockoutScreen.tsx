import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

interface LockoutScreenProps {
  lockoutUntil: number;
  onExpired: () => void;
}

export const LockoutScreen: React.FC<LockoutScreenProps> = ({ lockoutUntil, onExpired }) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((lockoutUntil - now) / 1000));
      setTimeLeft(diff);
      if (diff === 0) {
        onExpired();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [lockoutUntil, onExpired]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6 py-4">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl shadow-sm ring-4 ring-red-50 dark:ring-red-950/20">
        <Lock className="w-8 h-8 stroke-[2]" />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Account temporarily locked
        </h2>
        <p className="text-sm text-gray-500 dark:text-[#94A3B8] max-w-xs mx-auto leading-relaxed">
          For your security, this demo account has been temporarily locked after multiple failed login attempts.
        </p>
      </div>

      <div className="pt-4 pb-2">
        <div className="text-xs font-semibold text-gray-400 dark:text-[#64748B] uppercase tracking-wider mb-2">
          Try again in
        </div>
        <div className="text-4xl font-mono font-bold text-gray-800 dark:text-gray-200 tabular-nums">
          {formatTime(timeLeft)}
        </div>
      </div>
    </div>
  );
};
