import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { motion } from 'motion/react';
import { Wind, Play, Pause } from 'lucide-react';
import { AppState } from '../../App';

interface BreathingTogetherWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

export function BreathingTogetherWidget({ appState, onRemove }: BreathingTogetherWidgetProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
  };

  const handleStop = () => {
    setIsActive(false);
    setTimeLeft(180);
  };

  return (
    <BaseWidget
      title="Two-as-One Breathing"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-cyan-50 to-blue-50"
    >
      <div className="space-y-4">
        <div className="text-center">
          <div className="relative mb-4 flex justify-center">
            {/* Breathing circles */}
            <motion.div
              animate={isActive ? { 
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              } : {}}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-20 h-20 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full flex items-center justify-center"
            >
              <motion.div
                animate={isActive ? { 
                  scale: [1, 0.8, 1]
                } : {}}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-12 h-12 bg-gradient-to-br from-blue-300 to-cyan-300 rounded-full flex items-center justify-center"
              >
                <Wind className="h-6 w-6 text-white" />
              </motion.div>
            </motion.div>
          </div>

          <div className="text-2xl mb-2">{formatTime(timeLeft)}</div>
          
          {!isActive ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-700">Guided breathing session</p>
              <p className="text-xs text-gray-600">Breathe in sync with each other for 3 minutes</p>
              <Button
                onClick={handleStart}
                className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-500 hover:to-blue-500"
              >
                <Play className="h-4 w-4 mr-2" />
                Begin Breathing
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-gray-700">Breathe together...</p>
              <p className="text-xs text-gray-600">In... and out... in sync</p>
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