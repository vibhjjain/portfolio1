import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Check } from 'lucide-react';
import { AppState } from '../../App';

interface ChallengeGameWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const challenges = [
  { id: 1, title: 'Cuddle for 2 minutes', icon: '🤗', description: 'Set a timer and just hold each other' },
  { id: 2, title: 'Go for a walk together', icon: '🚶‍♂️', description: 'Take a 10-minute walk without phones' },
  { id: 3, title: 'Share a secret', icon: '🤫', description: 'Tell each other something new' },
  { id: 4, title: 'Dance to one song', icon: '💃', description: 'Pick a song and dance together' },
  { id: 5, title: 'Blindfolded trust walk', icon: '👀', description: 'One person guides, one person trusts' },
  { id: 6, title: 'Cook something together', icon: '👨‍🍳', description: 'Make a simple meal or snack together' },
];

export function ChallengeGameWidget({ appState, onRemove }: ChallengeGameWidgetProps) {
  const [currentChallenge, setCurrentChallenge] = useState(challenges[0]);
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);

  const handleNewChallenge = () => {
    const availableChallenges = challenges.filter(c => !completedChallenges.includes(c.id));
    if (availableChallenges.length > 0) {
      const randomChallenge = availableChallenges[Math.floor(Math.random() * availableChallenges.length)];
      setCurrentChallenge(randomChallenge);
    }
  };

  const handleCompleteChallenge = () => {
    setCompletedChallenges(prev => [...prev, currentChallenge.id]);
    handleNewChallenge();
  };

  return (
    <BaseWidget
      title="Challenge/Game"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-violet-50 to-purple-50"
      headerActions={
        <Button
          size="sm"
          onClick={handleNewChallenge}
          className="h-6 px-2 rounded-full bg-violet-100 hover:bg-violet-200 text-violet-700 border-0"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      }
    >
      <div className="space-y-4">
        <motion.div
          key={currentChallenge.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Card className="p-4 bg-gradient-to-br from-violet-100 to-purple-100 border-0">
            <div className="text-4xl mb-2">{currentChallenge.icon}</div>
            <h3 className="text-sm text-gray-800 mb-2">{currentChallenge.title}</h3>
            <p className="text-xs text-gray-600 mb-4">{currentChallenge.description}</p>
            <Button
              onClick={handleCompleteChallenge}
              size="sm"
              className="rounded-full bg-violet-500 hover:bg-violet-600 text-white"
            >
              <Check className="h-3 w-3 mr-1" />
              Done!
            </Button>
          </Card>
        </motion.div>

        {completedChallenges.length > 0 && (
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-600">
              <Trophy className="h-3 w-3 text-yellow-500" />
              {completedChallenges.length} challenge{completedChallenges.length !== 1 ? 's' : ''} completed today
            </div>
          </div>
        )}
      </div>
    </BaseWidget>
  );
}