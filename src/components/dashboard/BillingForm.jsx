import { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';

export default function BillingForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    gstNumber: '',
    panNumber: '',
    premise: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pincode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log('Form Data:', formData);
    alert('Details Saved!');
  };

  return (
    <Card className="flex-1">
      <div className="mb-6">
        <button className="text-sm text-primary-700 font-medium hover:underline mb-4">
          ← Back to plans
        </button>
        <h1 className="text-2xl font-bold text-neutral-900 mb-1">Review your details</h1>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-6">Billing Information</h2>
        
        {/* Row 1: Company & Email */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Input
            label="Company Name"
            placeholder="abigyan"
            value={formData.companyName}
            onChange={handleChange}
            name="companyName"
            infoIcon
          />
          <Input
            label="Email"
            type="email"
            placeholder="abigyan@emailserveryourrcelax.com"
            value={formData.email}
            onChange={handleChange}
            name="email"
            infoIcon
          />
        </div>

        {/* Row 2: GST & PAN */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Input
            label="GST Number"
            placeholder="GST Number"
            value={formData.gstNumber}
            onChange={handleChange}
            name="gstNumber"
            infoIcon
          />
          <Input
            label="PAN Number"
            placeholder="PAN Number"
            value={formData.panNumber}
            onChange={handleChange}
            name="panNumber"
            infoIcon
          />
        </div>

        {/* Row 3: Premise & Street */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Input
            label="Premise/House no."
            placeholder="Premise/House no."
            value={formData.premise}
            onChange={handleChange}
            name="premise"
            infoIcon
          />
          <Input
            label="Street"
            placeholder="Street"
            value={formData.street}
            onChange={handleChange}
            name="street"
            infoIcon
          />
        </div>

        {/* Row 4: State & City */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <select
            value={formData.state}
            onChange={handleChange}
            name="state"
            className="px-3 py-2 border border-neutral-300 rounded-lg text-neutral-900 bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-200"
          >
            <option>Select state</option>
            <option>Maharashtra</option>
            <option>Delhi</option>
            <option>Karnataka</option>
          </select>
          <select
            value={formData.city}
            onChange={handleChange}
            name="city"
            className="px-3 py-2 border border-neutral-300 rounded-lg text-neutral-900 bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-200"
          >
            <option>Select city</option>
            <option>Mumbai</option>
            <option>Pune</option>
            <option>Bangalore</option>
          </select>
        </div>

        {/* Row 5: Country & Pincode */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Input
            label="Country"
            placeholder="India"
            value={formData.country}
            onChange={handleChange}
            name="country"
            infoIcon
          />
          <Input
            label="Pin Code"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            name="pincode"
            infoIcon
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button variant="primary" onClick={handleSave}>Save Details</Button>
      </div>
    </Card>
  );
}