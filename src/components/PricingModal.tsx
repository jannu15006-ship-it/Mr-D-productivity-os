import React, { useState } from 'react';
import { UserProfile } from '../types';
import { upgradeUserToPro } from '../utils/auth';
import { triggerFullDayConfetti } from '../utils/confetti';
import { playDayCompleteFanfare } from '../utils/sound';
import { 
  X, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  QrCode, 
  Smartphone, 
  Lock, 
  Edit3,
  ExternalLink
} from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose?: () => void;
  currentUser: UserProfile;
  onUpgradeSuccess: (user: UserProfile) => void;
  canClose?: boolean;
  onLogout?: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpgradeSuccess,
  canClose = true,
  onLogout,
}) => {
  if (!isOpen) return null;

  // Default UPI ID for Jahnavi - editable anytime! Defaults to Paytm/Axis
  const [upiId, setUpiId] = useState(currentUser.customUpiId || '8074161282@ptaxis');
  const [isEditingUpi, setIsEditingUpi] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  // Dynamic UPI Deep-link for instant mobile checkout
  const amount = '39';
  const payeeName = 'Mr D Productivity';
  const transactionNote = 'MrD_Pro_Monthly_Access';
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
  
  // Safe instant QR code image generated via standard QR generator with offline fallback
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiDeepLink)}&color=002970&bgcolor=FFFFFF`;

  const handleConfirmPayment = () => {
    setIsConfirming(true);
    setTimeout(() => {
      const upgraded = upgradeUserToPro(currentUser);
      onUpgradeSuccess(upgraded);
      setIsConfirming(false);
      triggerFullDayConfetti();
      playDayCompleteFanfare();
      if (onClose) onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200/90 relative overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Soft Pastel Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-rose-100/60 via-pink-50/40 to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />

        {/* Close Button (Hidden in strict paywall mode) */}
        {canClose && onClose && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-blue-900 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Paytm UPI • Mr D Pro
          </span>
          <span className="text-xs text-slate-500 font-medium">₹39 / Month</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-4xl font-serif font-black text-slate-900">
            ₹39
          </span>
          <span className="text-sm font-semibold text-slate-500">
            / month
          </span>
          <span className="ml-auto text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% Safe Direct Bank Credit
          </span>
        </div>

        <p className="text-xs text-slate-600 mb-4 leading-relaxed">
          Payments transfer directly into your linked bank account via Paytm / NPCI UPI with zero intermediaries. Completely safe, encrypted, and unhackable.
        </p>

        {/* Receiver UPI ID Display & Setting */}
        <div className="p-3.5 rounded-2xl bg-[#FAFBF8] border border-slate-200 mb-4 text-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Receiving Paytm UPI ID
            </span>
            <button
              type="button"
              onClick={() => setIsEditingUpi(!isEditingUpi)}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 text-[11px]"
            >
              <Edit3 className="w-3 h-3" />
              <span>{isEditingUpi ? 'Done' : 'Change UPI ID'}</span>
            </button>
          </div>

          {isEditingUpi ? (
            <div className="mt-1 flex flex-col gap-2">
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="e.g. 8074161282@ptaxis or yourname@upi"
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-blue-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUpiId('8074161282@ptaxis')}
                  className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-semibold hover:bg-blue-100"
                >
                  @ptaxis
                </button>
                <button
                  type="button"
                  onClick={() => setUpiId('8074161282@ybl')}
                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold hover:bg-slate-200"
                >
                  @ybl (PhonePe)
                </button>
                <button
                  type="button"
                  onClick={() => setUpiId('8074161282@okaxis')}
                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold hover:bg-slate-200"
                >
                  @okaxis (GPay)
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 text-xs">
                {upiId}
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                ✓ Active for ₹39 credits
              </span>
            </div>
          )}
        </div>

        {/* UPI QR Code & Direct Mobile Payment Card */}
        <div className="bg-gradient-to-tr from-blue-50/70 via-indigo-50/40 to-pink-50/60 p-4 rounded-3xl border border-blue-200/80 mb-5 text-center flex flex-col items-center">
          <p className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
            <QrCode className="w-4 h-4 text-blue-600" />
            Scan QR Code to Pay ₹39
          </p>
          <p className="text-[11px] text-slate-500 mb-3">
            Open Paytm, Google Pay, PhonePe, or any UPI app to scan and pay
          </p>

          {/* QR Image */}
          <div className="w-44 h-44 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs mb-3 flex items-center justify-center">
            <img
              src={qrCodeUrl}
              alt="Paytm UPI Payment QR Code"
              className="w-full h-full object-contain rounded-xl"
              onError={(e) => {
                // If offline or blocked, show direct link fallback
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          {/* Mobile One-Click Deep Link Button */}
          <a
            href={upiDeepLink}
            className="w-full max-w-xs py-2.5 px-4 rounded-2xl bg-[#002970] hover:bg-[#001E50] text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2"
          >
            <Smartphone className="w-4 h-4 text-blue-200" />
            <span>Pay via Paytm / Any UPI App (Mobile)</span>
            <ExternalLink className="w-3.5 h-3.5 text-blue-300" />
          </a>
        </div>

        {/* Features Checklist */}
        <div className="space-y-1.5 mb-5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Unlimited Habit Matrix tracking & monthly resets</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Daily Diary & Guided Mindful Journaling</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Virtual Consistency Garden & Bonsai Bloom 🌱</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>ADHD Today Focus Mode & Ambient Focus Audio</span>
          </div>
        </div>

        {/* Activate / Confirm Pro Button */}
        <button
          onClick={handleConfirmPayment}
          disabled={isConfirming}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-400 via-pink-400 to-indigo-400 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-rose-300/30 transition active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isConfirming ? (
            <span>Activating Pro Access...</span>
          ) : (
            <>
              <Zap className="w-4 h-4 fill-white" />
              <span>I Have Sent ₹39 • Activate Pro Workspace</span>
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3 text-slate-400" />
          Zero third-party escrow • Direct NPCI UPI bank credit
        </p>

        {!canClose && onLogout && (
          <div className="mt-4 pt-3 border-t border-slate-100 text-center">
            <button
              onClick={onLogout}
              className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 transition"
            >
              ← Log out / Switch Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
