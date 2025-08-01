import React from 'react';
import { AppState } from '../App';
import { PhotoMemoryWidget } from './widgets/PhotoMemoryWidget';
import { LoveLettersWidget } from './widgets/LoveLettersWidget';
import { DailyAffirmationsWidget } from './widgets/DailyAffirmationsWidget';
import { ConversationToolkitWidget } from './widgets/ConversationToolkitWidget';
import { LoveLanguagesWidget } from './widgets/LoveLanguagesWidget';
import { SharedLocationWidget } from './widgets/SharedLocationWidget';
import { ChallengeGameWidget } from './widgets/ChallengeGameWidget';
import { RelationshipTipsWidget } from './widgets/RelationshipTipsWidget';
import { CalendarMilestonesWidget } from './widgets/CalendarMilestonesWidget';
import { ThemeMoodWidget } from './widgets/ThemeMoodWidget';
import { SoulGazingWidget } from './widgets/SoulGazingWidget';
import { SecretSwapJournalWidget } from './widgets/SecretSwapJournalWidget';
import { GemsPromptWidget } from './widgets/GemsPromptWidget';
import { BreathingTogetherWidget } from './widgets/BreathingTogetherWidget';
import { GratitudeAffirmationWidget } from './widgets/GratitudeAffirmationWidget';

interface WidgetRendererProps {
  widgetId: string;
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  openMode?: boolean;
  isEditMode?: boolean;
}

export function WidgetRenderer({ widgetId, appState, onRemove, size = 'full', openMode = false, isEditMode = false }: WidgetRendererProps) {
  const commonProps = {
    appState,
    onRemove,
    size,
    isEditMode
  };

  switch (widgetId) {
    case 'photo-memory':
      return <PhotoMemoryWidget {...commonProps} />;
    case 'love-letters':
      return <LoveLettersWidget {...commonProps} openMode={openMode} />;
    case 'daily-affirmations':
      return <DailyAffirmationsWidget {...commonProps} />;
    case 'conversation-toolkit':
      return <ConversationToolkitWidget {...commonProps} />;
    case 'love-languages':
      return <LoveLanguagesWidget {...commonProps} />;
    case 'shared-location':
      return <SharedLocationWidget {...commonProps} />;
    case 'challenge-game':
      return <ChallengeGameWidget {...commonProps} />;
    case 'relationship-tips':
      return <RelationshipTipsWidget {...commonProps} />;
    case 'calendar-milestones':
      return <CalendarMilestonesWidget {...commonProps} />;
    case 'theme-mood':
      return <ThemeMoodWidget {...commonProps} />;
    case 'soul-gazing':
      return <SoulGazingWidget {...commonProps} />;
    case 'secret-swap-journal':
      return <SecretSwapJournalWidget {...commonProps} />;
    case 'gems-prompt':
      return <GemsPromptWidget {...commonProps} />;
    case 'breathing-together':
      return <BreathingTogetherWidget {...commonProps} />;
    case 'gratitude-affirmation':
      return <GratitudeAffirmationWidget {...commonProps} />;
    default:
      return null;
  }
}