import React, { useState } from 'react';
import { X, Save, Type } from 'lucide-react';
import { Generation } from '../App';

interface TextOverlayEditorProps {
  generation: Generation;
  onSave: (customizationData: Generation['customizationData']) => void;
  onClose: () => void;
}

export function TextOverlayEditor({ generation, onSave, onClose }: TextOverlayEditorProps) {
  const [topText, setTopText] = useState(generation.customizationData?.topText || '');
  const [bottomText, setBottomText] = useState(generation.customizationData?.bottomText || '');
  const [textColor, setTextColor] = useState(generation.customizationData?.textColor || '#ffffff');
  const [fontSize, setFontSize] = useState(generation.customizationData?.fontSize || 24);

  const handleSave = () => {
    onSave({
      topText: topText.trim() || undefined,
      bottomText: bottomText.trim() || undefined,
      textColor,
      fontSize,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Type className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Customize Your Meme</h3>
            </div>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Top Text
                </label>
                <input
                  type="text"
                  value={topText}
                  onChange={(e) => setTopText(e.target.value)}
                  placeholder="Enter top text..."
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Bottom Text
                </label>
                <input
                  type="text"
                  value={bottomText}
                  onChange={(e) => setBottomText(e.target.value)}
                  placeholder="Enter bottom text..."
                  className="input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Text Color
                  </label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-full h-10 rounded border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Font Size
                  </label>
                  <input
                    type="range"
                    min="16"
                    max="48"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-sm text-text-secondary text-center mt-1">
                    {fontSize}px
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <img
                src={generation.imageUrl}
                alt={generation.prompt}
                className="w-full rounded-lg shadow-md"
              />
              
              {topText && (
                <div 
                  className="absolute top-4 left-1/2 transform -translate-x-1/2 font-bold text-center px-2 py-1 bg-black/50 rounded max-w-[90%]"
                  style={{ 
                    fontSize: `${fontSize}px`,
                    color: textColor,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
                  }}
                >
                  {topText}
                </div>
              )}
              
              {bottomText && (
                <div 
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 font-bold text-center px-2 py-1 bg-black/50 rounded max-w-[90%]"
                  style={{ 
                    fontSize: `${fontSize}px`,
                    color: textColor,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
                  }}
                >
                  {bottomText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}