import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import Button from '../common/Button';

export default function CouponSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [customCoupon, setCustomCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('WELCOME20');
  const [appliedDiscount, setAppliedDiscount] = useState(20);

  const availableCoupons = [
    {
      code: 'WELCOME20',
      label: 'WELCOME20',
      description: '20% off on your first month',
      discount: 20,
    },
    {
      code: 'ANNUAL50',
      label: 'ANNUAL50',
      description: '50% off on annual plans',
      discount: 50,
    },
  ];

  const handleApplyCoupon = () => {
    if (customCoupon.trim()) {
      setAppliedCoupon(customCoupon);
      setCustomCoupon('');
      setAppliedDiscount(10); // Default discount for custom
      setIsOpen(false);
    }
  };

  const handleSelectPredefined = (coupon) => {
    setAppliedCoupon(coupon.code);
    setAppliedDiscount(coupon.discount);
    setCustomCoupon('');
    setIsOpen(false);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setAppliedDiscount(0);
  };

  return (
    <div className="space-y-3">
      {/* Coupon Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-all border border-neutral-200"
      >
        <span className="font-medium text-neutral-900 flex items-center gap-2">
          🎟️ Apply Coupon
        </span>
        <ChevronDown
          size={20}
          className={`text-neutral-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Expanded Coupon Section */}
      {isOpen && (
        <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 space-y-4">
          {/* Manual Coupon Entry */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-2 block">
              Enter Coupon Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={customCoupon}
                onChange={(e) => setCustomCoupon(e.target.value.toUpperCase())}
                className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:ring-2 focus:ring-primary-300"
              />
              <Button
                variant="primary"
                size="sm"
                onClick={handleApplyCoupon}
                disabled={!customCoupon.trim()}
              >
                Apply
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-neutral-300" />
            <span className="text-xs text-neutral-500 font-medium">OR</span>
            <div className="flex-1 h-px bg-neutral-300" />
          </div>

          {/* Predefined Coupons */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-3 block">
              Select from available coupons
            </label>
            <div className="space-y-2">
              {availableCoupons.map((coupon) => (
                <button
                  key={coupon.code}
                  onClick={() => handleSelectPredefined(coupon)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left
                    ${
                      appliedCoupon === coupon.code
                        ? 'bg-primary-50 border-primary-300'
                        : 'bg-white border-neutral-200 hover:border-neutral-300'
                    }`}
                >
                  <input
                    type="radio"
                    name="coupon"
                    checked={appliedCoupon === coupon.code}
                    onChange={() => handleSelectPredefined(coupon)}
                    className="w-4 h-4 accent-primary-700 cursor-pointer"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-neutral-900 text-sm">
                      {coupon.label}
                    </div>
                    <div className="text-xs text-neutral-600">
                      {coupon.description}
                    </div>
                  </div>
                  <div className="text-xs font-bold text-primary-700">
                    -{coupon.discount}%
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Applied Coupon Display */}
      {appliedCoupon && !isOpen && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-emerald-700 font-semibold text-sm">✓</span>
            <div>
              <div className="font-semibold text-emerald-900 text-sm">
                {appliedCoupon}
              </div>
              <div className="text-xs text-emerald-700">
                {appliedDiscount}% discount applied
              </div>
            </div>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}