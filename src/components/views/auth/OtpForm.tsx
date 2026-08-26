import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ShieldCheck, Mail, ArrowLeft } from 'lucide-react';
import { securityEngine } from '../../../utils/securityManager';

interface OtpFormProps {
  email: string;
  onSuccess: () => void;
  onBack: () => void;
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
}

export const OtpForm: React.FC<OtpFormProps> = ({ email, onSuccess, onBack, onShowToast }) => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Initial OTP request
    handleResend(true);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldown > 0) {
      timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async (isInitial = false) => {
    if (cooldown > 0 && !isInitial) return;
    setError(null);
    try {
      await securityEngine.requestOtp(email);
      setCooldown(30);
      if (!isInitial) {
        onShowToast?.('Verification code sent', 'success');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to send code');
    }
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'Enter') {
      if (otp.every(v => v !== '')) {
        handleSubmit(e);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    pastedData.forEach((char, i) => {
      if (/^\d$/.test(char) && i < 6) {
        newOtp[i] = char;
      }
    });
    setOtp(newOtp);
    const lastFilledIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits.');
      return;
    }

    setIsVerifying(true);
    setError(null);
    try {
      const res = await securityEngine.verifyOtp(email, code);
      if (res.success) {
        onShowToast?.('Account verified successfully', 'success');
        onSuccess();
      } else {
        setError(res.error || 'Verification failed');
      }
    } catch (err) {
      setError('An error occurred during verification');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-sm mb-2 ring-4 ring-emerald-50 dark:ring-emerald-950/20">
          <ShieldCheck className="w-7 h-7 stroke-[2.2]" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Additional verification required
        </h2>
        <p className="text-sm text-gray-500 dark:text-[#94A3B8] font-medium leading-relaxed">
          We need to verify that you own this account before access can be restored. We've sent a code to <strong className="text-gray-700 dark:text-gray-300">{email}</strong>
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium text-center">
          {error}
        </div>
      )}

      <div className="flex justify-between gap-2 sm:gap-3 py-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={el => inputRefs.current[index] = el}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#334155] text-[#111827] dark:text-[#F8FAFC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:border-[#2563EB] transition-colors"
            required
            aria-label={`Digit ${index + 1}`}
          />
        ))}
      </div>

      <div className="flex flex-col gap-4 pt-4">
        <button
          type="submit"
          disabled={isVerifying || otp.some(d => !d)}
          className="w-full bg-[#2563EB] hover:bg-[#3B82F6] active:bg-[#1d4ed8] text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isVerifying ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Verifying...</span>
            </>
          ) : (
            <span>Verify Code</span>
          )}
        </button>

        <div className="flex flex-col items-center gap-3">
          <div className="text-xs text-gray-500 dark:text-[#94A3B8]">
            Didn't receive the code?{' '}
            <button
              type="button"
              onClick={() => handleResend(false)}
              disabled={cooldown > 0}
              className="font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:underline disabled:opacity-50 disabled:no-underline"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
            </button>
          </div>
          
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-gray-500 dark:text-[#94A3B8] hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to login
          </button>
        </div>
      </div>
    </form>
  );
};
