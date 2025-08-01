import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { motion } from 'motion/react';
import { Heart, Plus } from 'lucide-react';
import { AppState } from '../../App';

interface GratitudeEntry {
  id: string;
  gratitude: string;
  affirmation: string;
  author: string;
  date: string;
}

interface GratitudeAffirmationWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

export function GratitudeAffirmationWidget({ appState, onRemove }: GratitudeAffirmationWidgetProps) {
  const [entries, setEntries] = useState<GratitudeEntry[]>([
    {
      id: '1',
      gratitude: 'Your patience when I was stressed today',
      affirmation: 'You handle challenges with such grace',
      author: appState.currentUser.name,
      date: '2024-01-20'
    }
  ]);

  const [newGratitude, setNewGratitude] = useState('');
  const [newAffirmation, setNewAffirmation] = useState('');

  const handleAddEntry = () => {
    if (newGratitude.trim() || newAffirmation.trim()) {
      const entry: GratitudeEntry = {
        id: Date.now().toString(),
        gratitude: newGratitude,
        affirmation: newAffirmation,
        author: appState.currentUser.name,
        date: new Date().toISOString().split('T')[0]
      };

      setEntries(prev => [entry, ...prev]);
      setNewGratitude('');
      setNewAffirmation('');
    }
  };

  return (
    <BaseWidget
      title="Gratitude & Affirmation"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-pink-50 to-rose-50"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-700 mb-1">Grateful for</label>
            <Textarea
              value={newGratitude}
              onChange={(e) => setNewGratitude(e.target.value)}
              placeholder="What are you grateful for today?"
              className="rounded-xl text-xs"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-700 mb-1">Affirmation</label>
            <Textarea
              value={newAffirmation}
              onChange={(e) => setNewAffirmation(e.target.value)}
              placeholder="What do you affirm about your partner?"
              className="rounded-xl text-xs"
              rows={2}
            />
          </div>
        </div>

        <Button
          onClick={handleAddEntry}
          disabled={!newGratitude.trim() && !newAffirmation.trim()}
          size="sm"
          className="w-full rounded-xl bg-gradient-to-r from-pink-400 to-rose-400"
        >
          <Plus className="h-3 w-3 mr-1" />
          Add Entry
        </Button>

        {entries.length > 0 && (
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {entries.slice(0, 3).map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-2 bg-white/60 rounded-lg"
              >
                {entry.gratitude && (
                  <p className="text-xs text-gray-700 mb-1">
                    <span className="text-pink-600">Grateful:</span> {entry.gratitude}
                  </p>
                )}
                {entry.affirmation && (
                  <p className="text-xs text-gray-700">
                    <span className="text-rose-600">Affirm:</span> {entry.affirmation}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-1">{entry.date}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </BaseWidget>
  );
}