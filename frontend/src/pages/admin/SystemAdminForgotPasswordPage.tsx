import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';

type PageState = 'idle' | 'loading' | 'success' | 'error';

export const SystemAdminForgotPasswordPage: React.FC = () => {
  const [pageState, setPageState] = useState<PageState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSendLink = async () => {
    setPageState('loading');
    setErrorMessage('');

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const response = await fetch(`${API_BASE}/api/admin/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}) // No body needed — backend finds the single Super Admin
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to send the reset link. Please try again.');
      }

      setPageState('success');
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to connect to the server. Please try again.');
      setPageState('error');
    }
  };

  // ── Success Screen ──────────────────────────────────────────────────────────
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
            <h1 className="text-xl font-black text-dark tracking-tight">Reset Link Sent</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              A password reset link has been sent to the registered Super Admin email address.
              The link will expire in <strong>15 minutes</strong>.
            </p>
            <p className="text-xs text-gray-400 pt-1">
              If you did not receive the email, please check your spam folder.
            </p>
          </div>
          <Link
            to="/system/admin/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-dark transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  // ── Main Screen ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans select-none">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100/50">
            <Shield className="h-7 w-7 text-[#D97706]" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-black text-dark tracking-tight">Forgot Password</h1>
            <p className="text-xs text-gray-500 font-semibold">
              Click below to send a password reset link to the registered Super Admin account.
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
          <Mail className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 font-medium leading-relaxed">
            A secure reset link will be sent to the registered Super Admin email address.
            The link expires in <strong>15 minutes</strong> and can only be used once.
          </p>
        </div>

        {/* Error Message */}
        {pageState === 'error' && (
          <div className="bg-red-50 border border-red-100 text-red-800 p-3.5 rounded-2xl text-xs font-semibold">
            {errorMessage}
          </div>
        )}

        {/* Action Button */}
        <button
          type="button"
          onClick={handleSendLink}
          disabled={pageState === 'loading'}
          className="w-full bg-[#111827] hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
        >
          {pageState === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Reset Link...
            </>
          ) : (
            <>
              <Mail className="h-4 w-4" />
              Send Password Reset Link
            </>
          )}
        </button>

        {/* Back Link */}
        <div className="text-center">
          <Link
            to="/system/admin/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
};
export default SystemAdminForgotPasswordPage;
