import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { 
  Camera, 
  Mail, 
  Heart, 
  MessageCircle, 
  PieChart, 
  MapPin, 
  Trophy, 
  Lightbulb, 
  Calendar,
  Palette,
  Eye,
  BookOpen,
  Gem,
  Wind
} from 'lucide-react';

interface WidgetInfo {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const availableWidgets: WidgetInfo[] = [
  {
    id: 'photo-memory',
    name: 'Photo & Memory',
    description: 'Share photos, videos, and voice clips with beautiful frames',
    icon: <Camera className="h-5 w-5" />,
    color: 'from-pink-400 to-rose-400'
  },
  {
    id: 'love-letters',
    name: 'Love Letters & Notes',
    description: 'Send heartfelt letters and voice messages',
    icon: <Mail className="h-5 w-5" />,
    color: 'from-purple-400 to-indigo-400'
  },
  {
    id: 'daily-affirmations',
    name: 'Daily Affirmations',
    description: 'Share daily affirmations and positive thoughts',
    icon: <Heart className="h-5 w-5" />,
    color: 'from-red-400 to-pink-400'
  },
  {
    id: 'conversation-toolkit',
    name: 'Conversation Toolkit',
    description: 'Daily prompts and active listening exercises',
    icon: <MessageCircle className="h-5 w-5" />,
    color: 'from-blue-400 to-cyan-400'
  },
  {
    id: 'love-languages',
    name: 'Love Languages',
    description: 'Explore and practice your love languages together',
    icon: <PieChart className="h-5 w-5" />,
    color: 'from-green-400 to-emerald-400'
  },
  {
    id: 'shared-location',
    name: 'Shared Location & Status',
    description: 'See where you are and share your current mood',
    icon: <MapPin className="h-5 w-5" />,
    color: 'from-orange-400 to-amber-400'
  },
  {
    id: 'challenge-game',
    name: 'Challenge/Game',
    description: 'Fun bonding activities and couple challenges',
    icon: <Trophy className="h-5 w-5" />,
    color: 'from-violet-400 to-purple-400'
  },
  {
    id: 'relationship-tips',
    name: 'Relationship Tips',
    description: 'Evidence-based advice for stronger relationships',
    icon: <Lightbulb className="h-5 w-5" />,
    color: 'from-yellow-400 to-orange-400'
  },
  {
    id: 'calendar-milestones',
    name: 'Calendar & Milestones',
    description: 'Track important dates and celebrate milestones',
    icon: <Calendar className="h-5 w-5" />,
    color: 'from-teal-400 to-green-400'
  },
  {
    id: 'theme-mood',
    name: 'Theme & Mood',
    description: 'Customize your dashboard and share your mood',
    icon: <Palette className="h-5 w-5" />,
    color: 'from-indigo-400 to-blue-400'
  },
  {
    id: 'soul-gazing',
    name: 'Soul-Gazing',
    description: 'Guided eye-contact ritual for deeper connection',
    icon: <Eye className="h-5 w-5" />,
    color: 'from-rose-400 to-pink-400'
  },
  {
    id: 'secret-swap-journal',
    name: 'Secret-Swap Journal',
    description: 'Weekly secret sharing and reflection',
    icon: <BookOpen className="h-5 w-5" />,
    color: 'from-emerald-400 to-teal-400'
  },
  {
    id: 'gems-prompt',
    name: 'GEMS Prompt',
    description: 'Daily three-step check-in for mindful connection',
    icon: <Gem className="h-5 w-5" />,
    color: 'from-amber-400 to-yellow-400'
  },
  {
    id: 'breathing-together',
    name: 'Two-as-One Breathing',
    description: 'Guided breathing session to sync your energy',
    icon: <Wind className="h-5 w-5" />,
    color: 'from-cyan-400 to-blue-400'
  },
  {
    id: 'gratitude-affirmation',
    name: 'Gratitude & Affirmation',
    description: 'Evening ritual to share gratitude and affirmations',
    icon: <Heart className="h-5 w-5" />,
    color: 'from-pink-400 to-rose-400'
  }
];

interface WidgetGalleryProps {
  currentWidgets: string[];
  onAddWidget: (widgetId: string) => void;
}

export function WidgetGallery({ currentWidgets, onAddWidget }: WidgetGalleryProps) {
  return (
    <div className="space-y-3">
      {availableWidgets.map((widget) => {
        const isAdded = currentWidgets.includes(widget.id);
        
        return (
          <Card 
            key={widget.id} 
            className="p-4 border-0 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${widget.color} text-white flex-shrink-0`}>
                {widget.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm text-gray-800 mb-1">{widget.name}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{widget.description}</p>
              </div>
              <Button
                onClick={() => onAddWidget(widget.id)}
                disabled={isAdded}
                size="sm"
                className={`flex-shrink-0 rounded-lg text-xs ${
                  isAdded 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white border-0'
                }`}
              >
                {isAdded ? 'Added' : 'Add'}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}