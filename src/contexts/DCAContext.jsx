import React, { createContext, useContext, useState } from 'react';

const DCAContext = createContext();

export function DCAProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [dcaConfig, setDcaConfig] = useState(null);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const getStats = () => {
    const totalInvested = transactions.reduce((sum, tx) => sum + tx.usdAmount, 0);
    const totalBTC = transactions.reduce((sum, tx) => sum + tx.btcAmount, 0);
    const averagePrice = totalBTC > 0 ? totalInvested / totalBTC : 0;

    return {
      totalInvested,
      totalBTC,
      averagePrice,
      transactionCount: transactions.length
    };
  };

  const updateDCAConfig = (config) => {
    setDcaConfig(config);
  };

  return (
    <DCAContext.Provider value={{
      transactions,
      dcaConfig,
      addTransaction,
      getStats,
      updateDCAConfig
    }}>
      {children}
    </DCAContext.Provider>
  );
}

export function useDCA() {
  const context = useContext(DCAContext);
  if (!context) {
    throw new Error('useDCA must be used within a DCAProvider');
  }
  return context;
}