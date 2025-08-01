import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Plus, Heart, Star, MapPin, Camera, Video, Mic } from 'lucide-react';
import { AppState } from '../../App';

interface Memory {
  id: string;
  type: 'photo' | 'video' | 'voice';
  src: string;
  caption: string;
  date: string;
  stickers: string[];
  frame: string;
}

interface PhotoMemoryWidgetProps {
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  isEditMode?: boolean;
}

const frameStyles = {
  polaroid: 'p-3 bg-white shadow-lg transform rotate-1',
  film: 'border-4 border-black bg-black p-1',
  heart: 'rounded-full border-4 border-pink-200 p-2',
  vintage: 'border-8 border-amber-100 bg-amber-50 p-2 shadow-xl'
};

const stickerOptions = ['❤️', '⭐', '✨', '🌟', '💕', '🎉', '📍', '🌸', '🦋', '🌈'];

export function PhotoMemoryWidget({ appState, onRemove, size = 'full', isEditMode = false }: PhotoMemoryWidgetProps) {
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: '1',
      type: 'photo',
      src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400',
      caption: 'Our first date ❤️',
      date: '2024-01-15',
      stickers: ['❤️', '✨'],
      frame: 'polaroid'
    },
    {
      id: '2',
      type: 'photo',
      src: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=400',
      caption: 'Beach day memories',
      date: '2024-02-20',
      stickers: ['🌊', '☀️'],
      frame: 'vintage'
    }
  ]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [newMemory, setNewMemory] = useState({
    type: 'photo' as const,
    caption: '',
    frame: 'polaroid',
    stickers: [] as string[]
  });

  const handleAddMemory = () => {
    // In a real app, this would upload the file
    const memory: Memory = {
      id: Date.now().toString(),
      type: newMemory.type,
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400',
      caption: newMemory.caption,
      date: new Date().toISOString().split('T')[0],
      stickers: newMemory.stickers,
      frame: newMemory.frame
    };

    setMemories(prev => [memory, ...prev]);
    setNewMemory({ type: 'photo', caption: '', frame: 'polaroid', stickers: [] });
    setShowAddModal(false);
  };

  const toggleSticker = (sticker: string) => {
    setNewMemory(prev => ({
      ...prev,
      stickers: prev.stickers.includes(sticker)
        ? prev.stickers.filter(s => s !== sticker)
        : [...prev.stickers, sticker]
    }));
  };

  return (
    <BaseWidget
      title="Photo & Memory"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-pink-50 to-purple-50"
      size={size}
      isEditMode={isEditMode}
      headerActions={
        <Button
          size="sm"
          onClick={() => setShowAddModal(true)}
          className="h-6 px-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 border-0"
        >
          <Plus className="h-3 w-3" />
        </Button>
      }
    >
      {size === 'half' ? (
        <div className="h-full flex flex-col">
          {memories.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center text-center text-gray-500">
              <Camera className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No memories yet</p>
              <p className="text-xs text-gray-400">Add your first photo or video</p>
            </div>
          ) : (
            <>
              <div className="flex-1 flex flex-col">
                <div
                  key={memories[0].id}
                  onClick={() => setSelectedMemory(memories[0])}
                  className={`relative cursor-pointer transition-transform hover:scale-105 ${frameStyles[memories[0].frame as keyof typeof frameStyles]} flex-1 flex flex-col`}
                >
                  <div className="relative flex-1">
                    <ImageWithFallback
                      src={memories[0].src}
                      alt={memories[0].caption}
                      className="w-full h-20 object-cover rounded"
                    />
                    {memories[0].type === 'video' && (
                      <Video className="absolute top-2 right-2 h-4 w-4 text-white bg-black/50 rounded-full p-0.5" />
                    )}
                    {memories[0].type === 'voice' && (
                      <Mic className="absolute top-2 right-2 h-4 w-4 text-white bg-black/50 rounded-full p-0.5" />
                    )}
                  </div>
                  <div className="absolute bottom-2 left-2 flex gap-1">
                    {memories[0].stickers.slice(0, 3).map((sticker, index) => (
                      <span key={index} className="text-sm">{sticker}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="px-1 mt-2">
                <p className="text-xs text-gray-700 line-clamp-2">{memories[0].caption}</p>
              </div>
            </>
          )}
          
          {memories.length > 1 && (
            <div className="text-center mt-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-gray-600 hover:text-gray-800"
              >
                View all {memories.length} memories
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {memories.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Camera className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No memories yet</p>
              <p className="text-xs text-gray-400">Add your first photo or video</p>
            </div>
          ) : (
            <div className="space-y-2">
              {/* Show only the first (most recent) memory */}
              <div
                key={memories[0].id}
                onClick={() => setSelectedMemory(memories[0])}
                className={`relative cursor-pointer transition-transform hover:scale-105 ${frameStyles[memories[0].frame as keyof typeof frameStyles]}`}
              >
                <div className="relative">
                  <ImageWithFallback
                    src={memories[0].src}
                    alt={memories[0].caption}
                    className="w-full h-32 object-cover rounded"
                  />
                  {memories[0].type === 'video' && (
                    <Video className="absolute top-2 right-2 h-4 w-4 text-white bg-black/50 rounded-full p-0.5" />
                  )}
                  {memories[0].type === 'voice' && (
                    <Mic className="absolute top-2 right-2 h-4 w-4 text-white bg-black/50 rounded-full p-0.5" />
                  )}
                </div>
                <div className="absolute bottom-2 left-2 flex gap-1">
                  {memories[0].stickers.slice(0, 3).map((sticker, index) => (
                    <span key={index} className="text-sm">{sticker}</span>
                  ))}
                </div>
              </div>
              
              {/* Show caption for the displayed photo */}
              <div className="px-1">
                <p className="text-xs text-gray-700 line-clamp-2">{memories[0].caption}</p>
              </div>
            </div>
          )}

          {memories.length > 1 && (
            <div className="text-center">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-gray-600 hover:text-gray-800"
              >
                View all {memories.length} memories
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Add Memory Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">Add Memory</DialogTitle>
            <DialogDescription className="text-center">
              Upload and share a special moment together
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['photo', 'video', 'voice'] as const).map((type) => (
                <Button
                  key={type}
                  variant={newMemory.type === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setNewMemory(prev => ({ ...prev, type }))}
                  className="flex-1 rounded-lg"
                >
                  {type === 'photo' && <Camera className="h-4 w-4" />}
                  {type === 'video' && <Video className="h-4 w-4" />}
                  {type === 'voice' && <Mic className="h-4 w-4" />}
                </Button>
              ))}
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Caption</label>
              <Textarea
                value={newMemory.caption}
                onChange={(e) => setNewMemory(prev => ({ ...prev, caption: e.target.value }))}
                placeholder="Share what makes this special..."
                className="rounded-xl"
                rows={2}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Frame Style</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(frameStyles).map((frame) => (
                  <Button
                    key={frame}
                    variant={newMemory.frame === frame ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setNewMemory(prev => ({ ...prev, frame }))}
                    className="rounded-lg text-xs"
                  >
                    {frame}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Stickers</label>
              <div className="grid grid-cols-5 gap-2">
                {stickerOptions.map((sticker) => (
                  <Button
                    key={sticker}
                    variant={newMemory.stickers.includes(sticker) ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => toggleSticker(sticker)}
                    className="aspect-square p-0 rounded-lg"
                  >
                    {sticker}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleAddMemory}
              className="w-full rounded-xl bg-gradient-to-r from-pink-400 to-purple-400"
            >
              Add Memory
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Memory Lightbox */}
      <Dialog open={!!selectedMemory} onOpenChange={() => setSelectedMemory(null)}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="sr-only">Memory Details</DialogTitle>
            <DialogDescription className="sr-only">
              View memory details and interactions
            </DialogDescription>
          </DialogHeader>
          {selectedMemory && (
            <div className="space-y-4">
              <div className={frameStyles[selectedMemory.frame as keyof typeof frameStyles]}>
                <ImageWithFallback
                  src={selectedMemory.src}
                  alt={selectedMemory.caption}
                  className="w-full h-48 object-cover rounded"
                />
                <div className="flex justify-between items-center mt-2">
                  <div className="flex gap-1">
                    {selectedMemory.stickers.map((sticker, index) => (
                      <span key={index} className="text-lg">{sticker}</span>
                    ))}
                  </div>
                  <Heart className="h-4 w-4 text-pink-500" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-800">{selectedMemory.caption}</p>
                <p className="text-xs text-gray-500 mt-1">{selectedMemory.date}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </BaseWidget>
  );
}