import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, RotateCcw, Edit, Send } from 'lucide-react';
import { AppState } from '../../App';

interface ConversationToolkitWidgetProps {
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  isEditMode?: boolean;
}

const dailyPrompts = [
  "I feel happiest when...",
  "Something I've been thinking about lately is...",
  "I feel grateful for you because...",
  "One way you've changed me for the better is...",
  "I feel most supported when...",
  "Something I want to explore together is...",
  "I feel loved when you...",
  "A dream I have for us is...",
  "I appreciate how you...",
  "Something I learned about myself recently is..."
];

interface Reflection {
  prompt: string;
  userResponse: string;
  partnerResponse: string;
  date: string;
}

export function ConversationToolkitWidget({ appState, onRemove, size = 'full', isEditMode = false }: ConversationToolkitWidgetProps) {
  const [currentPrompt, setCurrentPrompt] = useState(dailyPrompts[0]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userResponse, setUserResponse] = useState('');
  const [partnerResponse, setPartnerResponse] = useState('');
  const [mode, setMode] = useState<'prompt' | 'listening'>('prompt');
  const [reflections, setReflections] = useState<Reflection[]>([]);

  const handleNewPrompt = () => {
    const randomPrompt = dailyPrompts[Math.floor(Math.random() * dailyPrompts.length)];
    setCurrentPrompt(randomPrompt);
    setUserResponse('');
    setPartnerResponse('');
    setIsFlipped(false);
    setMode('prompt');
  };

  const handleFlipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const handleStartListening = () => {
    setMode('listening');
  };

  const handleSaveReflection = () => {
    if (userResponse.trim() || partnerResponse.trim()) {
      const reflection: Reflection = {
        prompt: currentPrompt,
        userResponse,
        partnerResponse,
        date: new Date().toISOString().split('T')[0]
      };
      setReflections(prev => [reflection, ...prev]);
      handleNewPrompt();
    }
  };

  return (
    <BaseWidget
      title="Conversation Toolkit"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-blue-50 to-cyan-50"
      size={size}
      isEditMode={isEditMode}
      headerActions={
        <Button
          size="sm"
          onClick={handleNewPrompt}
          className="h-6 px-2 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-700 border-0"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      }
    >
      <div className="space-y-4">
        {mode === 'prompt' && (
          <motion.div
            layout
            className="relative"
          >
            {/* Flip Card */}
            <motion.div
              className="relative w-full h-32 cursor-pointer"
              onClick={handleFlipCard}
              style={{ perspective: 1000 }}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front of card */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl p-4 flex items-center justify-center border border-blue-200"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="text-center">
                    <MessageCircle className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-700">Daily Prompt</p>
                    <p className="text-xs text-gray-500 mt-1">Tap to reveal</p>
                  </div>
                </div>

                {/* Back of card */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl p-4 flex items-center justify-center border border-cyan-200"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div className="text-center">
                    <p className="text-sm text-gray-800 italic">"{currentPrompt}"</p>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartListening();
                      }}
                      className="mt-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white text-xs"
                    >
                      Start Sharing
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {mode === 'listening' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="text-center p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
              <p className="text-sm text-gray-700 italic">"{currentPrompt}"</p>
            </div>

            {/* Split View for Active Listening */}
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">{appState.currentUser.name[0]}</span>
                  </div>
                  <label className="text-sm text-gray-700">{appState.currentUser.name}'s thoughts</label>
                </div>
                <Textarea
                  value={userResponse}
                  onChange={(e) => setUserResponse(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="rounded-xl bg-blue-50/50 border-blue-200 text-sm"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">{appState.partner.name[0]}</span>
                  </div>
                  <label className="text-sm text-gray-700">{appState.partner.name}'s reflection</label>
                </div>
                <Textarea
                  value={partnerResponse}
                  onChange={(e) => setPartnerResponse(e.target.value)}
                  placeholder="What questions or thoughts come up?"
                  className="rounded-xl bg-pink-50/50 border-pink-200 text-sm"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => setMode('prompt')}
                variant="outline"
                size="sm"
                className="flex-1 rounded-xl"
              >
                Back to Prompt
              </Button>
              <Button
                onClick={handleSaveReflection}
                size="sm"
                disabled={!userResponse.trim() && !partnerResponse.trim()}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-500 hover:to-cyan-500"
              >
                <Send className="h-3 w-3 mr-1" />
                Save
              </Button>
            </div>
          </motion.div>
        )}

        {/* Recent Reflections */}
        {reflections.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs text-gray-600">Recent Conversations</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {reflections.slice(0, 2).map((reflection, index) => (
                <Card key={index} className="p-2 bg-white/60 border-0 rounded-lg">
                  <p className="text-xs text-gray-700 italic mb-1">"{reflection.prompt}"</p>
                  <p className="text-xs text-gray-500">{reflection.date}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseWidget>
  );
}