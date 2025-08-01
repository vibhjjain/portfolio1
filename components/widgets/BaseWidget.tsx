import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { X } from 'lucide-react';

interface BaseWidgetProps {
  title: string;
  children: React.ReactNode;
  onRemove: () => void;
  className?: string;
  headerActions?: React.ReactNode;
  backgroundColor?: string;
  size?: 'full' | 'half';
  isEditMode?: boolean;
}

export function BaseWidget({ 
  title, 
  children, 
  onRemove, 
  className = '', 
  headerActions,
  backgroundColor = 'bg-white/80',
  size = 'full',
  isEditMode = false
}: BaseWidgetProps) {
  const isCompact = size === 'half';
  
  return (
    <Card className={`border-0 shadow-lg rounded-2xl backdrop-blur-sm ${backgroundColor} ${className} ${isCompact ? 'h-[200px] flex flex-col' : ''} relative`}>
      {/* Edit Mode Remove Button */}
      {isEditMode && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg z-10"
        >
          <X className="h-3 w-3" />
        </Button>
      )}
      
      <div className={`${isCompact ? "p-3 flex-1 flex flex-col" : "p-4"}`}>
        {/* Widget Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className={`${isCompact ? 'text-xs' : 'text-sm'} text-gray-800 truncate`}>{title}</h3>
          <div className="flex items-center gap-2">
            {headerActions}
          </div>
        </div>

        {/* Widget Content */}
        <div className={isCompact ? "flex-1 flex flex-col justify-between" : ""}>
          {children}
        </div>
      </div>
    </Card>
  );
}