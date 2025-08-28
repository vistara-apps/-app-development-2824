import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { ImageGeneratorInput } from './components/ImageGeneratorInput';
import { ImageDisplayWithControls } from './components/ImageDisplayWithControls';
import { TextOverlayEditor } from './components/TextOverlayEditor';
import { ShareModal } from './components/ShareModal';
import { CreditPackSelector } from './components/CreditPackSelector';
import { usePaymentContext } from './hooks/usePaymentContext';

export interface Generation {
  generationId: string;
  prompt: string;
  imageUrl: string;
  createdAt: string;
  customizationData?: {
    topText?: string;
    bottomText?: string;
    textColor?: string;
    fontSize?: number;
  };
}

function App() {
  const [currentGeneration, setCurrentGeneration] = useState<Generation | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCreditPack, setShowCreditPack] = useState(false);
  const [credits, setCredits] = useState(3); // Free tier credits
  const [generations, setGenerations] = useState<Generation[]>([]);

  const { createSession } = usePaymentContext();

  const handleGenerate = async (prompt: string) => {
    if (credits <= 0) {
      setShowCreditPack(true);
      return;
    }

    setIsGenerating(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newGeneration: Generation = {
        generationId: Date.now().toString(),
        prompt,
        imageUrl: `https://picsum.photos/512/512?random=${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      setCurrentGeneration(newGeneration);
      setGenerations(prev => [newGeneration, ...prev]);
      setCredits(prev => prev - 1);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCustomize = () => {
    setShowEditor(true);
  };

  const handleSaveCustomization = (customizationData: Generation['customizationData']) => {
    if (currentGeneration) {
      const updatedGeneration = {
        ...currentGeneration,
        customizationData,
      };
      setCurrentGeneration(updatedGeneration);
      setGenerations(prev => 
        prev.map(gen => 
          gen.generationId === currentGeneration.generationId 
            ? updatedGeneration 
            : gen
        )
      );
    }
    setShowEditor(false);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handlePurchaseCredits = async (amount: string) => {
    try {
      await createSession();
      // Simulate credit addition based on purchase
      const creditAmount = amount === '$1' ? 10 : amount === '$4' ? 50 : 100;
      setCredits(prev => prev + creditAmount);
      setShowCreditPack(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <AppShell credits={credits}>
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-text-primary mb-4">
            Meme<span className="text-primary">Maven</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Generate and customize viral memes from your imagination, instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <ImageGeneratorInput 
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              disabled={credits <= 0}
            />
            
            {generations.length > 0 && (
              <div className="card">
                <h3 className="text-xl font-semibold mb-4">Recent Generations</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generations.slice(0, 5).map((gen) => (
                    <div 
                      key={gen.generationId}
                      className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer"
                      onClick={() => setCurrentGeneration(gen)}
                    >
                      <img 
                        src={gen.imageUrl} 
                        alt={gen.prompt}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{gen.prompt}</p>
                        <p className="text-xs text-text-secondary">
                          {new Date(gen.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            {currentGeneration && (
              <ImageDisplayWithControls
                generation={currentGeneration}
                onCustomize={handleCustomize}
                onShare={handleShare}
                isGenerating={isGenerating}
              />
            )}
          </div>
        </div>

        {showEditor && currentGeneration && (
          <TextOverlayEditor
            generation={currentGeneration}
            onSave={handleSaveCustomization}
            onClose={() => setShowEditor(false)}
          />
        )}

        {showShareModal && currentGeneration && (
          <ShareModal
            generation={currentGeneration}
            onClose={() => setShowShareModal(false)}
          />
        )}

        {showCreditPack && (
          <CreditPackSelector
            onPurchase={handlePurchaseCredits}
            onClose={() => setShowCreditPack(false)}
          />
        )}
      </div>
    </AppShell>
  );
}

export default App;