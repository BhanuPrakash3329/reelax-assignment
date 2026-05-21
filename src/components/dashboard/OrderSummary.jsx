import { useState } from 'react';
import Button from '../common/Button';
import Card from '../common/Card';
import CouponSection from './CouponSection';
import { Info } from 'lucide-react';

export default function OrderSummary() {
  const [appliedCoupon, setAppliedCoupon] = useState('WELCOME20');
  const [appliedDiscount, setAppliedDiscount] = useState(20);

  // Original price
  const subtotal = 14999.00;
  const taxRate = 0.18;
  const tax = subtotal * taxRate;
  
  // Apply coupon discount
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const totalAfterDiscount = subtotal - discountAmount;
  const totalTax = totalAfterDiscount * taxRate;
  const totalDue = totalAfterDiscount + totalTax;

  return (
    <Card className="flex-1 bg-gradient-to-br from-blue-50 to-white">
      {/* Price Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-neutral-900 mb-4">Order Summary</h2>
        
        {/* Plan Card */}
        <Card className="bg-white border border-neutral-200 mb-4">
          <div className="mb-4">
            <div className="text-3xl font-bold text-neutral-900 mb-1">₹4,999</div>
            <div className="text-sm text-neutral-600">/month</div>
          </div>
          
          <div className="mb-4 pb-4 border-b border-neutral-200">
            <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-md mb-2">
              SELECTED PLAN
            </span>
            <div className="text-lg font-semibold text-neutral-900">Startup</div>
          </div>
          
          <div className="text-sm text-neutral-600 mb-4">
            Includes 5,000 credits/mo.
          </div>
          
          <Button 
            variant="ghost" 
            size="block" 
            className="text-primary-600 font-medium justify-start"
          >
            <Info className="inline w-4 h-4 mr-2" />
            Upgrade to Growth Plan
          </Button>
        </Card>
      </div>

      {/* Wallet Balance */}
      <Card className="mb-6 bg-white border border-neutral-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-neutral-900 text-sm">Wallet Balance</h3>
            <p className="text-sm text-neutral-600">₹500.00 available</p>
          </div>
          <Button variant="ghost" className="text-primary-700 text-sm">
            Apply
          </Button>
        </div>
      </Card>

      {/* Coupon Section */}
      <CouponSection />

      {/* Price Breakdown */}
      <Card className="mb-6 bg-neutral-50 border border-neutral-200 mt-6">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Subtotal</span>
            <span className="font-medium text-neutral-900">₹{subtotal.toFixed(2)}</span>
          </div>

          {appliedDiscount > 0 && (
            <div className="flex justify-between text-sm text-emerald-700">
              <span>Coupon Discount ({appliedDiscount}%)</span>
              <span className="font-medium">-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-sm border-b border-neutral-200 pb-3">
            <span className="text-neutral-600">Tax (18% GST)</span>
            <span className="font-medium text-neutral-900">₹{totalTax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-lg">
            <span className="font-semibold text-neutral-900">Total due today</span>
            <span className="font-bold text-primary-700">₹{totalDue.toFixed(2)}</span>
          </div>
        </div>
      </Card>

      <Button variant="primary" size="block">
        Proceed to Payment
      </Button>
    </Card>
  );
}