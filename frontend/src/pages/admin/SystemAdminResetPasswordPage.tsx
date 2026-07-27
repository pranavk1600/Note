import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Shield, Eye, EyeOff, Loader2, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

type PageState = 'verifying' | 'ready' | 'submitting' | 'success' | 'invalid';

export const SystemAdminResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [pageState, setPageState] = useState<PageState>('verifying');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');

  const token = searchParams.get('token') || '';
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // ── Verify token on mount ────────────────────────────────────────────────
  useEffect(() => {
    if (!token) {
      setPageState('invalid');
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(
          `${API_BASE}/api/admin/verify-reset-token?token=${encodeURIComponent(token)}`
        );
        if (response.ok) {
          setPageState('ready');
        } else {
          setPageState('invalid');
        }
      } catch {
        setPageState('invalid');
      }
    };

    verifyToken();
  }, [token]);

  // ── Client-side validation ───────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    } else if (!/[A-Z]/.test(newPassword)) {
      newErrors.newPassword = 'Password must contain at least one uppercase letter';
    } else if (!/[0-9]/.test(newPassword)) {
      newErrors.newPassword = 'Password must contain at least one number';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit handler ────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setPageState('submitting');
    setServerError('');

    try {
      const response = await fetch(`${API_BASE}/api/admin/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword, confirmPassword })
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle field-level validation errors from server
        if (data.errors?.length) {
          const fieldErrors: Record<string, string> = {};
          data.errors.forEach((e: { field: string; message: string }) => {
            fieldErrors[e.field] = e.message;
          });
          setErrors(fieldErrors);
          setPageState('ready');
        } else {
          throw new Error(data.message || 'Failed to reset password. Please try again.');
        }
        return;
      }

      setPageState('success');
      // Auto-redirect to login after 3 seconds
      setTimeout(() => navigate('/system/admin/login'), 3000);
    } catch (err: any) {
      setServerError(err.message || 'Unable to connect to the server. Please try again.');
      setPageState('ready');
    }
  };

  // ── Invalid / Expired Token Screen ─────────────────────────────────────────
  if (pageState === 'invalid') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans select-none">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-6 text-center">
          <div className="flex justify-center">
            <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-black text-dark tracking-tight">Link Expired or Invalid</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              This password reset link is invalid or has already expired.
              Reset links are only valid for <strong>15 minutes</strong>.
            </p>
          </div>
          <Link
            to="/system/admin/forgot-password"
            className="inline-block w-full bg-[#111827] hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm text-center transition-all"
          >
            Request a New Reset Link
          </Link>
        </div>
      </div>
    );
  }

  // ── Verifying Screen ─────────────────────────────────────────────────────
  if (pageState === 'verifying') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans select-none">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-150 p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400 mx-auto" />
          <p className="text-sm text-gray-500 font-semibold">Verifying reset link...</p>
        </div>
      </div>
    );
  }

  // ── Success Screen ────────────────────────────────────────────────────────
  if (pageState === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans select-none">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-6 text-center">
          <div className="flex justify-center">
            <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-black text-dark tracking-tight">Password Reset Successful</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your password has been updated. You can now log in with your new password.
            </p>
            <p className="text-xs text-gray-400">Redirecting to login in 3 seconds...</p>
          </div>
          <Link
            to="/system/admin/login"
            className="inline-block w-full bg-[#111827] hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm text-center transition-all"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // ── Reset Form ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans select-none">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100/50">
            <Shield className="h-7 w-7 text-[#D97706]" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-black text-dark tracking-tight">Reset Password</h1>
            <p className="text-xs text-gray-500 font-semibold">
              Enter and confirm your new Super Admin password below.
            </p>
          </div>
        </div>

        {/* Server Error */}
        {serverError && (
          <div className="bg-red-50 border border-red-100 text-red-800 p-3.5 rounded-2xl text-xs font-semibold flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* New Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-700">New Password *</label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                placeholder="Min 8 characters, 1 uppercase, 1 number"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={`w-full pl-4 pr-11 py-3 border rounded-xl outline-none transition-all text-sm font-medium ${
                  errors.newPassword
                    ? 'border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-300'
                    : 'border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
                disabled={pageState === 'submitting'}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.newPassword && (
              <p className="text-xs text-red-600 font-medium">{errors.newPassword}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-700">Confirm Password *</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full pl-4 pr-11 py-3 border rounded-xl outline-none transition-all text-sm font-medium ${
                  errors.confirmPassword
                    ? 'border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-300'
                    : 'border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
                disabled={pageState === 'submitting'}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 font-medium">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={pageState === 'submitting'}
            className="w-full bg-[#111827] hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            {pageState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Resetting Password...
              </>
            ) : (
              'Reset Password'
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
export default SystemAdminResetPasswordPage;
