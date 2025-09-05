export interface DeliveryBounty {
  bountyId: string;
  senderAddress: string;
  courierAddress?: string;
  pickupLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  dropoffLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  description: string;
  bountyAmount: number; // USDC amount
  status: 'open' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  proofOfDeliveryCID?: string;
  urgency: 'low' | 'medium' | 'high';
  estimatedDistance?: number;
  estimatedDuration?: number;
}

export interface User {
  userId: string; // wallet address
  farcasterId?: string;
  reputationScore?: number;
  isCourier: boolean;
  isSender: boolean;
  createdAt: string;
  completedDeliveries?: number;
  totalEarnings?: number;
}

export interface CreateBountyData {
  pickupLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  dropoffLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  description: string;
  bountyAmount: number;
  urgency: 'low' | 'medium' | 'high';
}

export interface ProofOfDelivery {
  imageUrl: string;
  signature?: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
  };
}
