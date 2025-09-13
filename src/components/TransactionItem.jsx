import React from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { Card } from './Card';

export function TransactionItem({ transaction }) {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card>
      <div className="p-md">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-textPrimary">DCA Purchase</span>
                <span className="text-xs text-textSecondary">{formatDate(transaction.timestamp)}</span>
              </div>
              <div className="mt-1 space-y-1">
                <div className="text-sm text-textSecondary">
                  ${transaction.usdAmount.toFixed(2)} → {transaction.btcAmount.toFixed(8)} BTC
                </div>
                <div className="text-xs text-textSecondary">
                  @ ${transaction.btcPrice.toLocaleString()} per BTC
                </div>
              </div>
            </div>
          </div>
          
          <button className="p-1 hover:bg-gray-700 rounded transition-colors">
            <ExternalLink className="w-4 h-4 text-textSecondary" />
          </button>
        </div>
      </div>
    </Card>
  );
}