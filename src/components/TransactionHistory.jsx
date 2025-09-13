import React from 'react';
import { ArrowLeft, TrendingUp, Calendar, Bitcoin } from 'lucide-react';
import { Card } from './Card';
import { TransactionItem } from './TransactionItem';
import { useDCA } from '../contexts/DCAContext';

export function TransactionHistory({ onBack }) {
  const { transactions, getStats } = useDCA();
  const stats = getStats();

  return (
    <div className="animate-fade-in p-lg">
      <div className="flex items-center mb-lg">
        <button
          onClick={onBack}
          className="mr-md p-2 hover:bg-surface rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-textSecondary" />
        </button>
        <h2 className="text-xl font-bold text-textPrimary">Transaction History</h2>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-md mb-lg">
        <Card>
          <div className="p-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-textSecondary text-sm">Total Invested</span>
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xl font-bold text-textPrimary">
              ${stats.totalInvested.toFixed(2)}
            </span>
          </div>
        </Card>

        <Card>
          <div className="p-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-textSecondary text-sm">Total BTC</span>
              <Bitcoin className="w-4 h-4 text-accent" />
            </div>
            <span className="text-xl font-bold text-textPrimary">
              {stats.totalBTC.toFixed(8)}
            </span>
          </div>
        </Card>
      </div>

      <div className="mb-md">
        <Card>
          <div className="p-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-textSecondary text-sm">Average BTC Price</span>
              <Calendar className="w-4 h-4 text-textSecondary" />
            </div>
            <span className="text-lg font-semibold text-textPrimary">
              ${stats.averagePrice > 0 ? stats.averagePrice.toLocaleString() : '0'}
            </span>
          </div>
        </Card>
      </div>

      {/* Transaction List */}
      <div className="space-y-md">
        <h3 className="text-lg font-semibold text-textPrimary">Recent Transactions</h3>
        
        {transactions.length === 0 ? (
          <Card>
            <div className="p-lg text-center">
              <Bitcoin className="w-12 h-12 text-textSecondary mx-auto mb-md" />
              <p className="text-textSecondary">No transactions yet</p>
              <p className="text-sm text-textSecondary mt-1">
                Start your first DCA purchase to see your history
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-md">
            {transactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}