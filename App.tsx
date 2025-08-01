import React, { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { Dashboard } from './components/Dashboard';

export interface Partner {
  name: string;
  avatar?: string;
  loveLanguages: string[];
  howYouFeelLoved: string[];
}

export interface AppState {
  isOnboarded: boolean;
  currentUser: Partner;
  partner: Partner;
  dashboardBackground: string;
  widgets: string[];
}

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    isOnboarded: false,
    currentUser: { name: '', loveLanguages: [], howYouFeelLoved: [] },
    partner: { name: '', loveLanguages: [], howYouFeelLoved: [] },
    dashboardBackground: 'gradient-sunset',
    widgets: []
  });

  // Check if user has completed onboarding
  useEffect(() => {
    const savedState = localStorage.getItem('couplesAppState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setAppState(parsed);
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (appState.isOnboarded) {
      localStorage.setItem('couplesAppState', JSON.stringify(appState));
    }
  }, [appState]);

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const completeOnboarding = (currentUser: Partner, partner: Partner) => {
    const defaultWidgets = [
      'theme-mood',
      'photo-memory',
      'love-letters', 
      'daily-affirmations',
      'conversation-toolkit',
      'love-languages',
      'shared-location'
    ];

    updateAppState({
      isOnboarded: true,
      currentUser,
      partner,
      widgets: defaultWidgets
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {!appState.isOnboarded ? (
        <OnboardingFlow onComplete={completeOnboarding} />
      ) : (
        <Dashboard appState={appState} updateAppState={updateAppState} />
      )}
    </div>
  );
}