import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { motion } from 'motion/react';
import { Heart, Gift, Clock, MessageCircle, Hand, CheckCircle } from 'lucide-react';
import { AppState } from '../../App';

interface LoveLanguagesWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const loveLanguageIcons = {
  words: MessageCircle,
  acts: Hand,
  gifts: Gift,
  time: Clock,
  touch: Heart
};

const loveLanguageData = {
  words: { name: 'Words of Affirmation', color: 'from-blue-400 to-cyan-400', emoji: '💬' },
  acts: { name: 'Acts of Service', color: 'from-green-400 to-emerald-400', emoji: '🤝' },
  gifts: { name: 'Receiving Gifts', color: 'from-purple-400 to-pink-400', emoji: '🎁' },
  time: { name: 'Quality Time', color: 'from-orange-400 to-yellow-400', emoji: '⏰' },
  touch: { name: 'Physical Touch', color: 'from-red-400 to-pink-400', emoji: '🤗' }
};

const dailyRituals = {
  words: [
    'Send a heartfelt text message',
    'Leave a love note in their bag',
    'Give them a genuine compliment',
    'Tell them what you appreciate about them'
  ],
  acts: [
    'Make their favorite drink',
    'Handle one of their chores',
    'Plan their day to reduce stress',
    'Prepare a surprise meal'
  ],
  gifts: [
    'Pick up their favorite snack',
    'Bring home a small flower',
    'Give them something that reminds you of them',
    'Create a playlist for them'
  ],
  time: [
    'Have phone-free dinner together',
    'Take a walk without distractions',
    'Watch their favorite show together',
    'Ask about their day and really listen'
  ],
  touch: [
    'Give them a 30-second hug',
    'Hold hands during a walk',
    'Give them a shoulder massage',
    'Cuddle while watching TV'
  ]
};

export function LoveLanguagesWidget({ appState, onRemove }: LoveLanguagesWidgetProps) {
  const [completedRituals, setCompletedRituals] = useState<string[]>([]);
  const [todaysRitual, setTodaysRitual] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const getTodaysRitual = (language: string) => {
    const rituals = dailyRituals[language as keyof typeof dailyRituals] || [];
    return rituals[Math.floor(Math.random() * rituals.length)];
  };

  const handleTryRitual = () => {
    const allLanguages = [...appState.currentUser.loveLanguages, ...appState.partner.loveLanguages];
    const randomLanguage = allLanguages[Math.floor(Math.random() * allLanguages.length)];
    const ritual = getTodaysRitual(randomLanguage);
    setTodaysRitual(ritual);
    setSelectedLanguage(randomLanguage);
  };

  const handleCompleteRitual = () => {
    if (todaysRitual) {
      setCompletedRituals(prev => [...prev, todaysRitual]);
      setTodaysRitual(null);
      setSelectedLanguage(null);
    }
  };

  const getLanguagePercentage = (language: string, isCurrentUser: boolean) => {
    const user = isCurrentUser ? appState.currentUser : appState.partner;
    const total = user.loveLanguages.length;
    return total > 0 ? Math.round((user.loveLanguages.includes(language) ? 1 : 0) / total * 100) : 0;
  };

  return (
    <BaseWidget
      title="Love Languages"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-green-50 to-emerald-50"
      headerActions={
        <Button
          size="sm"
          onClick={handleTryRitual}
          className="h-6 px-2 rounded-full bg-green-100 hover:bg-green-200 text-green-700 border-0 text-xs"
        >
          Try a Ritual
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Love Languages Visualization */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Current User */}
            <div className="space-y-2">
              <h4 className="text-xs text-gray-600">{appState.currentUser.name}</h4>
              <div className="space-y-1">
                {Object.entries(loveLanguageData).map(([key, data]) => {
                  const isActive = appState.currentUser.loveLanguages.includes(key);
                  const Icon = loveLanguageIcons[key as keyof typeof loveLanguageIcons];
                  
                  return (
                    <div key={key} className="flex items-center gap-2">
                      <div className={`p-1 rounded ${isActive ? `bg-gradient-to-r ${data.color}` : 'bg-gray-200'}`}>
                        <Icon className={`h-3 w-3 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                      </div>
                      <div className="flex-1">
                        <div className={`h-1 rounded-full ${isActive ? `bg-gradient-to-r ${data.color}` : 'bg-gray-200'}`} />
                      </div>
                      <span className="text-xs">{data.emoji}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Partner */}
            <div className="space-y-2">
              <h4 className="text-xs text-gray-600">{appState.partner.name}</h4>
              <div className="space-y-1">
                {Object.entries(loveLanguageData).map(([key, data]) => {
                  const isActive = appState.partner.loveLanguages.includes(key);
                  const Icon = loveLanguageIcons[key as keyof typeof loveLanguageIcons];
                  
                  return (
                    <div key={key} className="flex items-center gap-2">
                      <span className="text-xs">{data.emoji}</span>
                      <div className="flex-1">
                        <div className={`h-1 rounded-full ${isActive ? `bg-gradient-to-l ${data.color}` : 'bg-gray-200'}`} />
                      </div>
                      <div className={`p-1 rounded ${isActive ? `bg-gradient-to-r ${data.color}` : 'bg-gray-200'}`}>
                        <Icon className={`h-3 w-3 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Today's Ritual */}
        {todaysRitual && selectedLanguage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-gradient-to-r from-white/80 to-green-50/80 rounded-xl border border-green-200"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${loveLanguageData[selectedLanguage as keyof typeof loveLanguageData].color}`}>
                {React.createElement(loveLanguageIcons[selectedLanguage as keyof typeof loveLanguageIcons], {
                  className: "h-4 w-4 text-white"
                })}
              </div>
              <div className="flex-1">
                <h4 className="text-sm text-gray-800 mb-1">Today's Love Ritual</h4>
                <p className="text-xs text-gray-600 mb-3">{todaysRitual}</p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleCompleteRitual}
                    className="rounded-lg bg-green-500 hover:bg-green-600 text-white text-xs"
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Done
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleTryRitual}
                    className="rounded-lg text-xs"
                  >
                    Different one
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Completed Rituals Today */}
        {completedRituals.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs text-gray-600">Completed Today</h4>
            <div className="space-y-1">
              {completedRituals.slice(-2).map((ritual, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 p-2 bg-green-100/60 rounded-lg"
                >
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-gray-700">{ritual}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Love Language Legend */}
        <div className="text-center">
          <div className="grid grid-cols-5 gap-1">
            {Object.entries(loveLanguageData).map(([key, data]) => (
              <div key={key} className="text-center">
                <div className={`mx-auto w-6 h-6 rounded-full bg-gradient-to-r ${data.color} flex items-center justify-center mb-1`}>
                  <span className="text-xs text-white">{data.emoji}</span>
                </div>
                <p className="text-xs text-gray-600" style={{ fontSize: '10px' }}>
                  {data.name.split(' ')[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BaseWidget>
  );
}