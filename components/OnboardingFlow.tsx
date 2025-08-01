import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Camera, Sparkles } from 'lucide-react';
import { Partner } from '../App';

interface OnboardingFlowProps {
  onComplete: (currentUser: Partner, partner: Partner) => void;
}

const loveLanguages = [
  { id: 'words', label: 'Words of Affirmation', emoji: '💬' },
  { id: 'acts', label: 'Acts of Service', emoji: '🤝' },
  { id: 'gifts', label: 'Receiving Gifts', emoji: '🎁' },
  { id: 'time', label: 'Quality Time', emoji: '⏰' },
  { id: 'touch', label: 'Physical Touch', emoji: '🤗' }
];

const feelLovedOptions = [
  'Quality Time', 'Thoughtful Gifts', 'Affirmations', 'Touch', 
  'Support', 'Surprises', 'Playfulness', 'Deep Conversations',
  'Acts of Service', 'Adventure Together'
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [currentUser, setCurrentUser] = useState<Partial<Partner>>({
    name: '',
    avatar: '',
    loveLanguages: [],
    howYouFeelLoved: []
  });
  const [partner, setPartner] = useState<Partial<Partner>>({
    name: '',
    avatar: '',
    loveLanguages: [],
    howYouFeelLoved: []
  });

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      onComplete(
        currentUser as Partner,
        partner as Partner
      );
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFileUpload = (file: File, isCurrentUser: boolean) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (isCurrentUser) {
        setCurrentUser(prev => ({ ...prev, avatar: result }));
      } else {
        setPartner(prev => ({ ...prev, avatar: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleLoveLanguage = (languageId: string, isCurrentUser: boolean) => {
    const setter = isCurrentUser ? setCurrentUser : setPartner;
    setter(prev => ({
      ...prev,
      loveLanguages: prev.loveLanguages?.includes(languageId)
        ? prev.loveLanguages.filter(id => id !== languageId)
        : [...(prev.loveLanguages || []), languageId]
    }));
  };

  const toggleFeelLoved = (option: string, isCurrentUser: boolean) => {
    const setter = isCurrentUser ? setCurrentUser : setPartner;
    setter(prev => {
      const current = prev.howYouFeelLoved || [];
      if (current.includes(option)) {
        return { ...prev, howYouFeelLoved: current.filter(o => o !== option) };
      } else if (current.length < 3) {
        return { ...prev, howYouFeelLoved: [...current, option] };
      }
      return prev;
    });
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return currentUser.name && partner.name;
      case 2:
        return true; // Optional step
      case 3:
        return currentUser.loveLanguages?.length || 0 > 0;
      case 4:
        return partner.loveLanguages?.length || 0 > 0;
      case 5:
        return currentUser.howYouFeelLoved?.length || 0 > 0;
      case 6:
        return partner.howYouFeelLoved?.length || 0 > 0;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 backdrop-blur-sm bg-white/80 border-0 shadow-xl rounded-3xl">
              {step === 1 && (
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full">
                      <Heart className="h-8 w-8 text-pink-500" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl text-gray-800 mb-2">Welcome to your love space</h2>
                    <p className="text-sm text-gray-600">Let's get to know you both</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Your name</label>
                      <Input
                        value={currentUser.name || ''}
                        onChange={(e) => setCurrentUser(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Alex"
                        className="rounded-xl bg-white/80 border-pink-200 focus:border-pink-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Your partner's name</label>
                      <Input
                        value={partner.name || ''}
                        onChange={(e) => setPartner(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Jamie"
                        className="rounded-xl bg-white/80 border-pink-200 focus:border-pink-300"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full">
                      <Camera className="h-8 w-8 text-blue-500" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl text-gray-800 mb-2">Add your photos</h2>
                    <p className="text-sm text-gray-600">Share a selfie to personalize your space</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">{currentUser.name}'s photo</label>
                      <div className="flex items-center gap-3">
                        {currentUser.avatar && (
                          <img src={currentUser.avatar} alt="Your avatar" className="w-12 h-12 rounded-full object-cover" />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], true)}
                          className="text-sm text-gray-600"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">{partner.name}'s photo</label>
                      <div className="flex items-center gap-3">
                        {partner.avatar && (
                          <img src={partner.avatar} alt="Partner avatar" className="w-12 h-12 rounded-full object-cover" />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], false)}
                          className="text-sm text-gray-600"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {(step === 3 || step === 4) && (
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-green-100 to-blue-100 rounded-full">
                      <Heart className="h-8 w-8 text-green-500" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl text-gray-800 mb-2">
                      {step === 3 ? `${currentUser.name}'s` : `${partner.name}'s`} Love Languages
                    </h2>
                    <p className="text-sm text-gray-600">How do you prefer to give and receive love?</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {loveLanguages.map((lang) => {
                      const isSelected = step === 3 
                        ? currentUser.loveLanguages?.includes(lang.id)
                        : partner.loveLanguages?.includes(lang.id);
                      
                      return (
                        <button
                          key={lang.id}
                          onClick={() => toggleLoveLanguage(lang.id, step === 3)}
                          className={`p-3 rounded-xl text-left transition-all ${
                            isSelected 
                              ? 'bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-pink-300 scale-105' 
                              : 'bg-white/60 border border-gray-200 hover:bg-white/80'
                          }`}
                        >
                          <div className="text-lg mb-1">{lang.emoji}</div>
                          <div className="text-xs text-gray-700">{lang.label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(step === 5 || step === 6) && (
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full">
                      <Sparkles className="h-8 w-8 text-purple-500" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl text-gray-800 mb-2">
                      How does {step === 5 ? currentUser.name : partner.name} feel most loved?
                    </h2>
                    <p className="text-sm text-gray-600">Pick up to 3 ways you feel most loved</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {feelLovedOptions.map((option) => {
                      const isSelected = step === 5 
                        ? currentUser.howYouFeelLoved?.includes(option)
                        : partner.howYouFeelLoved?.includes(option);
                      const count = step === 5 
                        ? currentUser.howYouFeelLoved?.length || 0
                        : partner.howYouFeelLoved?.length || 0;
                      
                      return (
                        <button
                          key={option}
                          onClick={() => toggleFeelLoved(option, step === 5)}
                          disabled={!isSelected && count >= 3}
                          className={`p-2 rounded-lg text-xs transition-all ${
                            isSelected 
                              ? 'bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-pink-300' 
                              : count >= 3 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-white/60 border border-gray-200 hover:bg-white/80'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-gray-500">
                    {step === 5 ? currentUser.howYouFeelLoved?.length || 0 : partner.howYouFeelLoved?.length || 0}/3 selected
                  </p>
                </div>
              )}

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={step === 1}
                  className="rounded-xl"
                >
                  Previous
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 border-0"
                >
                  {step === 6 ? 'Create Dashboard' : 'Next'}
                </Button>
              </div>

              <div className="flex justify-center mt-4">
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all ${
                        i <= step ? 'bg-pink-400' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}