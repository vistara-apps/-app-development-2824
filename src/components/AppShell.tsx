import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Github, Twitter } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  credits: number;
}

export function AppShell({ children, credits }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface shadow-sm border-b">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-text-primary">
                Meme<span className="text-primary">Maven</span>
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-accent/10 text-accent px-3 py-2 rounded-lg">
                <Zap className="w-4 h-4" />
                <span className="font-semibold">{credits} credits</span>
              </div>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-surface border-t mt-16">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">
                © 2024 MemeMaven. Generate viral memes instantly.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}