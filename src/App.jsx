import { useState } from 'react';
import { useAccount } from 'wagmi';
import { AppShell } from './components/AppShell';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { DCASetup } from './components/DCASetup';
import { DCAHistory } from './components/DCAHistory';
import { DCAExecution } from './components/DCAExecution';
import { useDCAStore } from './hooks/useDCAStore';
import { Settings, History, TrendingUp, Wallet } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('home'); // 'home', 'setup', 'history', 'execute'
  
  const { 
    dcaConfig, 
    transactions, 
    loading, 
    saveDCAConfig, 
    addTransaction, 
    getStats 
  } = useDCAStore();

  const stats = getStats();

  const handleSetupComplete = async (config) => {
    const savedConfig = saveDCAConfig(config);
    if (savedConfig) {
      setCurrentView('execute');
    }
  };

  const handleExecutionComplete = (transaction) => {
    addTransaction(transaction);
    setCurrentView('history');
  };

  if (!isConnected) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <Wallet className="w-16 h-16 text-text-secondary mx-auto mb-6" />
          <h2 className="text-xl font-bold text-text-primary mb-4">
            Connect Your Wallet
          </h2>
          <p className="text-text-secondary mb-6 max-w-sm mx-auto">
            Connect your Base wallet to start automating your Bitcoin dollar-cost averaging strategy.
          </p>
        </div>
      </AppShell>
    );
  }

  if (loading) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading your DCA data...</p>
        </div>
      </AppShell>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'setup':
        return (
          <DCASetup
            onSetupComplete={handleSetupComplete}
            onCancel={() => setCurrentView('home')}
          />
        );
      
      case 'history':
        return (
          <DCAHistory
            transactions={transactions}
            stats={stats}
            onNewDCA={() => setCurrentView(dcaConfig ? 'execute' : 'setup')}
          />
        );
      
      case 'execute':
        return (
          <DCAExecution
            dcaConfig={dcaConfig}
            onExecutionComplete={handleExecutionComplete}
            onCancel={() => setCurrentView('home')}
          />
        );
      
      default:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Welcome to DCA Daily
              </h2>
              <p className="text-text-secondary">
                Automate your Bitcoin investing with daily dollar-cost averaging
              </p>
            </div>

            {dcaConfig ? (
              <>
                {/* Active DCA Status */}
                <Card>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-text-primary">Active DCA</h3>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-green-500">Active</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Daily Amount:</span>
                      <span className="font-medium text-text-primary">
                        ${dcaConfig.dailyUSDAmount}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Total Invested:</span>
                      <span className="font-medium text-primary">
                        ${stats.totalInvested.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-text-secondary">BTC Accumulated:</span>
                      <span className="font-medium text-accent">
                        {stats.totalBTC.toFixed(8)}
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 gap-3">
                  <Button
                    variant="accent"
                    className="w-full"
                    onClick={() => setCurrentView('execute')}
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Execute DCA Purchase
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => setCurrentView('history')}
                    >
                      <History className="w-4 h-4 mr-2" />
                      View History
                    </Button>
                    
                    <Button
                      variant="secondary"
                      onClick={() => setCurrentView('setup')}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Update DCA
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              /* First Time Setup */
              <Card>
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    Start Your Bitcoin DCA Journey
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Set up automated daily Bitcoin purchases to build wealth over time through dollar-cost averaging.
                  </p>
                  
                  <div className="space-y-3">
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => setCurrentView('setup')}
                    >
                      Setup DCA Amount
                    </Button>
                    
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={() => setCurrentView('history')}
                    >
                      View Transaction History
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        );
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;