import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { motion } from 'motion/react';
import { Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import { AppState } from '../../App';

interface RelationshipTipsWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const tips = [
  {
    title: "Practice Active Listening",
    content: "When your partner is speaking, focus entirely on understanding their perspective rather than preparing your response.",
    category: "Communication"
  },
  {
    title: "Express Gratitude Daily",
    content: "Take a moment each day to acknowledge something specific your partner did that you appreciate.",
    category: "Appreciation"
  },
  {
    title: "Create Rituals Together",
    content: "Establish small daily or weekly rituals that are uniquely yours as a couple.",
    category: "Connection"
  }
];

export function RelationshipTipsWidget({ appState, onRemove }: RelationshipTipsWidgetProps) {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const currentTip = tips[currentTipIndex];

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % tips.length);
  };

  const prevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + tips.length) % tips.length);
  };

  return (
    <BaseWidget
      title="Relationship Tips"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-yellow-50 to-orange-50"
    >
      <div className="space-y-3">
        <motion.div
          key={currentTipIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-4 bg-gradient-to-br from-yellow-100 to-orange-100 border-0">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-yellow-500 rounded-lg">
                <Lightbulb className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-orange-600 mb-1">{currentTip.category}</div>
                <h3 className="text-sm text-gray-800 mb-2">{currentTip.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{currentTip.content}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="flex items-center justify-between">
          <Button
            size="sm"
            variant="outline"
            onClick={prevTip}
            className="rounded-full border-orange-200"
          >
            <ChevronLeft className="h-3 w-3" />
          </Button>
          
          <div className="flex gap-1">
            {tips.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentTipIndex ? 'bg-orange-400' : 'bg-orange-200'
                }`}
              />
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={nextTip}
            className="rounded-full border-orange-200"
          >
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </BaseWidget>
  );
}