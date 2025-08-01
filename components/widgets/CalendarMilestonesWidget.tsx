import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Calendar, Heart, Gift } from 'lucide-react';
import { AppState } from '../../App';

interface CalendarMilestonesWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const upcomingEvents = [
  { date: '2024-02-14', title: 'Valentine\'s Day', type: 'special', icon: '💕' },
  { date: '2024-02-20', title: 'Our 6 Month Anniversary', type: 'anniversary', icon: '🎉' },
  { date: '2024-03-15', title: 'Date Night', type: 'planned', icon: '🍽️' }
];

export function CalendarMilestonesWidget({ appState, onRemove }: CalendarMilestonesWidgetProps) {
  const [currentDate] = useState(new Date());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getDaysUntil = (dateString: string) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <BaseWidget
      title="Calendar & Milestones"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-teal-50 to-green-50"
    >
      <div className="space-y-3">
        {upcomingEvents.map((event, index) => {
          const daysUntil = getDaysUntil(event.date);
          
          return (
            <div key={index} className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
              <div className="text-2xl">{event.icon}</div>
              <div className="flex-1">
                <h3 className="text-sm text-gray-800">{event.title}</h3>
                <p className="text-xs text-gray-600">
                  {formatDate(event.date)} • {daysUntil} days
                </p>
              </div>
              {event.type === 'anniversary' && (
                <Heart className="h-4 w-4 text-pink-500" />
              )}
            </div>
          );
        })}

        <div className="text-center pt-2">
          <Button
            size="sm"
            variant="outline"
            className="rounded-xl text-xs"
          >
            <Calendar className="h-3 w-3 mr-1" />
            View Full Calendar
          </Button>
        </div>
      </div>
    </BaseWidget>
  );
}