import { useState, useEffect } from 'react';
import { storage, generateId } from '../utils/storage';
import { useAccount } from 'wagmi';

export function useDCAStore() {
  const { address } = useAccount();
  const [dcaConfig, setDcaConfig] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load data when wallet connects
  useEffect(() => {
    if (address) {
      loadUserData();
    } else {
      setDcaConfig(null);
      setTransactions([]);
      setLoading(false);
    }
  }, [address]);

  const loadUserData = () => {
    setLoading(true);
    try {
      const config = storage.get(`dca_config_${address}`);
      const txs = storage.get(`dca_transactions_${address}`) || [];
      
      setDcaConfig(config);
      setTransactions(txs);
    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveDCAConfig = (config) => {
    if (!address) return;
    
    const newConfig = {
      id: generateId(),
      userId: address,
      dailyUSDAmount: config.dailyUSDAmount,
      bitcoinAddress: config.bitcoinAddress || address,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    storage.set(`dca_config_${address}`, newConfig);
    setDcaConfig(newConfig);
    return newConfig;
  };

  const addTransaction = (transaction) => {
    if (!address || !dcaConfig) return;

    const newTransaction = {
      id: generateId(),
      dcaConfigId: dcaConfig.id,
      timestamp: new Date().toISOString(),
      usdAmount: transaction.usdAmount,
      btcAmount: transaction.btcAmount,
      ethSpent: transaction.ethSpent,
      transactionHash: transaction.transactionHash,
      btcPriceAtPurchase: transaction.btcPriceAtPurchase
    };

    const updatedTransactions = [newTransaction, ...transactions];
    storage.set(`dca_transactions_${address}`, updatedTransactions);
    setTransactions(updatedTransactions);
    return newTransaction;
  };

  const getStats = () => {
    if (transactions.length === 0) {
      return {
        totalInvested: 0,
        totalBTC: 0,
        averagePrice: 0,
        transactionCount: 0
      };
    }

    const totalInvested = transactions.reduce((sum, tx) => sum + parseFloat(tx.usdAmount), 0);
    const totalBTC = transactions.reduce((sum, tx) => sum + parseFloat(tx.btcAmount), 0);
    const averagePrice = totalBTC > 0 ? totalInvested / totalBTC : 0;

    return {
      totalInvested,
      totalBTC,
      averagePrice,
      transactionCount: transactions.length
    };
  };

  return {
    dcaConfig,
    transactions,
    loading,
    saveDCAConfig,
    addTransaction,
    getStats,
    refreshData: loadUserData
  };
}