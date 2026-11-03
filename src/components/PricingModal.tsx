import React, { useState } from 'react';
import { UserProfile } from '../types';
import { upgradeUserToPro } from '../utils/auth';
import { triggerFullDayConfetti } from '../utils/confetti';
import { playDayCompleteFanfare } from '../utils/sound';
import { X, Check, Sparkles, Shield, Zap, CreditCard, QrCode } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpgradeSuccess: (user: UserProfile) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpgradeSuccess,
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('user@upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const upgraded = upgradeUserToPro(currentUser);
      onUpgradeSuccess(upgraded);
      setIsProcessing(false);
      triggerFullDayConfetti();
      playDayCompleteFanfare();
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200/90 relative overflow-hidden">
        {/* Soft Pastel Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-rose-100/60 via-pink-50/40 to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Mr D Pro Plan
          </span>
          <span className="text-xs text-slate-500 font-medium">Billed Monthly</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-4xl font-serif font-black text-slate-900">
            ₹20
          </span>
          <span className="text-sm font-semibold text-slate-500">
            / month
          </span>
          <span className="ml-auto text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Best Value (₹0.66 / day)
          </span>
        </div>

        <p className="text-xs text-slate-600 mb-5 leading-relaxed">
          Upgrade your daily consistency. Less than the cost of a cup of chai for an entire month of peak productivity, AI coaching, and ADHD focus.
        </p>

        {/* Feature List */}
        <div className="space-y-2 mb-6 bg-slate-50/70 p-4 rounded-2xl border border-slate-100 text-xs text-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span><strong>Unlimited Custom Habits:</strong> Add, categorize, and track daily goals.</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span><strong>Continuous Trajectory Wave:</strong> High-resolution SVG analytics.</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span><strong>ADHD Today Focus Mode:</strong> Single-day zero-distraction view.</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span><strong>Mr D AI Behavioral Coach:</strong> Actionable habit-stacking advice.</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span><strong>Excel & Google Sheets Export:</strong> 1-click CSV and JSON backups.</span>
          </div>
        </div>

        {/* Payment Simulation Form */}
        <form onSubmit={handlePay} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Select Payment Method
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={`p-2.5 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                paymentMethod === 'upi'
                  ? 'border-rose-400 bg-rose-50/50 text-rose-800 shadow-2xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>UPI / QR / GPay</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`p-2.5 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                paymentMethod === 'card'
                  ? 'border-rose-400 bg-rose-50/50 text-rose-800 shadow-2xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Card / NetBanking</span>
            </button>
          </div>

          {paymentMethod === 'upi' ? (
            <div>
              <input
                type="text"
                placeholder="yourname@okhdfcbank / paytm"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
                required
              />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Card Number"
                defaultValue="4242 •••• •••• 4242"
                className="col-span-2 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-800"
              />
              <input
                type="text"
                placeholder="MM/YY"
                defaultValue="12/28"
                className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-center"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-400 via-pink-400 to-indigo-400 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-rose-300/30 transition active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Activating ₹20 Pro Membership...</span>
            ) : (
              <>
                <Zap className="w-4 h-4 fill-white" />
                <span>Pay ₹20 & Start Pro Access</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-3 text-center text-[10px] text-slate-400">
          🔒 Secure 256-bit encrypted simulated checkout • Cancel anytime with 1 click
        </p>
      </div>
    </div>
  );
};
