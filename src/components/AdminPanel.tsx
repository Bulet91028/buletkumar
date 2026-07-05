import React, { useState, useEffect } from 'react';
import { ViewType, UserProfile } from '../types';
import { Settings, Shield, ToggleLeft, ToggleRight, Plus, X, Save, AlertCircle, Users, CheckCircle, ArrowLeft } from 'lucide-react';

interface AdminPanelProps {
  setView: (view: ViewType) => void;
  currentUser: UserProfile | null;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ setView, currentUser }) => {
  const [globalPaywall, setGlobalPaywall] = useState(true);
  const [bypassEmails, setBypassEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [recipientUpiId, setRecipientUpiId] = useState('newmukeshmobile@ybl');
  const [recipientName, setRecipientName] = useState('Mukesh Kumar');
  const [customPaymentInstructions, setCustomPaymentInstructions] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Load current settings from backend on mount
  useEffect(() => {
    fetch('/api/payment-settings')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setGlobalPaywall(data.globalPaymentWallEnabled ?? true);
          setBypassEmails(data.bypassEmails ?? []);
          setRecipientUpiId(data.recipientUpiId ?? 'newmukeshmobile@ybl');
          setRecipientName(data.recipientName ?? 'Mukesh Kumar');
          setCustomPaymentInstructions(data.customPaymentInstructions ?? '');
        }
      })
      .catch((err) => {
        console.error('Error fetching admin settings:', err);
        setMessage({ type: 'error', text: 'Failed to load settings from server.' });
      });
  }, []);

  const handleAddEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = newEmail.trim().toLowerCase();
    if (!cleanEmail) return;
    if (bypassEmails.includes(cleanEmail)) {
      setMessage({ type: 'error', text: 'This Gmail ID is already in the list.' });
      return;
    }
    setBypassEmails([...bypassEmails, cleanEmail]);
    setNewEmail('');
    setMessage(null);
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    setBypassEmails(bypassEmails.filter((email) => email !== emailToRemove));
    setMessage(null);
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      const response = await fetch('/api/payment-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bypassEmails,
          globalPaymentWallEnabled: globalPaywall,
          recipientUpiId,
          recipientName,
          customPaymentInstructions,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to save settings');
      }

      setMessage({ type: 'success', text: 'Settings updated successfully and saved to settings.json!' });
      // Clear message after 4s
      setTimeout(() => setMessage(null), 4000);
    } catch (err: any) {
      console.error(err);
      setMessage({ type: 'error', text: err.message || 'Failed to communicate with settings server.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left">
      {/* Header Panel */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-rose-600" />
            <h1 className="font-serif font-bold text-2xl text-slate-800">Admin Control Panel</h1>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm">
            Configure paywall settings & whitelist specific Gmail IDs for free access.
          </p>
        </div>
        <button
          onClick={() => setView('dashboard')}
          className="flex items-center space-x-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Dashboard</span>
        </button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-2xl flex items-center space-x-3 text-xs sm:text-sm border ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
              : 'bg-rose-50 border-rose-100 text-rose-800'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Global Paywall Control */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center space-x-2 border-b border-gray-50 pb-3">
            <Settings className="h-5 w-5 text-rose-600" />
            <h2 className="font-serif font-bold text-lg text-slate-800">Global Settings</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-gray-50">
              <div className="space-y-1 max-w-[70%]">
                <h4 className="font-bold text-slate-800 text-sm">Global Payment Paywall</h4>
                <p className="text-gray-400 text-xs">
                  Toggle if payment/unlock is required for creating a 2nd biodata profile.
                </p>
              </div>
              <button
                onClick={() => setGlobalPaywall(!globalPaywall)}
                className="text-rose-600 focus:outline-none transition-transform cursor-pointer scale-125"
              >
                {globalPaywall ? (
                  <ToggleRight className="h-10 w-10 text-rose-600" />
                ) : (
                  <ToggleLeft className="h-10 w-10 text-gray-300" />
                )}
              </button>
            </div>

            <div className="p-4 bg-rose-50/30 rounded-2xl border border-rose-100/50 text-xs text-rose-900 leading-relaxed space-y-1">
              <h5 className="font-bold">Dual-Path Policy Active:</h5>
              <p>• <strong>Part 1 is Free:</strong> All registered members can make and download their 1st profile absolutely free.</p>
              <p>• <strong>Part 2 is Paid:</strong> Unlocking a 2nd or subsequent profile asks for a premium upgrade unless whitelisted.</p>
            </div>
          </div>
        </div>

        {/* Card 2: Whitelist Gmail IDs */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center space-x-2 border-b border-gray-50 pb-3">
            <Users className="h-5 w-5 text-rose-600" />
            <h2 className="font-serif font-bold text-lg text-slate-800">Gmail Payment Bypass</h2>
          </div>

          {/* Add Whitelisted Email Form */}
          <form onSubmit={handleAddEmail} className="flex gap-2">
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Enter customer's Gmail address..."
              className="flex-grow px-3 py-2 border border-gray-100 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer flex items-center space-x-1"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </form>

          {/* Email Tags list */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Whitelisted/Bypassed Emails ({bypassEmails.length})
            </h4>
            {bypassEmails.length === 0 ? (
              <p className="text-gray-400 text-xs italic py-4 text-center">No emails bypassed. All non-free users must pay.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 max-h-[180px] overflow-y-auto p-1 border border-gray-50 rounded-xl bg-slate-50/30">
                {bypassEmails.map((email) => (
                  <span
                    key={email}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-white border border-gray-150 rounded-full text-xs font-medium text-slate-700 shadow-sm"
                  >
                    <span>{email}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveEmail(email)}
                      className="text-gray-400 hover:text-red-500 rounded-full focus:outline-none"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card 3: UPI Account Settings (Direct payment to owner) */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex items-center space-x-2 border-b border-gray-50 pb-3">
          <Settings className="h-5 w-5 text-amber-500" />
          <div>
            <h2 className="font-serif font-bold text-lg text-slate-800">
              UPI Account Settings (पैसा सीधे आपके अकाउंट में आएगा)
            </h2>
            <p className="text-xs text-gray-400">
              Set your UPI details. When a customer upgrades, they pay directly to your account!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Your UPI ID (या QR कोड का UPI ID)
            </label>
            <input
              type="text"
              value={recipientUpiId}
              onChange={(e) => setRecipientUpiId(e.target.value)}
              placeholder="e.g., newmukeshmobile@ybl, yourname@paytm"
              className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
            />
            <span className="text-[10px] text-gray-400 block">
              Enter your correct GPay, PhonePe, or Paytm UPI ID where customers should send money.
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Recipient Bank Account Name (नाम)
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g., Mukesh Kumar"
              className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
            />
            <span className="text-[10px] text-gray-400 block">
              Enter the official name registered with your UPI bank account.
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Custom Instructions to show Customers (हिंदी / English)
          </label>
          <textarea
            rows={3}
            value={customPaymentInstructions}
            onChange={(e) => setCustomPaymentInstructions(e.target.value)}
            placeholder="e.g., Scan the QR code to pay ₹99. Once paid, click 'Confirm' to unlock your Pro access!"
            className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
          />
          <span className="text-[10px] text-gray-400 block">
            Leave blank to use default beautiful standard instructions.
          </span>
        </div>

        {/* Live Preview of generated UPI QR Code */}
        <div className="p-4 bg-amber-50/40 rounded-2xl border border-amber-100 flex flex-col sm:flex-row items-center gap-4">
          <div className="bg-white p-2 rounded-xl shadow-sm shrink-0 border border-amber-200">
            <img 
              src={`https://chart.googleapis.com/chart?cht=qr&chs=120x120&chl=${encodeURIComponent(`upi://pay?pa=${recipientUpiId}&pn=${encodeURIComponent(recipientName)}&am=99&cu=INR&tn=Lifetime%20Pro%20Upgrade`)}`} 
              alt="UPI QR Preview"
              className="h-28 w-28 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-1 text-left">
            <h4 className="font-bold text-slate-800 text-xs">
              Instant Dynamic UPI Scan & Pay Live Preview (₹99)
            </h4>
            <p className="text-[11px] text-gray-500 leading-normal">
              This QR code is generated dynamically. When users scan this with GPay, Paytm, or PhonePe, it will show a payment request for <strong className="text-slate-800">₹99</strong> payable to <strong className="text-slate-800">{recipientName || 'Name'}</strong> at <strong className="text-slate-800">{recipientUpiId || 'UPI ID'}</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Save Bottom bar */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex justify-between items-center shadow-sm">
        <span className="text-xs text-gray-400 font-semibold">
          Active Session: Logged in as <strong className="text-slate-600">{currentUser?.email}</strong>
        </span>
        <button
          onClick={handleSaveChanges}
          disabled={isSaving}
          className="flex items-center space-x-1.5 px-6 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl font-bold text-sm shadow-md shadow-rose-100 cursor-pointer disabled:opacity-50 transition-all"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? 'Saving changes...' : 'Save and Deploy Settings'}</span>
        </button>
      </div>
    </div>
  );
};
