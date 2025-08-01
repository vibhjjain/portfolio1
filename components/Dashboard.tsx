import React, { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Plus, Settings, Calendar, Edit3, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { AppState } from '../App';
import { WidgetGallery } from './WidgetGallery';
import { WidgetRenderer } from './WidgetRenderer';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface DashboardProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
}

interface WidgetItem {
  id: string;
  size: 'full' | 'half';
}

interface DraggableWidgetProps {
  widget: WidgetItem;
  index: number;
  moveWidget: (dragIndex: number, hoverIndex: number) => void;
  appState: AppState;
  onRemove: (widgetId: string) => void;
  isEditMode: boolean;
}

const backgrounds = {
  'gradient-sunset': 'bg-gradient-to-br from-pink-100 via-orange-50 to-purple-100',
  'gradient-ocean': 'bg-gradient-to-br from-blue-100 via-cyan-50 to-green-100',
  'gradient-lavender': 'bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100',
  'gradient-mint': 'bg-gradient-to-br from-green-100 via-mint-50 to-blue-100',
  'soft-pink': 'bg-pink-50',
  'soft-blue': 'bg-blue-50',
  'soft-purple': 'bg-purple-50',
  'white': 'bg-white',
  'dark': 'bg-gray-900'
};

// Draggable Widget Component
function DraggableWidget({ 
  widget, 
  index, 
  moveWidget, 
  appState, 
  onRemove, 
  isEditMode 
}: DraggableWidgetProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'widget',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: isEditMode,
  });

  const [, drop] = useDrop({
    accept: 'widget',
    hover: (item: { index: number }) => {
      if (!isEditMode) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      moveWidget(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  return (
    <motion.div
      ref={(node) => drag(drop(node))}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isDragging ? 0.5 : 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`${
        widget.size === 'half' ? 'col-span-1' : 'col-span-2'
      } ${isEditMode ? 'cursor-move' : ''}`}
      style={{
        transform: isEditMode ? 'none' : undefined,
      }}
    >
      <div className={isEditMode ? 'ring-2 ring-blue-300 ring-opacity-50 rounded-2xl' : ''}>
        <WidgetRenderer
          widgetId={widget.id}
          appState={appState}
          onRemove={() => onRemove(widget.id)}
          size={widget.size}
          openMode={widget.id === 'love-letters'}
          isEditMode={isEditMode}
        />
      </div>
    </motion.div>
  );
}

export function Dashboard({ appState, updateAppState }: DashboardProps) {
  const [showWidgetGallery, setShowWidgetGallery] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  // Create custom layout based on user specifications
  const createCustomLayout = (): WidgetItem[] => {
    const result: WidgetItem[] = [];
    
    // Row 1: Theme/Mood (full)
    const themeWidget = appState.widgets.find(w => w === 'theme-mood');
    if (themeWidget) result.push({ id: themeWidget, size: 'full' });
    
    // Row 2: Photo (half) + Daily Affirmations (half)
    const photoWidget = appState.widgets.find(w => w === 'photo-memory');
    const affirmationsWidget = appState.widgets.find(w => w === 'daily-affirmations');
    
    if (photoWidget) result.push({ id: photoWidget, size: 'half' });
    if (affirmationsWidget) result.push({ id: affirmationsWidget, size: 'half' });
    
    // Row 3: Love Letters (full)
    const loveLettersWidget = appState.widgets.find(w => w === 'love-letters');
    if (loveLettersWidget) result.push({ id: loveLettersWidget, size: 'full' });
    
    // Remaining widgets (full width)
    const priorityWidgets = ['theme-mood', 'photo-memory', 'daily-affirmations', 'love-letters'];
    const remainingWidgets = appState.widgets.filter(w => !priorityWidgets.includes(w));
    
    remainingWidgets.forEach(widgetId => {
      result.push({ id: widgetId, size: 'full' });
    });
    
    return result;
  };

  const widgets = createCustomLayout();

  const handleAddWidget = (widgetId: string) => {
    if (!appState.widgets.includes(widgetId)) {
      updateAppState({
        widgets: [...appState.widgets, widgetId]
      });
    }
    setShowWidgetGallery(false);
  };

  const handleRemoveWidget = (widgetId: string) => {
    updateAppState({
      widgets: appState.widgets.filter(id => id !== widgetId)
    });
  };

  const moveWidget = useCallback((dragIndex: number, hoverIndex: number) => {
    const newWidgets = [...appState.widgets];
    const draggedWidget = newWidgets[dragIndex];
    newWidgets.splice(dragIndex, 1);
    newWidgets.splice(hoverIndex, 0, draggedWidget);
    updateAppState({ widgets: newWidgets });
  }, [appState.widgets, updateAppState]);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={`min-h-screen ${backgrounds[appState.dashboardBackground as keyof typeof backgrounds] || backgrounds['gradient-sunset']}`}>
        {/* Header */}
        <div className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-xl ${appState.dashboardBackground === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                {appState.currentUser.name} & {appState.partner.name}
              </h1>
              <div className={`flex items-center gap-2 text-sm ${appState.dashboardBackground === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <Calendar className="h-4 w-4" />
                {currentDate}
                <span className="text-lg">😊</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditMode(!isEditMode)}
                className={`rounded-full border-0 shadow-sm ${
                  isEditMode 
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                    : 'bg-white/80 hover:bg-white'
                }`}
              >
                {isEditMode ? <Check className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="rounded-full bg-white/80 border-0 shadow-sm"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Widget Grid */}
        <div className="p-4">
          {isEditMode && widgets.length > 0 && (
            <div className={`mb-4 p-3 rounded-xl border ${
              appState.dashboardBackground === 'dark' 
                ? 'bg-blue-900/50 border-blue-700 text-blue-200' 
                : 'bg-blue-50 border-blue-200 text-blue-700'
            }`}>
              <p className="text-sm text-center">
                🎨 Edit Mode: Drag widgets to rearrange them
              </p>
            </div>
          )}
          
          <motion.div 
            className="grid grid-cols-2 gap-4 auto-rows-min items-start"
            layout
          >
            {widgets.map((widget, index) => (
              <DraggableWidget
                key={widget.id}
                widget={widget}
                index={index}
                moveWidget={moveWidget}
                appState={appState}
                onRemove={handleRemoveWidget}
                isEditMode={isEditMode}
              />
            ))}
          </motion.div>

          {/* Add Widget Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="col-span-2 flex justify-center pt-4"
          >
            <Button
              onClick={() => setShowWidgetGallery(true)}
              className="rounded-full bg-white/80 hover:bg-white border-0 shadow-lg text-gray-700 px-6"
              variant="outline"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Widget
            </Button>
          </motion.div>
        </div>

      {/* Widget Gallery Modal */}
      <Dialog open={showWidgetGallery} onOpenChange={setShowWidgetGallery}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">Choose a Widget</DialogTitle>
            <DialogDescription className="text-center">
              Select a widget to add to your dashboard
            </DialogDescription>
          </DialogHeader>
          <WidgetGallery
            currentWidgets={appState.widgets}
            onAddWidget={handleAddWidget}
          />
        </DialogContent>
      </Dialog>

      {/* Settings Modal */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">Dashboard Settings</DialogTitle>
            <DialogDescription className="text-center">
              Customize your dashboard appearance and preferences
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-3">Background Theme</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(backgrounds).map(([key, className]) => (
                  <button
                    key={key}
                    onClick={() => updateAppState({ dashboardBackground: key })}
                    className={`h-12 rounded-xl border-2 transition-all ${
                      appState.dashboardBackground === key 
                        ? 'border-pink-400 scale-105' 
                        : 'border-gray-200 hover:border-gray-300'
                    } ${className}`}
                  >
                    <div className="text-xs text-gray-600 bg-white/80 rounded px-2 py-1 m-1">
                      {key === 'white' ? 'White' : key === 'dark' ? 'Dark' : key.replace('-', ' ')}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </DndProvider>
  );
}