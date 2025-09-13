import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bitcoin } from 'lucide-react';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <header className="bg-surface border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bitcoin className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-xl font-bold text-text-primary">DCA Daily</h1>
                <p className="text-xs text-text-secondary">Automate Bitcoin Investing</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4">
          {children}
        </main>
      </div>
    </div>
  );
}