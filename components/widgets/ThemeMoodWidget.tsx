import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Input } from '../ui/input';
import { Palette, Smile, Heart } from 'lucide-react';
import { AppState } from '../../App';

interface ThemeMoodWidgetProps {
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  isEditMode?: boolean;
}

const moodEmojis = ['😐', '🙂', '😊', '😄', '🥰'];
const moodLabels = ['neutral', 'okay', 'happy', 'great', 'amazing'];

export function ThemeMoodWidget({ appState, onRemove, size = 'full', isEditMode = false }: ThemeMoodWidgetProps) {
  const [userMood, setUserMood] = useState(3);
  const [userMoodWord, setUserMoodWord] = useState('happy');
  
  // Partner's mood (read-only, simulated data)
  const partnerMood = 2;
  const partnerMoodWord = 'peaceful';

  const isCompact = size === 'half';

  return (
    <BaseWidget
      title="Our Mood"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-indigo-50 to-blue-50"
      size={size}
      isEditMode={isEditMode}
    >
      <div className="space-y-4">
        {/* Partner's Mood (Read-only) */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm">{appState.partner.name[0]}</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm text-gray-800">{appState.partner.name}</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{moodEmojis[partnerMood]}</span>
              <span className="text-sm text-gray-700 capitalize min-w-0 truncate">{partnerMoodWord}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2">
            <div className="flex-1 h-2 bg-gradient-to-r from-pink-100 to-pink-200 rounded-full relative">
              <div 
                className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full transition-all duration-300"
                style={{ width: `${((partnerMood + 1) / 5) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 px-2 py-1 bg-pink-50/50 rounded-lg">
            <span className="text-xs text-gray-600">Last updated: 2 min ago</span>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"></div>
          <Heart className="h-3 w-3 text-indigo-400" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"></div>
        </div>

        {/* User's Mood (Editable) */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm">{appState.currentUser.name[0]}</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm text-gray-800">{appState.currentUser.name} (You)</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{moodEmojis[userMood]}</span>
              <span className="text-sm text-gray-700 capitalize min-w-0 truncate">{userMoodWord}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2">
            <Slider
              value={[userMood]}
              onValueChange={(value) => {
                setUserMood(value[0]);
                setUserMoodWord(moodLabels[value[0]]);
              }}
              max={4}
              step={1}
              className="flex-1"
            />
          </div>

          <Input
            value={userMoodWord}
            onChange={(e) => setUserMoodWord(e.target.value)}
            placeholder="amazing, peaceful, excited..."
            className="rounded-xl text-center text-sm"
          />
        </div>
      </div>
    </BaseWidget>
  );
}