export const BOUNTY_STATUS = {
  OPEN: 'open',
  ACCEPTED: 'accepted',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const URGENCY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const MOCK_BOUNTIES = [
  {
    bountyId: '1',
    senderAddress: '0x1234...5678',
    pickupLocation: {
      lat: 37.7749,
      lng: -122.4194,
      address: '123 Market St, San Francisco, CA',
    },
    dropoffLocation: {
      lat: 37.7849,
      lng: -122.4094,
      address: '456 Mission St, San Francisco, CA',
    },
    description: 'Urgent document delivery to law office',
    bountyAmount: 25.0,
    status: 'open' as const,
    urgency: 'high' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDistance: 1.2,
    estimatedDuration: 15,
  },
  {
    bountyId: '2',
    senderAddress: '0x2345...6789',
    courierAddress: '0x3456...7890',
    pickupLocation: {
      lat: 37.7649,
      lng: -122.4294,
      address: '789 Powell St, San Francisco, CA',
    },
    dropoffLocation: {
      lat: 37.7949,
      lng: -122.3994,
      address: '321 Lombard St, San Francisco, CA',
    },
    description: 'Coffee and pastries for morning meeting',
    bountyAmount: 15.0,
    status: 'accepted' as const,
    urgency: 'medium' as const,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDistance: 2.1,
    estimatedDuration: 25,
  },
  {
    bountyId: '3',
    senderAddress: '0x4567...8901',
    pickupLocation: {
      lat: 37.7549,
      lng: -122.4394,
      address: '555 California St, San Francisco, CA',
    },
    dropoffLocation: {
      lat: 37.8049,
      lng: -122.3894,
      address: '777 Broadway, San Francisco, CA',
    },
    description: 'Grocery pickup from Whole Foods',
    bountyAmount: 12.0,
    status: 'open' as const,
    urgency: 'low' as const,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    estimatedDistance: 3.5,
    estimatedDuration: 35,
  },
];

export const PLATFORM_FEE_PERCENTAGE = 5;
