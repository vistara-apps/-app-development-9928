import { useState } from 'react';
import { InputAmount } from './InputAmount';
import { Button } from './Button';
import { Card } from './Card';
import { useBitcoinPrice } from '../hooks/useBitcoinPrice';
import { Calculator, Info } from 'lucide-react';

export function DCASetup({ onSetupComplete, onCancel }) {
  const [usdAmount, setUsdAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { price: btcPrice, loading: priceLoading } = useBitcoinPrice();

  const estimatedBTC = usdAmount && btcPrice 
    ? (parseFloat(usdAmount) / btcPrice).toFixed(8)
    : '0.00000000';

  const handleSetup = async () => {
    if (!usdAmount || parseFloat(usdAmount) <= 0) return;
    
    setLoading(true);
    try {
      const config = {
        dailyUSDAmount: parseFloat(usdAmount)
      };
      
      await onSetupComplete(config);
    } catch (error) {
      console.error('Setup failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">Setup DCA Amount</h2>
        <p className="text-sm text-text-secondary">
          Choose how much USD you want to invest in Bitcoin daily
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <InputAmount
            label="Daily USD Amount"
            value={usdAmount}
            onChange={setUsdAmount}
            placeholder="10.00"
          />

          {usdAmount && (
            <div className="bg-bg p-3 rounded-md border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">Estimated Purchase</span>
              </div>
              {priceLoading ? (
                <p className="text-sm text-text-secondary">Loading BTC price...</p>
              ) : (
                <div className="space-y-1">
                  <p className="text-lg font-bold text-accent">{estimatedBTC} BTC</p>
                  <p className="text-xs text-text-secondary">
                    At current price: ${btcPrice?.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="bg-primary/10 p-3 rounded-md border border-primary/30">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-xs text-primary">
                <p className="font-medium mb-1">Transaction Fee Notice</p>
                <p>Each DCA transaction requires a 0.0001 ETH fee for automation.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          className="flex-1"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          className="flex-1"
          onClick={handleSetup}
          disabled={!usdAmount || parseFloat(usdAmount) <= 0 || loading || priceLoading}
        >
          {loading ? 'Setting up...' : 'Start DCA'}
        </Button>
      </div>
    </div>
  );
}