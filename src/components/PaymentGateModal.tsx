import React, { useState, useEffect } from 'react';
import { CreditCard, CheckCircle2, ShieldAlert, Sparkles, Loader2, Award, Zap, QrCode, Copy, Check } from 'lucide-react';

interface PaymentGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  userEmail?: string;
  isBypassed?: boolean;
}

export const PaymentGateModal: React.FC<PaymentGateModalProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
  userEmail,
  isBypassed = false,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Custom UPI destination details fetched from admin settings
  const [recipientUpiId, setRecipientUpiId] = useState('newmukeshmobile@ybl');
  const [recipientName, setRecipientName] = useState('Mukesh Kumar');
  const [customInstructions, setCustomInstructions] = useState('');
  
  // Optional customer payment proof fields
  const [payerUpiOrName, setPayerUpiOrName] = useState('');
  const [payerUtr, setPayerUtr] = useState('');
  
  // Copy state feedback
  const [copied, setCopied] = useState(false);

  // Fetch configured UPI settings from server when modal is opened
  useEffect(() => {
    if (isOpen) {
      fetch('/api/payment-settings')
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            setRecipientUpiId(data.recipientUpiId || 'newmukeshmobile@ybl');
            setRecipientName(data.recipientName || 'Mukesh Kumar');
            setCustomInstructions(data.customPaymentInstructions || '');
          }
        })
        .catch((err) => {
          console.error('Error fetching payment settings in modal:', err);
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyUpiId = () => {
    navigator.clipboard.writeText(recipientUpiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        onPaymentSuccess();
        setSuccess(false);
        onClose();
      }, 2000);
    }, 2500);
  };

  // Dynamic UPI URL for Scan & Pay (GPay, PhonePe, Paytm automatically pre-fill amount and recipient name!)
  const upiUrl = `upi://pay?pa=${recipientUpiId}&pn=${encodeURIComponent(recipientName)}&am=99&cu=INR&tn=Lifetime%20Pro%20Upgrade`;
  const qrCodeUrl = `https://chart.googleapis.com/chart?cht=qr&chs=250x250&chl=${encodeURIComponent(upiUrl)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-rose-50 overflow-hidden relative text-left flex flex-col max-h-[90vh]">
        {/* Decorative Top Accent */}
        <div className="h-2 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 shrink-0"></div>

        {success ? (
          <div className="p-8 text-center space-y-4 flex flex-col items-center overflow-y-auto max-h-[85vh]">
            <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full animate-bounce">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h2 className="font-serif font-bold text-2xl text-slate-800">Payment Confirmed!</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Thank you! Your <strong>Lifetime Pro Plan</strong> is now fully unlocked. Enjoy unlimited premium templates, high-res prints, and advanced AI features.
            </p>
            <div className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Updating your profile status...
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5">
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 border border-amber-100 rounded-full text-xs font-bold text-amber-700">
                <Sparkles className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>Lifetime Pro Access (लाइफटाइम प्रो)</span>
              </div>
              <h3 className="font-serif font-bold text-2xl text-slate-800">Unlock Pro Features</h3>
              <p className="text-gray-400 text-xs">
                Part 1 is Free. Subsequent profiles require a 1-time Pro Upgrade.
              </p>
            </div>

            {/* Price Selection */}
            <div className="flex items-center justify-between p-4 bg-slate-50 border border-gray-100 rounded-2xl">
              <div>
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">One-time payment</span>
                <span className="font-serif font-bold text-xl text-slate-800">₹99 <span className="text-xs text-gray-400 font-sans line-through font-normal">₹299</span></span>
              </div>
              <div className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
                <Award className="h-3.5 w-3.5" />
                <span>66% OFF</span>
              </div>
            </div>

            {/* Payment Methods Choice */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Select Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-3 border rounded-2xl text-xs sm:text-sm font-bold flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-rose-500 bg-rose-50/30 text-rose-700 ring-2 ring-rose-200'
                      : 'border-gray-100 hover:bg-slate-50 text-gray-600'
                  }`}
                >
                  <QrCode className="h-5 w-5 text-rose-500" />
                  <span>UPI Scan & Pay</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-3 border rounded-2xl text-xs sm:text-sm font-bold flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-rose-500 bg-rose-50/30 text-rose-700 ring-2 ring-rose-200'
                      : 'border-gray-100 hover:bg-slate-50 text-gray-600'
                  }`}
                >
                  <CreditCard className="h-5 w-5" />
                  <span>Debit / Credit Card</span>
                </button>
              </div>

              {paymentMethod === 'upi' ? (
                <div className="space-y-4 border border-rose-100/50 bg-rose-50/10 rounded-2xl p-4">
                  {/* Dynamic QR Code */}
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                      Scan using GPay, Paytm, PhonePe, or BHIM
                    </p>
                    <div className="bg-white p-3 rounded-2xl shadow-md border border-rose-50 shrink-0">
                      <img
                        src={qrCodeUrl}
                        alt="UPI Payment QR Code"
                        className="h-44 w-44 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-xs bg-rose-100 text-rose-800 px-3 py-1 rounded-full font-bold">
                      Payable Amount: ₹99
                    </span>
                  </div>

                  {/* UPI Destination details */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-gray-100">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-semibold">ACCOUNT NAME</span>
                        <strong className="text-slate-800 text-xs">{recipientName}</strong>
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-gray-100">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-semibold">UPI ID (VPA)</span>
                        <strong className="text-slate-800 font-mono text-xs">{recipientUpiId}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpiId}
                        className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500 hover:text-slate-700 transition-all flex items-center space-x-1"
                        title="Copy UPI ID"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span className="text-[10px] font-bold">{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Custom Instructions */}
                  <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/50 text-slate-700 text-xs leading-relaxed">
                    <p className="font-semibold text-amber-900 mb-0.5">Instructions (निर्देश):</p>
                    <p className="text-slate-700">
                      {customInstructions || "Scan the QR code above or pay ₹99 to the UPI ID. Once the payment is done, click the 'Confirm Payment' button below to unlock Lifetime Pro instantly!"}
                    </p>
                  </div>

                  {/* Payer Verification details */}
                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                      Your Payment Details (Optional / सत्यापन के लिए)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={payerUpiOrName}
                        onChange={(e) => setPayerUpiOrName(e.target.value)}
                        placeholder="Your UPI ID / Name"
                        className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                      />
                      <input
                        type="text"
                        value={payerUtr}
                        onChange={(e) => setPayerUtr(e.target.value)}
                        placeholder="Ref No. / UTR / Order No."
                        className="w-full px-3 py-2 border border-gray-150 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2 p-4 bg-slate-50 border border-gray-100 rounded-2xl">
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="Card Number"
                    className="col-span-3 px-3 py-2 border border-gray-150 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                  />
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="MM/YY"
                    className="px-3 py-2 border border-gray-150 rounded-xl text-xs focus:outline-none focus:border-rose-500 text-center"
                  />
                  <input
                    type="password"
                    maxLength={3}
                    placeholder="CVV"
                    className="px-3 py-2 border border-gray-150 rounded-xl text-xs focus:outline-none focus:border-rose-500 text-center"
                  />
                  <span className="text-[10px] text-gray-400 self-center col-span-3 text-center mt-1">🔒 Secure 256-bit SSL</span>
                </div>
              )}
            </div>

            {/* Email Bypass Indicator */}
            {userEmail && (
              <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 flex items-start space-x-2 text-[11px] text-gray-500 leading-normal">
                <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  Logged in as <strong className="text-slate-700">{userEmail}</strong>. 
                  {isBypassed ? (
                    <span className="text-emerald-600 font-semibold block mt-0.5">✓ This Gmail ID is VIP whitelisted! You can bypass this payment.</span>
                  ) : (
                    <span className="block mt-0.5">Admin whitelists have bypass privilege. Contact your admin to request a bypass.</span>
                  )}
                </div>
              </div>
            )}

            {/* Actions Footer */}
            <div className="flex gap-2.5 pt-3 border-t border-gray-50 shrink-0">
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="w-1/3 py-3 border border-gray-150 text-gray-600 rounded-xl font-bold text-xs sm:text-sm cursor-pointer hover:bg-slate-50 transition-all text-center"
              >
                Cancel
              </button>
              
              {isBypassed ? (
                <button
                  type="button"
                  onClick={() => {
                    onPaymentSuccess();
                    onClose();
                  }}
                  className="w-2/3 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md cursor-pointer text-center transition-all"
                >
                  Bypass (VIP Free Unlock)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSimulatePayment}
                  disabled={isProcessing}
                  className="w-2/3 py-3 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-rose-100 cursor-pointer flex items-center justify-center space-x-1.5 transition-all"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Confirming Payment...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 fill-amber-200 text-amber-200" />
                      <span>Confirm Payment (भुगतान हो गया)</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
