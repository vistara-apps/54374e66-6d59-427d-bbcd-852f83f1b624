'use client';

import { MapPin } from 'lucide-react';

interface MapDisplayProps {
  pickupLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  dropoffLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  variant?: 'withPin';
  className?: string;
}

export function MapDisplay({
  pickupLocation,
  dropoffLocation,
  variant,
  className = '',
}: MapDisplayProps) {
  // Mock map display - in a real app, you'd integrate with Google Maps or similar
  return (
    <div className={`glass-card p-lg ${className}`}>
      <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-md h-48 overflow-hidden">
        {/* Mock map background with network pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 200">
            {/* Network lines */}
            <path
              d="M50,50 Q100,30 150,50 T250,50 T350,50"
              stroke="white"
              strokeWidth="1"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M50,100 Q100,80 150,100 T250,100 T350,100"
              stroke="white"
              strokeWidth="1"
              fill="none"
              opacity="0.4"
            />
            <path
              d="M50,150 Q100,130 150,150 T250,150 T350,150"
              stroke="white"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
            />
            {/* Vertical connections */}
            <line x1="100" y1="30" x2="100" y2="130" stroke="white" strokeWidth="1" opacity="0.3" />
            <line x1="200" y1="50" x2="200" y2="150" stroke="white" strokeWidth="1" opacity="0.3" />
            <line x1="300" y1="50" x2="300" y2="150" stroke="white" strokeWidth="1" opacity="0.3" />
          </svg>
        </div>

        {/* Location pins */}
        {pickupLocation && (
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <div className="bg-green-500 p-2 rounded-full shadow-lg">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
              Pickup
            </div>
          </div>
        )}

        {dropoffLocation && (
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <div className="bg-red-500 p-2 rounded-full shadow-lg">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
              Dropoff
            </div>
          </div>
        )}

        {/* Route line */}
        {pickupLocation && dropoffLocation && (
          <svg className="absolute inset-0 w-full h-full">
            <path
              d="M60,60 Q200,100 340,140"
              stroke="#10B981"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>
        )}

        {/* Floating elements */}
        <div className="absolute top-8 right-8 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-16 left-16 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute bottom-12 left-12 w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-pulse"></div>
      </div>

      {/* Location details */}
      {(pickupLocation || dropoffLocation) && (
        <div className="mt-md space-y-sm">
          {pickupLocation && (
            <div className="flex items-start gap-sm">
              <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <div className="text-text-secondary text-xs">PICKUP</div>
                <div className="text-text-primary">{pickupLocation.address}</div>
              </div>
            </div>
          )}
          {dropoffLocation && (
            <div className="flex items-start gap-sm">
              <MapPin className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <div className="text-text-secondary text-xs">DROPOFF</div>
                <div className="text-text-primary">{dropoffLocation.address}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
