import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { motion } from 'motion/react';
import { Gem, Sun, MessageCircle, Heart } from 'lucide-react';
import { AppState } from '../../App';

interface GemsPromptWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const steps = [
  { id: 'share', title: 'Share a Highlight', icon: Sun, description: 'What was the best part of your day?' },
  { id: 'ask', title: 'Ask Questions', icon: MessageCircle, description: 'Partner asks three thoughtful questions' },
  { id: 'reflect', title: 'Reflect Together', icon: Heart, description: 'Share what you learned about each other' }
];

export function GemsPromptWidget({ appState, onRemove }: GemsPromptWidgetProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<string[]>(['', '', '']);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete the session
      setCurrentStep(0);
      setResponses(['', '', '']);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateResponse = (value: string) => {
    const newResponses = [...responses];
    newResponses[currentStep] = value;
    setResponses(newResponses);
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <BaseWidget
      title="GEMS Prompt"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-amber-50 to-yellow-50"
    >
      <div className="space-y-4">
        {/* Progress indicator */}
        <div className="flex justify-center gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep ? 'bg-amber-400' : 'bg-amber-200'
              }`}
            />
          ))}
        </div>

        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-3"
        >
          <div className="text-center p-3 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Icon className="h-5 w-5 text-amber-600" />
              <h3 className="text-sm text-gray-800">{currentStepData.title}</h3>
            </div>
            <p className="text-xs text-gray-700">{currentStepData.description}</p>
          </div>

          <Textarea
            value={responses[currentStep]}
            onChange={(e) => updateResponse(e.target.value)}
            placeholder={
              currentStep === 0 ? "Share your highlight..." :
              currentStep === 1 ? "What questions came up?" :
              "What did you learn about each other?"
            }
            className="rounded-xl bg-amber-50/50"
            rows={3}
          />

          <div className="flex gap-2">
            <Button
              onClick={handleBack}
              disabled={currentStep === 0}
              variant="outline"
              size="sm"
              className="flex-1 rounded-xl"
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!responses[currentStep].trim()}
              size="sm"
              className="flex-1 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400"
            >
              {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
            </Button>
          </div>
        </motion.div>
      </div>
    </BaseWidget>
  );
}