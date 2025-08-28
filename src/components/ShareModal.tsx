import React from 'react';
import { X, Twitter, Facebook, Download, Link, MessageCircle } from 'lucide-react';
import { Generation } from '../App';

interface ShareModalProps {
  generation: Generation;
  onClose: () => void;
}

export function ShareModal({ generation, onClose }: ShareModalProps) {
  const shareUrl = `${window.location.origin}/meme/${generation.generationId}`;
  
  const shareText = `Check out this meme I created with MemeMaven! "${generation.prompt}"`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      // You could add a toast notification here
      alert('Link copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
  };

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleFacebookShare = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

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

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Share Your Meme</h3>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-6">
            <img
              src={generation.imageUrl}
              alt={generation.prompt}
              className="w-full rounded-lg shadow-md"
            />
          </div>

          <div className="space-y-3">
            <button
              onClick={handleTwitterShare}
              className="w-full flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Twitter className="w-5 h-5 text-blue-500" />
              <span>Share on Twitter</span>
            </button>

            <button
              onClick={handleFacebookShare}
              className="w-full flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Facebook className="w-5 h-5 text-blue-600" />
              <span>Share on Facebook</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Link className="w-5 h-5 text-text-secondary" />
              <span>Copy Link</span>
            </button>

            <button
              onClick={handleDownload}
              className="w-full flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-5 h-5 text-text-secondary" />
              <span>Download Image</span>
            </button>
          </div>

          <div className="mt-6 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary">
              Share this meme to spread the laughs! 🎭
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}