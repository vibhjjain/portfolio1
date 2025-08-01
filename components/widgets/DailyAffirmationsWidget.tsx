import React, { useState, useEffect } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Sparkles } from 'lucide-react';
import { AppState } from '../../App';

interface Affirmation {
  id: string;
  content: string;
  author: string;
  date: string;
  style: 'pastel' | 'translucent' | 'gradient';
}

interface DailyAffirmationsWidgetProps {
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  isEditMode?: boolean;
}

const cardStyles = {
  pastel: 'bg-gradient-to-br from-pink-100 to-purple-100 border border-pink-200',
  translucent: 'bg-white/60 backdrop-blur-sm border border-white/30',
  gradient: 'bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 border-0'
};

const affirmationTemplates = [
  "You bring so much joy to my life",
  "I love your kind heart and gentle soul",
  "You make me a better person every day",
  "Your smile lights up my world",
  "I'm grateful for your love and support",
  "You are my favorite person",
  "I admire your strength and courage",
  "You handle challenges with such grace",
  "Your laugh is my favorite sound",
  "I feel so lucky to love you"
];

export function DailyAffirmationsWidget({ appState, onRemove, size = 'full', isEditMode = false }: DailyAffirmationsWidgetProps) {
  const [affirmations, setAffirmations] = useState<Affirmation[]>([
    {
      id: '1',
      content: "Your kindness and warmth make every day brighter. I love how you care for everyone around you.",
      author: appState.currentUser.name,
      date: '2024-01-20',
      style: 'gradient'
    },
    {
      id: '2',
      content: "Thank you for being my safe space and my greatest adventure all at once.",
      author: appState.partner.name,
      date: '2024-01-19',
      style: 'pastel'
    },
    {
      id: '3',
      content: "I love watching you pursue your dreams with such passion and determination.",
      author: appState.currentUser.name,
      date: '2024-01-18',
      style: 'translucent'
    },
    {
      id: '4',
      content: "Your smile lights up my entire world, and your laugh is music to my ears.",
      author: appState.partner.name,
      date: '2024-01-17',
      style: 'gradient'
    },
    {
      id: '5',
      content: "I admire how you handle challenges with such grace and strength.",
      author: appState.currentUser.name,
      date: '2024-01-16',
      style: 'pastel'
    }
  ]);

  const [showComposeModal, setShowComposeModal] = useState(false);
  const [newAffirmation, setNewAffirmation] = useState({
    content: '',
    style: 'gradient' as const
  });
  const [showHeartAnimation, setShowHeartAnimation] = useState<string | null>(null);
  const [currentAffirmationIndex, setCurrentAffirmationIndex] = useState(0);

  const handleAddAffirmation = () => {
    const affirmation: Affirmation = {
      id: Date.now().toString(),
      content: newAffirmation.content,
      author: appState.currentUser.name,
      date: new Date().toISOString().split('T')[0],
      style: newAffirmation.style
    };

    setAffirmations(prev => [affirmation, ...prev]);
    setNewAffirmation({ content: '', style: 'gradient' });
    setShowComposeModal(false);
    
    // Trigger heart animation for new affirmation
    setShowHeartAnimation(affirmation.id);
    setTimeout(() => setShowHeartAnimation(null), 1000);
  };

  const handleUseTemplate = (template: string) => {
    setNewAffirmation(prev => ({ ...prev, content: template }));
  };

  const handleCardTap = (id: string) => {
    setShowHeartAnimation(id);
    setTimeout(() => setShowHeartAnimation(null), 1000);
  };

  const isCompact = size === 'half';

  // Auto-scroll affirmations in compact mode
  useEffect(() => {
    if (isCompact && affirmations.length > 1) {
      const interval = setInterval(() => {
        setCurrentAffirmationIndex(prev => (prev + 1) % Math.min(affirmations.length, 5));
      }, 4000); // Change every 4 seconds

      return () => clearInterval(interval);
    }
  }, [isCompact, affirmations.length]);

  return (
    <BaseWidget
      title="Daily Affirmations"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-rose-50 to-pink-50"
      size={size}
      isEditMode={isEditMode}
      headerActions={
        <Button
          size="sm"
          onClick={() => setShowComposeModal(true)}
          className="h-6 px-2 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-700 border-0"
        >
          <Plus className="h-3 w-3" />
        </Button>
      }
    >
      <div className={`${isCompact ? 'h-full flex flex-col' : ''}`}>
        {affirmations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Heart className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No affirmations yet</p>
            <p className="text-xs text-gray-400">Share some love and positivity</p>
          </div>
        ) : (
          <>
            {isCompact ? (
              <div className="flex-1 flex flex-col">
                {/* Single affirmation view for compact mode */}
                <div className="flex-1 flex items-center">
                  <motion.div
                    key={currentAffirmationIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCardTap(affirmations[currentAffirmationIndex].id)}
                    className={`relative w-full p-3 rounded-2xl cursor-pointer transition-transform hover:scale-105 ${cardStyles[affirmations[currentAffirmationIndex].style]}`}
                  >
                    <div className="relative">
                      <p className="text-xs text-gray-700 leading-relaxed italic mb-2">
                        "{affirmations[currentAffirmationIndex].content}"
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">💝</span>
                          </div>
                        </div>
                        
                        <Heart className="h-3 w-3 text-pink-500" />
                      </div>
                    </div>

                    {/* Heart Animation */}
                    <AnimatePresence>
                      {showHeartAnimation === affirmations[currentAffirmationIndex].id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ 
                            opacity: [0, 1, 1, 0], 
                            scale: [0, 1.2, 1.5, 2],
                            y: [0, -20, -40, -60]
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1 }}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        >
                          <Heart className="h-6 w-6 text-pink-500 fill-current" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Dots indicator - positioned horizontally at bottom */}
                {affirmations.length > 1 && (
                  <div className="flex justify-center items-center mt-2">
                    <div className="flex gap-1">
                      {affirmations.slice(0, 5).map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentAffirmationIndex(index)}
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            index === currentAffirmationIndex ? 'bg-pink-400' : 'bg-pink-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {affirmations.slice(0, 4).map((affirmation) => (
                  <motion.div
                    key={affirmation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCardTap(affirmation.id)}
                    className={`relative p-4 rounded-2xl cursor-pointer transition-transform hover:scale-105 ${cardStyles[affirmation.style]}`}
                  >
                    <div className="relative">
                      <p className="text-sm text-gray-700 leading-relaxed italic mb-2">
                        "{affirmation.content}"
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">💝</span>
                          </div>
                        </div>
                        
                        <Heart className="h-4 w-4 text-pink-500" />
                      </div>
                    </div>

                    {/* Heart Animation */}
                    <AnimatePresence>
                      {showHeartAnimation === affirmation.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ 
                            opacity: [0, 1, 1, 0], 
                            scale: [0, 1.2, 1.5, 2],
                            y: [0, -20, -40, -60]
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1 }}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        >
                          <Heart className="h-6 w-6 text-pink-500 fill-current" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            )}

            {!isCompact && affirmations.length > 4 && (
              <div className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-gray-600 hover:text-gray-800"
                >
                  View all {affirmations.length} affirmations
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Compose Modal */}
      <Dialog open={showComposeModal} onOpenChange={setShowComposeModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-pink-500" />
              Share an Affirmation
            </DialogTitle>
            <DialogDescription className="text-center">
              Share positive and loving words with your partner
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center p-3 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl">
              <p className="text-sm text-gray-700">
                Express your love for <span className="text-pink-600">{appState.partner.name}</span>
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Your affirmation</label>
              <Textarea
                value={newAffirmation.content}
                onChange={(e) => setNewAffirmation(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Tell them something beautiful..."
                className="rounded-xl min-h-[100px] bg-gradient-to-br from-rose-50/50 to-pink-50/50"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Quick ideas</label>
              <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
                {affirmationTemplates.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => handleUseTemplate(template)}
                    className="text-left p-2 text-xs bg-white/60 hover:bg-white/80 rounded-lg border border-gray-200 transition-colors"
                  >
                    {template}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Card style</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(cardStyles).map(([style, className]) => (
                  <button
                    key={style}
                    onClick={() => setNewAffirmation(prev => ({ ...prev, style: style as any }))}
                    className={`h-12 rounded-xl transition-all ${
                      newAffirmation.style === style 
                        ? 'ring-2 ring-pink-400 scale-105' 
                        : 'hover:scale-105'
                    } ${className}`}
                  >
                    <div className="text-xs text-gray-600 capitalize">{style}</div>
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleAddAffirmation}
              disabled={!newAffirmation.content.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500"
            >
              <Heart className="h-4 w-4 mr-2" />
              Share Affirmation
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </BaseWidget>
  );
}