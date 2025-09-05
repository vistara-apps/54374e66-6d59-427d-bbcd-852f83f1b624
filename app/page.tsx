'use client';

import { useState, useEffect } from 'react';
import { Plus, MapPin, Truck, Wallet as WalletIcon, Star } from 'lucide-react';
import { BountyCard } from '@/components/BountyCard';
import { CreateBountyForm } from '@/components/CreateBountyForm';
import { MapDisplay } from '@/components/MapDisplay';
import { WalletConnection } from '@/components/WalletConnection';
import { MOCK_BOUNTIES } from '@/lib/constants';
import { DeliveryBounty, CreateBountyData } from '@/lib/types';

export default function HomePage() {
  const [bounties, setBounties] = useState<DeliveryBounty[]>(MOCK_BOUNTIES);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'available' | 'my-bounties' | 'courier'>('available');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateBounty = async (data: CreateBountyData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newBounty: DeliveryBounty = {
        bountyId: Date.now().toString(),
        senderAddress: '0x1234...5678', // Would come from wallet
        ...data,
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        estimatedDistance: Math.random() * 5 + 1,
        estimatedDuration: Math.floor(Math.random() * 30) + 10,
      };

      setBounties(prev => [newBounty, ...prev]);
      setShowCreateForm(false);
    } catch (error) {
      console.error('Error creating bounty:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptBounty = async (bountyId: string) => {
    setIsLoading(true);
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setBounties(prev =>
        prev.map(bounty =>
          bounty.bountyId === bountyId
            ? { ...bounty, status: 'accepted', courierAddress: '0x9876...5432' }
            : bounty
        )
      );
    } catch (error) {
      console.error('Error accepting bounty:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteBounty = async (bountyId: string) => {
    setIsLoading(true);
    try {
      // Simulate proof of delivery upload and blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setBounties(prev =>
        prev.map(bounty =>
          bounty.bountyId === bountyId
            ? { 
                ...bounty, 
                status: 'completed',
                proofOfDeliveryCID: 'QmExample123...',
                updatedAt: new Date().toISOString()
              }
            : bounty
        )
      );
    } catch (error) {
      console.error('Error completing bounty:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredBounties = bounties.filter(bounty => {
    switch (activeTab) {
      case 'available':
        return bounty.status === 'open';
      case 'my-bounties':
        return bounty.senderAddress === '0x1234...5678'; // Mock user address
      case 'courier':
        return bounty.courierAddress === '0x9876...5432'; // Mock courier address
      default:
        return true;
    }
  });

  if (showCreateForm) {
    return (
      <div className="min-h-screen px-4 py-6">
        <CreateBountyForm
          onSubmit={handleCreateBounty}
          onCancel={() => setShowCreateForm(false)}
          loading={isLoading}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-4 py-6 border-b border-white border-opacity-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-text-primary mb-2">
              BountyRun
            </h1>
            <p className="text-text-secondary">
              Turn your errands into earnings with decentralized delivery bounties
            </p>
          </div>
          <WalletConnection />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-accent mb-1">
              {bounties.filter(b => b.status === 'open').length}
            </div>
            <div className="text-xs text-text-secondary">Available</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {bounties.filter(b => b.status === 'completed').length}
            </div>
            <div className="text-xs text-text-secondary">Completed</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">
              $1,247
            </div>
            <div className="text-xs text-text-secondary">Total Earned</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'available'
                ? 'bg-primary bg-opacity-20 text-primary border border-primary border-opacity-30'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <MapPin className="w-4 h-4 inline mr-2" />
            Available
          </button>
          <button
            onClick={() => setActiveTab('my-bounties')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'my-bounties'
                ? 'bg-accent bg-opacity-20 text-accent border border-accent border-opacity-30'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <WalletIcon className="w-4 h-4 inline mr-2" />
            My Bounties
          </button>
          <button
            onClick={() => setActiveTab('courier')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'courier'
                ? 'bg-yellow-500 bg-opacity-20 text-yellow-400 border border-yellow-500 border-opacity-30'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Truck className="w-4 h-4 inline mr-2" />
            Courier
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {/* Create Bounty Button */}
        {activeTab === 'available' && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="w-full btn-primary mb-6 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create New Bounty
          </button>
        )}

        {/* Map Overview */}
        {activeTab === 'available' && (
          <MapDisplay
            pickupLocation={bounties[0]?.pickupLocation}
            dropoffLocation={bounties[0]?.dropoffLocation}
            variant="withPin"
            className="mb-6"
          />
        )}

        {/* Bounties List */}
        <div className="space-y-4">
          {filteredBounties.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-xl font-bold text-text-primary mb-2">
                No bounties found
              </h3>
              <p className="text-text-secondary mb-4">
                {activeTab === 'available' 
                  ? 'Be the first to create a delivery bounty!'
                  : 'No bounties in this category yet.'
                }
              </p>
              {activeTab === 'available' && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="btn-primary"
                >
                  Create Bounty
                </button>
              )}
            </div>
          ) : (
            filteredBounties.map((bounty) => (
              <BountyCard
                key={bounty.bountyId}
                bounty={bounty}
                onAccept={handleAcceptBounty}
                onComplete={handleCompleteBounty}
                onViewDetails={(id) => console.log('View details:', id)}
              />
            ))
          )}
        </div>

        {/* Reputation Section */}
        {activeTab === 'courier' && (
          <div className="glass-card p-6 mt-6">
            <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              Courier Reputation
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold text-accent">4.8</div>
                <div className="text-sm text-text-secondary">Average Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">23</div>
                <div className="text-sm text-text-secondary">Deliveries</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
