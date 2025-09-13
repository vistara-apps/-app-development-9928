import { Card } from './Card';
import { Button } from './Button';
import { TransactionItem } from './TransactionItem';
import { TrendingUp, Bitcoin, DollarSign, Hash } from 'lucide-react';

export function DCAHistory({ transactions, stats, onNewDCA }) {
  if (transactions.length === 0) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">DCA History</h2>
          <p className="text-sm text-text-secondary">Your DCA transactions will appear here</p>
        </div>

        <Card>
          <div className="text-center py-8">
            <Bitcoin className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary mb-4">No transactions yet</p>
            <Button variant="primary" onClick={onNewDCA}>
              Start Your First DCA
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">DCA History</h2>
        <p className="text-sm text-text-secondary">
          Track your Bitcoin accumulation progress
        </p>
      </div>

      {/* Stats Overview */}
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <DollarSign className="w-4 h-4 text-text-secondary" />
              <span className="text-xs text-text-secondary">Total Invested</span>
            </div>
            <p className="text-lg font-bold text-primary">
              ${stats.totalInvested.toFixed(2)}
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Bitcoin className="w-4 h-4 text-text-secondary" />
              <span className="text-xs text-text-secondary">Total BTC</span>
            </div>
            <p className="text-lg font-bold text-accent">
              {stats.totalBTC.toFixed(8)}
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="w-4 h-4 text-text-secondary" />
              <span className="text-xs text-text-secondary">Avg. Price</span>
            </div>
            <p className="text-sm font-medium text-text-primary">
              ${stats.averagePrice.toLocaleString()}
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Hash className="w-4 h-4 text-text-secondary" />
              <span className="text-xs text-text-secondary">Purchases</span>
            </div>
            <p className="text-sm font-medium text-text-primary">
              {stats.transactionCount}
            </p>
          </div>
        </div>
      </Card>

      {/* Transaction List */}
      <Card>
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-text-primary mb-3">Recent Transactions</h3>
          {transactions.slice(0, 10).map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      </Card>

      <Button variant="primary" className="w-full" onClick={onNewDCA}>
        Execute New DCA
      </Button>
    </div>
  );
}