'use client';

import { DeliveryBounty } from '@/lib/types';
import { formatUSDC, getStatusColor, getUrgencyColor } from '@/lib/utils';
import { MapPin, Clock, DollarSign, User } from 'lucide-react';

interface BountyCardProps {
  bounty: DeliveryBounty;
  variant?: 'open' | 'assigned' | 'completed' | 'userIsSender' | 'userIsCourier';
  onAccept?: (bountyId: string) => void;
  onComplete?: (bountyId: string) => void;
  onViewDetails?: (bountyId: string) => void;
}

export function BountyCard({
  bounty,
  variant = 'open',
  onAccept,
  onComplete,
  onViewDetails,
}: BountyCardProps) {
  const statusColorClass = getStatusColor(bounty.status);
  const urgencyColorClass = getUrgencyColor(bounty.urgency);

  const handleAction = () => {
    if (bounty.status === 'open' && onAccept) {
      onAccept(bounty.bountyId);
    } else if (bounty.status === 'in_progress' && onComplete) {
      onComplete(bounty.bountyId);
    } else if (onViewDetails) {
      onViewDetails(bounty.bountyId);
    }
  };

  const getActionText = () => {
    switch (bounty.status) {
      case 'open':
        return 'Accept Bounty';
      case 'accepted':
        return 'Start Delivery';
      case 'in_progress':
        return 'Complete Delivery';
      case 'completed':
        return 'View Details';
      default:
        return 'View Details';
    }
  };

  return (
    <div className="glass-card p-lg animate-fade-in hover:bg-opacity-30 transition-all duration-200">
      {/* Header */}
      <div className="flex justify-between items-start mb-md">
        <div className="flex items-center gap-sm">
          <span className={`px-sm py-xs rounded-sm text-xs font-medium ${statusColorClass}`}>
            {bounty.status.replace('_', ' ').toUpperCase()}
          </span>
          <span className={`text-xs font-medium ${urgencyColorClass}`}>
            {bounty.urgency.toUpperCase()} PRIORITY
          </span>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-accent">
            {formatUSDC(bounty.bountyAmount)}
          </div>
          <div className="text-xs text-text-secondary">
            {bounty.estimatedDistance?.toFixed(1)} mi
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-text-primary mb-md font-medium">
        {bounty.description}
      </p>

      {/* Locations */}
      <div className="space-y-sm mb-md">
        <div className="flex items-start gap-sm">
          <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <div className="text-text-secondary text-xs">PICKUP</div>
            <div className="text-text-primary">{bounty.pickupLocation.address}</div>
          </div>
        </div>
        <div className="flex items-start gap-sm">
          <MapPin className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <div className="text-text-secondary text-xs">DROPOFF</div>
            <div className="text-text-primary">{bounty.dropoffLocation.address}</div>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-text-secondary mb-md">
        <div className="flex items-center gap-xs">
          <Clock className="w-3 h-3" />
          <span>{bounty.estimatedDuration} min</span>
        </div>
        {bounty.courierAddress && (
          <div className="flex items-center gap-xs">
            <User className="w-3 h-3" />
            <span>Courier assigned</span>
          </div>
        )}
        <div className="flex items-center gap-xs">
          <DollarSign className="w-3 h-3" />
          <span>5% platform fee</span>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleAction}
        className={`w-full py-sm px-md rounded-md font-medium transition-all duration-200 ${
          bounty.status === 'open'
            ? 'btn-primary'
            : bounty.status === 'in_progress'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        {getActionText()}
      </button>
    </div>
  );
}
