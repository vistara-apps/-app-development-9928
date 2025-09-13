import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-gray-700 p-md">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <span className="text-sm font-bold text-bg">₿</span>
            </div>
            <span className="text-lg font-bold text-textPrimary">DCA Daily</span>
          </div>
          <ConnectButton />
        </div>
      </header>
      <main className="w-full">
        {children}
      </main>
    </div>
  );
}