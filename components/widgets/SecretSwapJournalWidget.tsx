import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { motion } from 'motion/react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { AppState } from '../../App';

interface SecretSwapJournalWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const weeklyPrompts = [
  "What's a childhood memory that still makes you smile?",
  "What's something you've never told anyone?",
  "What's a dream you've never shared out loud?",
  "What's something that scares you but excites you?",
  "What's a moment when you felt truly proud of yourself?"
];

export function SecretSwapJournalWidget({ appState, onRemove }: SecretSwapJournalWidgetProps) {
  const [currentPrompt] = useState(weeklyPrompts[0]);
  const [yourSecret, setYourSecret] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
  };

  return (
    <BaseWidget
      title="Secret-Swap Journal"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-emerald-50 to-teal-50"
    >
      <div className="space-y-4">
        <div className="text-center p-3 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-xl">
          <h3 className="text-sm text-gray-800 mb-2">This Week's Prompt</h3>
          <p className="text-xs text-gray-700 italic">"{currentPrompt}"</p>
        </div>

        {!isRevealed ? (
          <div className="space-y-3">
            <Card className="p-4 bg-white/60 border-0">
              <div className="text-center">
                <BookOpen className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm text-gray-700 mb-2">Write your secret</p>
                <Textarea
                  value={yourSecret}
                  onChange={(e) => setYourSecret(e.target.value)}
                  placeholder="Share something meaningful..."
                  className="rounded-xl"
                  rows={3}
                />
              </div>
            </Card>

            <Button
              onClick={handleReveal}
              disabled={!yourSecret.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400"
            >
              Ready to Swap Secrets
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <Card className="p-3 bg-gradient-to-br from-emerald-100 to-teal-100 border-0">
                <p className="text-xs text-emerald-700 mb-1">{appState.currentUser.name}'s secret:</p>
                <p className="text-sm text-gray-700 italic">"{yourSecret}"</p>
              </Card>
              
              <Card className="p-3 bg-gradient-to-br from-teal-100 to-emerald-100 border-0">
                <p className="text-xs text-teal-700 mb-1">{appState.partner.name}'s secret:</p>
                <p className="text-sm text-gray-700 italic">"I've always wanted to learn to play the piano, but I'm afraid I'm too old to start now."</p>
              </Card>
            </div>

            <p className="text-xs text-gray-600 text-center">Secrets revealed! Share your thoughts together.</p>
          </div>
        )}
      </div>
    </BaseWidget>
  );
}