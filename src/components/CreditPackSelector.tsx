import React from 'react';
import { X, Zap, Star, Crown } from 'lucide-react';

interface CreditPackSelectorProps {
  onPurchase: (amount: string) => void;
  onClose: () => void;
}

export function CreditPackSelector({ onPurchase, onClose }: CreditPackSelectorProps) {
  const creditPacks = [
    {
      id: 'starter',
      name: 'Starter Pack',
      credits: 10,
      price: '$1',
      icon: Zap,
      description: 'Perfect for trying out MemeMaven',
      popular: false,
    },
    {
      id: 'popular',
      name: 'Popular Pack',
      credits: 50,
      price: '$4',
      icon: Star,
      description: 'Best value for regular meme creators',
      popular: true,
    },
    {
      id: 'premium',
      name: 'Premium Pack',
      credits: 100,
      price: '$7',
      icon: Crown,
      description: 'For the ultimate meme enthusiast',
      popular: false,
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-2xl w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-semibold">Get More Credits</h3>
              <p className="text-text-secondary">Choose a credit pack to continue generating memes</p>
            </div>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {creditPacks.map((pack) => {
              const Icon = pack.icon;
              return (
                <div
                  key={pack.id}
                  className={`relative border-2 rounded-lg p-6 text-center transition-all hover:shadow-lg cursor-pointer ${
                    pack.popular 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                  onClick={() => onPurchase(pack.price)}
                >
                  {pack.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <Icon className={`w-8 h-8 mx-auto mb-3 ${pack.popular ? 'text-primary' : 'text-accent'}`} />
                  
                  <h4 className="text-lg font-semibold mb-2">{pack.name}</h4>
                  
                  <div className="mb-3">
                    <span className="text-3xl font-bold text-primary">{pack.credits}</span>
                    <span className="text-text-secondary ml-1">credits</span>
                  </div>
                  
                  <p className="text-2xl font-bold mb-2">{pack.price}</p>
                  
                  <p className="text-sm text-text-secondary mb-4">{pack.description}</p>
                  
                  <button
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      pack.popular
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                    }`}
                  >
                    Purchase Now
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <Zap className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Crypto Payments Supported</h4>
                <p className="text-sm text-blue-700">
                  Pay securely with your connected wallet. All transactions are processed on-chain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}