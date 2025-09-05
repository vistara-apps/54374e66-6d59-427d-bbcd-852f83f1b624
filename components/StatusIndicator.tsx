'use client';

import { getStatusColor } from '@/lib/utils';

interface StatusIndicatorProps {
  status: 'open' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  size?: 'sm' | 'md' | 'lg';
}

export function StatusIndicator({ status, size = 'md' }: StatusIndicatorProps) {
  const statusColorClass = getStatusColor(status);
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`${statusColorClass} ${sizeClasses[size]} rounded-sm font-medium`}>
      {status.replace('_', ' ').toUpperCase()}
    </span>
  );
}
