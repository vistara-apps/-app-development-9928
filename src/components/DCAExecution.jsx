import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { useBitcoinPrice } from '../hooks/useBitcoinPrice';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Calculator, Zap, AlertCircle, CheckCircle } from 'lucide-react';

export function DCAExecution({ dcaConfig, onExecutionComplete, onCancel }) {
  const [executing, setExecuting] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const { price: btcPrice, loading: priceLoading } = useBitcoinPrice();
  const { createSession } = usePaymentContext();

  const estimatedBTC = dcaConfig && btcPrice 
    ? (dcaConfig.dailyUSDAmount / btcPrice).toFixed(8)
    : '0.00000000';

  const handleExecuteDCA = async () => {
    if (!paid) {
      // First handle payment
      try {
        setExecuting(true);
        setError(null);
        await createSession();
        setPaid(true);
      } catch (err) {
        setError(`Payment failed: ${err.message}`);
      } finally {
        setExecuting(false);
      }
      return;
    }

    // Then execute the DCA transaction
    try {
      setExecuting(true);
      setError(null);

      // Simulate transaction execution
      await new Promise(resolve => setTimeout(resolve, 2000));

      const transaction = {
        usdAmount: dcaConfig.dailyUSDAmount,
        btcAmount: estimatedBTC,
        ethSpent: 0.0001, // Transaction fee
        transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        btcPriceAtPurchase: btcPrice
      };

      setSuccess(true);
      setTimeout(() => {
        onExecutionComplete(transaction);
      }, 2000);

    } catch (err) {
      setError(`Transaction failed: ${err.message}`);
    } finally {
      setExecuting(false);
    }
  };

  if (success) {
    return (
      <div className="space-y-6">
        <Card>
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-text-primary mb-2">DCA Executed Successfully!</h3>
            <p className="text-sm text-text-secondary">
              Your Bitcoin purchase has been completed.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">Execute DCA Purchase</h2>
        <p className="text-sm text-text-secondary">
          Confirm your Bitcoin purchase details
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <div className="bg-bg p-3 rounded-md border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-text-primary">Transaction Details</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">USD Amount:</span>
                <span className="text-sm font-medium text-text-primary">
                  ${dcaConfig?.dailyUSDAmount.toFixed(2)}
                </span>
              </div>
              
              {priceLoading ? (
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Estimated BTC:</span>
                  <span className="text-sm text-text-secondary">Loading...</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="text-sm text-text-secondary">Estimated BTC:</span>
                    <span className="text-sm font-medium text-accent">{estimatedBTC}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-text-secondary">BTC Price:</span>
                    <span className="text-sm text-text-secondary">
                      ${btcPrice?.toLocaleString()}
                    </span>
                  </div>
                </>
              )}
              
              <div className="flex justify-between border-t border-gray-700 pt-2">
                <span className="text-sm text-text-secondary">Transaction Fee:</span>
                <span className="text-sm font-medium text-primary">0.0001 ETH</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 p-3 rounded-md border border-red-500/30">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-sm text-red-500">{error}</span>
              </div>
            </div>
          )}

          {!paid && (
            <div className="bg-accent/10 p-3 rounded-md border border-accent/30">
              <div className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="text-xs text-accent">
                  <p className="font-medium mb-1">Payment Required</p>
                  <p>You need to pay 0.0001 ETH to execute this DCA transaction.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          className="flex-1"
          onClick={onCancel}
          disabled={executing}
        >
          Cancel
        </Button>
        <Button
          variant={paid ? "accent" : "primary"}
          className="flex-1"
          onClick={handleExecuteDCA}
          disabled={executing || priceLoading}
        >
          {executing 
            ? (paid ? 'Executing...' : 'Processing Payment...') 
            : (paid ? 'Execute DCA' : 'Pay & Execute')
          }
        </Button>
      </div>
    </div>
  );
}