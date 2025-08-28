import React from 'react';
import { Edit3, Share2, Download, Loader2 } from 'lucide-react';
import { Generation } from '../App';

interface ImageDisplayWithControlsProps {
  generation: Generation;
  onCustomize: () => void;
  onShare: () => void;
  isGenerating: boolean;
}

export function ImageDisplayWithControls({ 
  generation, 
  onCustomize, 
  onShare, 
  isGenerating 
}: ImageDisplayWithControlsProps) {
  const handleDownload = async () => {
    try {
      const response = await fetch(generation.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `meme-${generation.generationId}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  if (isGenerating) {
    return (
      <div className="card">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-text-secondary">Generating your meme...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="relative">
        <img
          src={generation.imageUrl}
          alt={generation.prompt}
          className="w-full rounded-lg shadow-md"
        />
        
        {generation.customizationData && (
          <>
            {generation.customizationData.topText && (
              <div 
                className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-center px-2 py-1 bg-black/50 rounded"
                style={{ 
                  fontSize: `${generation.customizationData.fontSize || 24}px`,
                  color: generation.customizationData.textColor || 'white'
                }}
              >
                {generation.customizationData.topText}
              </div>
            )}
            {generation.customizationData.bottomText && (
              <div 
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-center px-2 py-1 bg-black/50 rounded"
                style={{ 
                  fontSize: `${generation.customizationData.fontSize || 24}px`,
                  color: generation.customizationData.textColor || 'white'
                }}
              >
                {generation.customizationData.bottomText}
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-4">
        <p className="text-sm text-text-secondary mb-4">"{generation.prompt}"</p>
        
        <div className="flex space-x-3">
          <button
            onClick={onCustomize}
            className="btn-secondary flex items-center space-x-2 flex-1"
          >
            <Edit3 className="w-4 h-4" />
            <span>Customize</span>
          </button>
          
          <button
            onClick={handleDownload}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
          </button>
          
          <button
            onClick={onShare}
            className="btn-primary flex items-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}