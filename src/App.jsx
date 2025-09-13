import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { DCASetup } from './components/DCASetup';
import { TransactionHistory } from './components/TransactionHistory';
import { DCAProvider } from './contexts/DCAContext';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'setup', 'history'

  return (
    <DCAProvider>
      <AppShell>
        <div className="min-h-screen bg-bg text-textPrimary">
          <div className="w-full max-w-md mx-auto">
            {currentView === 'home' && (
              <div className="animate-fade-in">
                <div className="text-center p-lg mb-lg">
                  <div className="mb-md">
                    <div className="w-16 h-16 mx-auto mb-md bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-bg">₿</span>
                    </div>
                    <h1 className="text-xl font-bold text-textPrimary mb-2">DCA Daily</h1>
                    <p className="text-sm text-textSecondary">Effortlessly dollar-cost average into Bitcoin, daily.</p>
                  </div>
                </div>
                
                <div className="p-lg space-y-md">
                  <button
                    onClick={() => setCurrentView('setup')}
                    className="w-full bg-primary hover:bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Set DCA Amount
                  </button>
                  
                  <button
                    onClick={() => setCurrentView('history')}
                    className="w-full bg-surface hover:bg-gray-700 text-textPrimary py-4 px-6 rounded-lg font-semibold transition-colors duration-200 border border-gray-600"
                  >
                    View History
                  </button>
                </div>
              </div>
            )}

            {currentView === 'setup' && (
              <DCASetup onBack={() => setCurrentView('home')} />
            )}

            {currentView === 'history' && (
              <TransactionHistory onBack={() => setCurrentView('home')} />
            )}
          </div>
        </div>
      </AppShell>
    </DCAProvider>
  );
}

export default App;