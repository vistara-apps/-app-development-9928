import { Calendar, TrendingUp } from 'lucide-react';

export function TransactionItem({ transaction, variant = 'default' }) {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatBTC = (amount) => {
    return parseFloat(amount).toFixed(8);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-bg rounded-md border border-gray-700">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-accent/20 rounded-full">
          <TrendingUp className="w-4 h-4 text-accent" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3 h-3 text-text-secondary" />
            <span className="text-xs text-text-secondary">
              {formatDate(transaction.timestamp)}
            </span>
          </div>
          <p className="text-sm font-medium text-text-primary">
            ${transaction.usdAmount}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-accent">
          {formatBTC(transaction.btcAmount)} BTC
        </p>
        <p className="text-xs text-text-secondary">
          ${transaction.btcPriceAtPurchase?.toLocaleString()}
        </p>
      </div>
    </div>
  );
}