'use client';

import { useState } from 'react';
import { Loader2, DollarSign, CheckCircle, Play } from 'lucide-react';

interface TransactionButtonProps {
  variant: 'pay' | 'accept' | 'complete';
  amount?: number;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TransactionButton({
  variant,
  amount,
  disabled = false,
  loading = false,
  onClick,
  className = '',
}: TransactionButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleClick = async () => {
    if (disabled || loading || isProcessing) return;
    
    setIsProcessing(true);
    try {
      await onClick?.();
    } finally {
      setIsProcessing(false);
    }
  };

  const getButtonContent = () => {
    if (loading || isProcessing) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Processing...
        </>
      );
    }

    switch (variant) {
      case 'pay':
        return (
          <>
            <DollarSign className="w-4 h-4" />
            Pay ${amount?.toFixed(2) || '0.00'}
          </>
        );
      case 'accept':
        return (
          <>
            <Play className="w-4 h-4" />
            Accept Bounty
          </>
        );
      case 'complete':
        return (
          <>
            <CheckCircle className="w-4 h-4" />
            Complete Delivery
          </>
        );
      default:
        return 'Transaction';
    }
  };

  const getButtonStyle = () => {
    if (disabled || loading || isProcessing) {
      return 'bg-gray-600 text-gray-400 cursor-not-allowed';
    }

    switch (variant) {
      case 'pay':
        return 'btn-primary';
      case 'accept':
        return 'btn-primary';
      case 'complete':
        return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600';
      default:
        return 'btn-secondary';
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || loading || isProcessing}
      className={`
        flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium 
        transition-all duration-200 shadow-lg hover:shadow-xl
        ${getButtonStyle()}
        ${className}
      `}
    >
      {getButtonContent()}
    </button>
  );
}
