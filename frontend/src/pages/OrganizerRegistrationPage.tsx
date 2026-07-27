import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Phone, Lock, MapPin, Upload, X, FileText,
  CheckCircle2, Loader2, AlertCircle, Eye, EyeOff, Image
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────────

interface FileState {
  file: File | null;
  preview: string | null;
  name: string | null;
  uploading: boolean;
  error: string | null;
}

interface FormData {
  mainName: string;
  mainPhone: string;
  pin: string;
  confirmPin: string;
  village: string;
  taluka: string;
  district: string;
}

interface FormErrors {
  mainName?: string;
  mainPhone?: string;
  pin?: string;
  confirmPin?: string;
  village?: string;
  taluka?: string;
  district?: string;
  qrImage?: string;
  pamphlet?: string;
}

// ── Constants ────────────────────────────────────────────────────────────────

const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const PAMPHLET_TYPES = [...IMAGE_TYPES, 'application/pdf'];
const MB = 1024 * 1024;

// ── Main Component ────────────────────────────────────────────────────────────

export const OrganizerRegistrationPage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>({
    mainName: '', mainPhone: '', pin: '', confirmPin: '',
    village: '', taluka: '', district: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const [qr, setQr] = useState<FileState>({ file: null, preview: null, name: null, uploading: false, error: null });
  const [pamphlet, setPamphlet] = useState<FileState>({ file: null, preview: null, name: null, uploading: false, error: null });

  const qrRef = useRef<HTMLInputElement>(null);
  const pamphletRef = useRef<HTMLInputElement>(null);

  // ── Field handlers ─────────────────────────────────────────────────────────

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // ── File handlers ──────────────────────────────────────────────────────────

  const handleQrChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!IMAGE_TYPES.includes(file.type)) {
      setQr(prev => ({ ...prev, error: 'Only JPG, JPEG, or PNG files are accepted' }));
      return;
    }
    if (file.size > 5 * MB) {
      setQr(prev => ({ ...prev, error: 'File must be under 5 MB' }));
      return;
    }

    const preview = URL.createObjectURL(file);
    setQr({ file, preview, name: file.name, uploading: false, error: null });
    setErrors(prev => ({ ...prev, qrImage: undefined }));
  }, []);

  const handlePamphletChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!PAMPHLET_TYPES.includes(file.type)) {
      setPamphlet(prev => ({ ...prev, error: 'Only JPG, JPEG, PNG, or PDF files are accepted' }));
      return;
    }
    if (file.size > 10 * MB) {
      setPamphlet(prev => ({ ...prev, error: 'File must be under 10 MB' }));
      return;
    }

    const isPdf = file.type === 'application/pdf';
    const preview = isPdf ? null : URL.createObjectURL(file);
    setPamphlet({ file, preview, name: file.name, uploading: false, error: null });
    setErrors(prev => ({ ...prev, pamphlet: undefined }));
  }, []);

  const removeQr = () => {
    if (qr.preview) URL.revokeObjectURL(qr.preview);
    setQr({ file: null, preview: null, name: null, uploading: false, error: null });
    if (qrRef.current) qrRef.current.value = '';
  };

  const removePamphlet = () => {
    if (pamphlet.preview) URL.revokeObjectURL(pamphlet.preview);
    setPamphlet({ file: null, preview: null, name: null, uploading: false, error: null });
    if (pamphletRef.current) pamphletRef.current.value = '';
  };

  // ── Validation ─────────────────────────────────────────────────────────────

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.mainName.trim()) newErrors.mainName = 'Organizer name is required';
    else if (form.mainName.trim().length < 2) newErrors.mainName = 'Name must be at least 2 characters';

    if (!form.mainPhone) newErrors.mainPhone = 'Mobile number is required';
    else if (!/^[6-9]\d{9}$/.test(form.mainPhone)) newErrors.mainPhone = 'Enter a valid 10-digit Indian mobile number';

    if (!form.pin) newErrors.pin = 'PIN is required';
    else if (!/^\d{4}$/.test(form.pin)) newErrors.pin = 'PIN must be exactly 4 digits';

    if (!form.confirmPin) newErrors.confirmPin = 'Please confirm your PIN';
    else if (form.pin !== form.confirmPin) newErrors.confirmPin = 'PINs do not match';

    if (!form.village.trim()) newErrors.village = 'Village is required';
    if (!form.taluka.trim()) newErrors.taluka = 'Taluka is required';
    if (!form.district.trim()) newErrors.district = 'District is required';

    if (!qr.file) newErrors.qrImage = 'Payment QR image is required';
    if (!pamphlet.file) newErrors.pamphlet = 'Event pamphlet is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setIsSubmitting(true);
    setQr(prev => ({ ...prev, uploading: true }));
    setPamphlet(prev => ({ ...prev, uploading: true }));

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const formData = new FormData();
      formData.append('mainName', form.mainName.trim());
      formData.append('mainPhone', form.mainPhone);
      formData.append('pin', form.pin);
      formData.append('confirmPin', form.confirmPin);
      formData.append('village', form.village.trim());
      formData.append('taluka', form.taluka.trim());
      formData.append('district', form.district.trim());
      formData.append('qrImage', qr.file!);
      formData.append('pamphlet', pamphlet.file!);

      const response = await fetch(`${API_BASE}/api/organizer/register`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors?.length) {
          const fieldErrors: FormErrors = {};
          data.errors.forEach((e: { field: string; message: string }) => {
            (fieldErrors as any)[e.field] = e.message;
          });
          setErrors(fieldErrors);
        } else {
          throw new Error(data.message || 'Registration failed. Please try again.');
        }
        return;
      }

      setIsSuccess(true);
    } catch (err: any) {
      setServerError(err.message || 'Unable to connect to the server. Please try again.');
    } finally {
      setIsSubmitting(false);
      setQr(prev => ({ ...prev, uploading: false }));
      setPamphlet(prev => ({ ...prev, uploading: false }));
    }
  };

  const isUploading = qr.uploading || pamphlet.uploading || isSubmitting;

  // ── Success Screen ─────────────────────────────────────────────────────────

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50/30 flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-100 p-8 shadow-xl text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-5 bg-green-50 rounded-full border border-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Registration Submitted!</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your registration has been submitted successfully.
              <br />
              <strong className="text-gray-700">Please wait for Super Admin approval.</strong>
            </p>
            <p className="text-xs text-gray-400">
              You will be notified once your account has been reviewed.
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold text-sm transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ── Registration Form ──────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50/30 font-sans">
      {/* Top Header Bar */}
      <div className="bg-gray-900 text-white py-4 px-6 shadow-lg">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <div className="p-2 bg-amber-500/20 rounded-xl">
            <User className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h1 className="font-black text-base tracking-tight">Organizer Registration</h1>
            <p className="text-xs text-gray-400">Maharashtra Bullock Cart Race Portal</p>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-2xl mx-auto p-4 sm:p-6 py-8 space-y-6">

        {/* Server Error */}
        {serverError && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-2xl text-sm font-medium flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ── Section 1: Basic Information ─────────────────────────────── */}
          <SectionCard title="Basic Information" icon={<User className="h-4 w-4" />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Organizer Name"
                required
                error={errors.mainName}
                className="sm:col-span-2"
              >
                <FieldInput
                  name="mainName"
                  placeholder="Full name of the organizer"
                  value={form.mainName}
                  onChange={handleChange}
                  disabled={isUploading}
                  icon={<User className="h-4 w-4 text-gray-400" />}
                  hasError={!!errors.mainName}
                />
              </FormField>

              <FormField label="Mobile Number" required error={errors.mainPhone}>
                <FieldInput
                  name="mainPhone"
                  placeholder="10-digit mobile number"
                  value={form.mainPhone}
                  onChange={handleChange}
                  disabled={isUploading}
                  maxLength={10}
                  icon={<Phone className="h-4 w-4 text-gray-400" />}
                  hasError={!!errors.mainPhone}
                />
              </FormField>
            </div>
          </SectionCard>

          {/* ── Section 2: Security PIN ──────────────────────────────────── */}
          <SectionCard title="Security PIN" icon={<Lock className="h-4 w-4" />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="4-Digit PIN" required error={errors.pin}>
                <div className="relative">
                  <input
                    name="pin"
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="••••"
                    value={form.pin}
                    onChange={handleChange}
                    disabled={isUploading}
                    className={inputClass(!!errors.pin) + ' pr-11'}
                  />
                  <button type="button" onClick={() => setShowPin(!showPin)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </FormField>

              <FormField label="Confirm PIN" required error={errors.confirmPin}>
                <div className="relative">
                  <input
                    name="confirmPin"
                    type={showConfirmPin ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="••••"
                    value={form.confirmPin}
                    onChange={handleChange}
                    disabled={isUploading}
                    className={inputClass(!!errors.confirmPin) + ' pr-11'}
                  />
                  <button type="button" onClick={() => setShowConfirmPin(!showConfirmPin)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showConfirmPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </FormField>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Use this PIN to log in as an organizer. Keep it secure and memorable.
            </p>
          </SectionCard>

          {/* ── Section 3: Location ──────────────────────────────────────── */}
          <SectionCard title="Location" icon={<MapPin className="h-4 w-4" />}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField label="Village" required error={errors.village}>
                <FieldInput
                  name="village"
                  placeholder="Village name"
                  value={form.village}
                  onChange={handleChange}
                  disabled={isUploading}
                  hasError={!!errors.village}
                />
              </FormField>
              <FormField label="Taluka" required error={errors.taluka}>
                <FieldInput
                  name="taluka"
                  placeholder="Taluka name"
                  value={form.taluka}
                  onChange={handleChange}
                  disabled={isUploading}
                  hasError={!!errors.taluka}
                />
              </FormField>
              <FormField label="District" required error={errors.district}>
                <FieldInput
                  name="district"
                  placeholder="District name"
                  value={form.district}
                  onChange={handleChange}
                  disabled={isUploading}
                  hasError={!!errors.district}
                />
              </FormField>
            </div>
          </SectionCard>

          {/* ── Section 4: File Uploads ──────────────────────────────────── */}
          <SectionCard title="Document Uploads" icon={<Upload className="h-4 w-4" />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* QR Image Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  Payment QR Image <span className="text-red-500">*</span>
                  <span className="ml-auto text-gray-400 font-normal">JPG/PNG · Max 5MB</span>
                </label>
                <input ref={qrRef} type="file" accept=".jpg,.jpeg,.png" className="hidden"
                  onChange={handleQrChange} disabled={isUploading} />

                {!qr.file ? (
                  <button type="button" onClick={() => qrRef.current?.click()} disabled={isUploading}
                    className={`w-full h-36 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer
                      ${errors.qrImage ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-amber-400 hover:bg-amber-50/30 bg-gray-50'}`}>
                    <Image className="h-7 w-7 text-gray-300" />
                    <span className="text-xs font-semibold text-gray-400">Click to upload QR image</span>
                  </button>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
                    {qr.uploading && (
                      <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-2xl">
                        <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
                      </div>
                    )}
                    <img src={qr.preview!} alt="QR Preview"
                      className="w-full h-36 object-contain p-2" />
                    <button type="button" onClick={removeQr}
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-md">
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="px-3 py-2 bg-white border-t border-gray-100">
                      <p className="text-xs text-gray-500 truncate">{qr.name}</p>
                    </div>
                  </div>
                )}
                {(qr.error || errors.qrImage) && (
                  <p className="text-xs text-red-600 font-medium">{qr.error || errors.qrImage}</p>
                )}
              </div>

              {/* Pamphlet Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  Event Pamphlet <span className="text-red-500">*</span>
                  <span className="ml-auto text-gray-400 font-normal">JPG/PNG/PDF · Max 10MB</span>
                </label>
                <input ref={pamphletRef} type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden"
                  onChange={handlePamphletChange} disabled={isUploading} />

                {!pamphlet.file ? (
                  <button type="button" onClick={() => pamphletRef.current?.click()} disabled={isUploading}
                    className={`w-full h-36 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer
                      ${errors.pamphlet ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-amber-400 hover:bg-amber-50/30 bg-gray-50'}`}>
                    <FileText className="h-7 w-7 text-gray-300" />
                    <span className="text-xs font-semibold text-gray-400">Click to upload pamphlet</span>
                  </button>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
                    {pamphlet.uploading && (
                      <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-2xl">
                        <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
                      </div>
                    )}
                    {pamphlet.preview ? (
                      <img src={pamphlet.preview} alt="Pamphlet Preview"
                        className="w-full h-36 object-contain p-2" />
                    ) : (
                      <div className="h-36 flex flex-col items-center justify-center gap-2">
                        <FileText className="h-10 w-10 text-amber-400" />
                        <span className="text-xs font-semibold text-gray-500">PDF Document</span>
                      </div>
                    )}
                    <button type="button" onClick={removePamphlet}
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-md">
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="px-3 py-2 bg-white border-t border-gray-100">
                      <p className="text-xs text-gray-500 truncate">{pamphlet.name}</p>
                    </div>
                  </div>
                )}
                {(pamphlet.error || errors.pamphlet) && (
                  <p className="text-xs text-red-600 font-medium">{pamphlet.error || errors.pamphlet}</p>
                )}
              </div>
            </div>
          </SectionCard>

          {/* ── Submit Button ────────────────────────────────────────────── */}
          <button
            type="submit"
            disabled={isUploading}
            className="w-full bg-gray-900 hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-black text-sm tracking-wide shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading & Submitting...
              </>
            ) : (
              'Submit Registration'
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

// ── Sub-components ─────────────────────────────────────────────────────────────

const SectionCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-3.5 bg-gray-50 border-b border-gray-100">
      <span className="text-amber-500">{icon}</span>
      <h2 className="text-xs font-black text-gray-700 uppercase tracking-widest">{title}</h2>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const FormField: React.FC<{
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ label, required, error, className = '', children }) => (
  <div className={`space-y-1.5 ${className}`}>
    <label className="text-xs font-semibold text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
  </div>
);

const inputClass = (hasError: boolean) =>
  `w-full px-4 py-3 border rounded-xl outline-none transition-all text-sm font-medium placeholder:text-gray-300 ${
    hasError
      ? 'border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-200'
      : 'border-gray-200 focus:border-amber-400 focus:ring-1 focus:ring-amber-200'
  }`;

const FieldInput: React.FC<{
  name: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  maxLength?: number;
  icon?: React.ReactNode;
  hasError?: boolean;
}> = ({ name, placeholder, value, onChange, disabled, maxLength, icon, hasError = false }) => (
  <div className="relative">
    {icon && (
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">{icon}</span>
    )}
    <input
      name={name}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      maxLength={maxLength}
      className={inputClass(hasError) + (icon ? ' pl-10' : '')}
    />
  </div>
);

export default OrganizerRegistrationPage;
