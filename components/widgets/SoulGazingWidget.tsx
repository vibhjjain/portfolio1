import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { motion } from 'motion/react';
import { Eye, Play, Pause } from 'lucide-react';
import { AppState } from '../../App';

interface SoulGazingWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

export function SoulGazingWidget({ appState, onRemove }: SoulGazingWidgetProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
    // In a real app, this would start the actual timer
  };

  const handleStop = () => {
    setIsActive(false);
    setTimeLeft(120);
  };

  return (
    <BaseWidget
      title="Soul-Gazing"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-rose-50 to-pink-50"
    >
      <div className="space-y-4">
        <div className="text-center">
          <div className="relative mb-4">
            {/* Eye circles with heart rhythm animation */}
            <motion.div
              animate={isActive ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
              className="flex justify-center gap-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-rose-200 to-pink-200 rounded-full flex items-center justify-center">
                <Eye className="h-6 w-6 text-rose-600" />
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full flex items-center justify-center">
                <Eye className="h-6 w-6 text-pink-600" />
              </div>
            </motion.div>
          </div>

          <div className="text-2xl mb-2">{formatTime(timeLeft)}</div>
          
          {!isActive ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-700">Two-minute eye contact ritual</p>
              <p className="text-xs text-gray-600">Look into each other's eyes and breathe together</p>
              <Button
                onClick={handleStart}
                className="rounded-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500"
              >
                <Play className="h-4 w-4 mr-2" />
                Begin Soul-Gazing
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-gray-700">Breathe together...</p>
              <Button
                onClick={handleStop}
                variant="outline"
                className="rounded-full"
              >
                <Pause className="h-4 w-4 mr-2" />
                Stop
              </Button>
            </div>
          )}
        </div>
      </div>
    </BaseWidget>
  );
}