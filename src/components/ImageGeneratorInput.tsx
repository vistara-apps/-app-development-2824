import React, { useState } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';

interface ImageGeneratorInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  disabled: boolean;
}

export function ImageGeneratorInput({ onGenerate, isGenerating, disabled }: ImageGeneratorInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating && !disabled) {
      onGenerate(prompt.trim());
    }
  };

  const promptExamples = [
    "A cat wearing sunglasses driving a sports car",
    "Drake pointing at a whiteboard with complex equations",
    "Surprised Pikachu but it's a professional businessman",
    "Woman yelling at cat but they're both robots",
    "Distracted boyfriend meme but in medieval times"
  ];

  return (
    <div className="card">
      <h2 className="text-2xl font-semibold mb-4">Generate Your Meme</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-text-primary mb-2">
            Describe your meme idea
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the meme you want to create..."
            className="input min-h-[100px] resize-none"
            disabled={isGenerating || disabled}
          />
        </div>

        {disabled && (
          <div className="flex items-center space-x-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <p className="text-sm text-orange-700">
              You've run out of credits. Purchase more to continue generating memes.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={!prompt.trim() || isGenerating || disabled}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-5 h-5" />
          <span>{isGenerating ? 'Generating...' : 'Generate Meme'}</span>
        </button>
      </form>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-text-secondary mb-3">Try these ideas:</h3>
        <div className="space-y-2">
          {promptExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => setPrompt(example)}
              className="text-left text-sm text-text-secondary hover:text-text-primary p-2 hover:bg-gray-50 rounded w-full transition-colors"
              disabled={isGenerating || disabled}
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}