'use client';

import { useState } from 'react';
import { CreateBountyData } from '@/lib/types';
import { MapPin, DollarSign, FileText, Clock } from 'lucide-react';
import { TransactionButton } from './TransactionButton';

interface CreateBountyFormProps {
  onSubmit: (data: CreateBountyData) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function CreateBountyForm({ onSubmit, onCancel, loading = false }: CreateBountyFormProps) {
  const [formData, setFormData] = useState<CreateBountyData>({
    pickupLocation: {
      lat: 37.7749,
      lng: -122.4194,
      address: '',
    },
    dropoffLocation: {
      lat: 37.7849,
      lng: -122.4094,
      address: '',
    },
    description: '',
    bountyAmount: 0,
    urgency: 'medium',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateFormData = (field: keyof CreateBountyData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateLocation = (
    locationType: 'pickupLocation' | 'dropoffLocation',
    field: 'address',
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [locationType]: {
        ...prev[locationType],
        [field]: value,
      },
    }));
  };

  return (
    <div className="glass-card p-lg animate-slide-up">
      <h2 className="text-xl font-bold text-text-primary mb-lg">Create Delivery Bounty</h2>
      
      <form onSubmit={handleSubmit} className="space-y-lg">
        {/* Pickup Location */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-sm">
            <MapPin className="w-4 h-4 text-green-400" />
            Pickup Location
          </label>
          <input
            type="text"
            value={formData.pickupLocation.address}
            onChange={(e) => updateLocation('pickupLocation', 'address', e.target.value)}
            placeholder="Enter pickup address..."
            className="w-full px-md py-sm bg-surface bg-opacity-40 border border-white border-opacity-20 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary focus:border-opacity-50"
            required
          />
        </div>

        {/* Dropoff Location */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-sm">
            <MapPin className="w-4 h-4 text-red-400" />
            Dropoff Location
          </label>
          <input
            type="text"
            value={formData.dropoffLocation.address}
            onChange={(e) => updateLocation('dropoffLocation', 'address', e.target.value)}
            placeholder="Enter dropoff address..."
            className="w-full px-md py-sm bg-surface bg-opacity-40 border border-white border-opacity-20 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary focus:border-opacity-50"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-sm">
            <FileText className="w-4 h-4 text-blue-400" />
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => updateFormData('description', e.target.value)}
            placeholder="Describe what needs to be delivered..."
            rows={3}
            className="w-full px-md py-sm bg-surface bg-opacity-40 border border-white border-opacity-20 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary focus:border-opacity-50 resize-none"
            required
          />
        </div>

        {/* Bounty Amount */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-sm">
            <DollarSign className="w-4 h-4 text-accent" />
            Bounty Amount (USDC)
          </label>
          <input
            type="number"
            value={formData.bountyAmount}
            onChange={(e) => updateFormData('bountyAmount', parseFloat(e.target.value) || 0)}
            placeholder="0.00"
            min="1"
            step="0.01"
            className="w-full px-md py-sm bg-surface bg-opacity-40 border border-white border-opacity-20 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary focus:border-opacity-50"
            required
          />
          <p className="text-xs text-text-secondary mt-1">
            Platform fee: ${(formData.bountyAmount * 0.05).toFixed(2)} (5%)
          </p>
        </div>

        {/* Urgency */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-sm">
            <Clock className="w-4 h-4 text-yellow-400" />
            Urgency Level
          </label>
          <select
            value={formData.urgency}
            onChange={(e) => updateFormData('urgency', e.target.value as 'low' | 'medium' | 'high')}
            className="w-full px-md py-sm bg-surface bg-opacity-40 border border-white border-opacity-20 rounded-md text-text-primary focus:outline-none focus:border-primary focus:border-opacity-50"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-md pt-md">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <TransactionButton
            variant="pay"
            amount={formData.bountyAmount + (formData.bountyAmount * 0.05)}
            loading={loading}
            className="flex-1"
          />
        </div>
      </form>
    </div>
  );
}
