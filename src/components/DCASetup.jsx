import React, { useState, useEffect } from 'react';
import { ArrowLeft, Bitcoin } from 'lucide-react';
import { InputAmount } from './InputAmount';
import { Button } from './Button';
import { Card } from './Card';
import { useDCA } from '../contexts/DCAContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function DCASetup({ onBack }) {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState('input'); // 'input', 'confirm', 'processing'
  const [btcPrice, setBtcPrice] = useState(null);
  const [estimatedBTC, setEstimatedBTC] = useState(0);
  const { addTransaction } = useDCA();
  const { createSession } = usePaymentContext();

  useEffect(() => {
    fetchBTCPrice();
  }, []);

  useEffect(() => {
    if (amount && btcPrice) {
      const usdAmount = parseFloat(amount);
      const btcAmount = usdAmount / btcPrice;
      setEstimatedBTC(btcAmount);
    }
  }, [amount, btcPrice]);

  const fetchBTCPrice = async () => {
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
      const data = await response.json();
      setBtcPrice(data.bitcoin.usd);
    } catch (error) {
      console.error('Error fetching BTC price:', error);
      setBtcPrice(50000); // Fallback price
    }
  };

  const handleConfirmAmount = () => {
    if (amount && parseFloat(amount) > 0) {
      setStep('confirm');
    }
  };

  const handleStartDCA = async () => {
    setStep('processing');
    try {
      // Execute payment through x402
      await createSession();
      
      // Add transaction to history
      const transaction = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        usdAmount: parseFloat(amount),
        btcAmount: estimatedBTC,
        btcPrice: btcPrice,
        transactionHash: `0x${Math.random().toString(16).substr(2, 8)}...`, // Mock hash
        status: 'completed'
      };
      
      addTransaction(transaction);
      
      // Show success and go back
      setTimeout(() => {
        onBack();
      }, 2000);
      
    } catch (error) {
      console.error('DCA transaction failed:', error);
      setStep('confirm');
    }
  };

  return (
    <div className="animate-fade-in p-lg">
      <div className="flex items-center mb-lg">
        <button
          onClick={onBack}
          className="mr-md p-2 hover:bg-surface rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-textSecondary" />
        </button>
        <h2 className="text-xl font-bold text-textPrimary">Setup DCA</h2>
      </div>

      {step === 'input' && (
        <div className="space-y-lg">
          <Card>
            <div className="p-lg">
              <h3 className="text-lg font-semibold text-textPrimary mb-md">Daily DCA Amount</h3>
              <InputAmount
                value={amount}
                onChange={setAmount}
                placeholder="Enter USD amount"
                label="Amount in USD"
              />
              
              {btcPrice && (
                <div className="mt-md p-md bg-surface rounded-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-textSecondary">Current BTC Price:</span>
                    <span className="text-textPrimary font-semibold">${btcPrice.toLocaleString()}</span>
                  </div>
                  {amount && (
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-textSecondary">Estimated BTC:</span>
                      <span className="text-accent font-semibold">{estimatedBTC.toFixed(8)} BTC</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>

          <Button
            variant="primary"
            onClick={handleConfirmAmount}
            disabled={!amount || parseFloat(amount) <= 0}
            className="w-full"
          >
            Confirm Amount
          </Button>
        </div>
      )}

      {step === 'confirm' && (
        <div className="space-y-lg">
          <Card>
            <div className="p-lg">
              <h3 className="text-lg font-semibold text-textPrimary mb-md">Confirm DCA Purchase</h3>
              
              <div className="space-y-md">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Daily Amount:</span>
                  <span className="text-textPrimary font-semibold">${amount}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-textSecondary">Current BTC Price:</span>
                  <span className="text-textPrimary">${btcPrice?.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-textSecondary">You'll receive:</span>
                  <span className="text-accent font-semibold">{estimatedBTC.toFixed(8)} BTC</span>
                </div>
                
                <div className="border-t border-gray-600 pt-md">
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Transaction Fee:</span>
                    <span className="text-textPrimary">0.0001 ETH</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-md">
            <Button
              variant="primary"
              onClick={handleStartDCA}
              className="w-full"
            >
              Start DCA Purchase
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => setStep('input')}
              className="w-full"
            >
              Back to Edit
            </Button>
          </div>
        </div>
      )}

      {step === 'processing' && (
        <div className="text-center py-lg">
          <div className="w-16 h-16 mx-auto mb-md bg-accent rounded-full flex items-center justify-center animate-pulse">
            <Bitcoin className="w-8 h-8 text-bg" />
          </div>
          <h3 className="text-lg font-semibold text-textPrimary mb-2">Processing Transaction</h3>
          <p className="text-textSecondary">Your DCA purchase is being executed...</p>
        </div>
      )}
    </div>
  );
}