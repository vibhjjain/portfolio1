import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Heart, Mic, MicOff } from 'lucide-react';
import { AppState } from '../../App';

interface Letter {
  id: string;
  from: string;
  to: string;
  content: string;
  type: 'text' | 'voice';
  date: string;
  isRead: boolean;
}

interface LoveLettersWidgetProps {
  appState: AppState;
  onRemove: () => void;
  size?: 'full' | 'half';
  openMode?: boolean;
  isEditMode?: boolean;
}

export function LoveLettersWidget({ appState, onRemove, size = 'full', openMode = false, isEditMode = false }: LoveLettersWidgetProps) {
  const [letters, setLetters] = useState<Letter[]>([
    {
      id: '1',
      from: appState.partner.name,
      to: appState.currentUser.name,
      content: "Thank you for being the light in my life. Every day with you is a gift I treasure. ❤️",
      type: 'text',
      date: '2024-01-20',
      isRead: true
    },
    {
      id: '2',
      from: appState.currentUser.name,
      to: appState.partner.name,
      content: "I love how you make me laugh even on the hardest days. You're my favorite person in the whole world.",
      type: 'text',
      date: '2024-01-18',
      isRead: true
    }
  ]);

  const [showComposeModal, setShowComposeModal] = useState(false);
  const [newLetter, setNewLetter] = useState({
    content: '',
    type: 'text' as const
  });
  const [isRecording, setIsRecording] = useState(false);

  const handleSendLetter = () => {
    const letter: Letter = {
      id: Date.now().toString(),
      from: appState.currentUser.name,
      to: appState.partner.name,
      content: newLetter.content,
      type: newLetter.type,
      date: new Date().toISOString().split('T')[0],
      isRead: false
    };

    setLetters(prev => [letter, ...prev]);
    setNewLetter({ content: '', type: 'text' });
    setShowComposeModal(false);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    // In a real app, start voice recording here
    setTimeout(() => {
      setIsRecording(false);
      setNewLetter(prev => ({ ...prev, content: 'Voice message recorded ❤️' }));
    }, 2000);
  };

  const unreadCount = letters.filter(letter => !letter.isRead && letter.to === appState.currentUser.name).length;
  const isCompact = size === 'half';

  return (
    <BaseWidget
      title="Love Letters & Notes"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-purple-50 to-pink-50"
      size={size}
      isEditMode={isEditMode}
      headerActions={
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <div className="bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {unreadCount}
            </div>
          )}
          <Button
            size="sm"
            onClick={() => setShowComposeModal(true)}
            className="h-6 px-2 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-700 border-0"
          >
            <Mail className="h-3 w-3" />
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        {openMode && letters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 p-4 rounded-xl border border-purple-100"
            style={{
              background: 'linear-gradient(145deg, #fef7ff 0%, #f3e8ff 100%)',
              boxShadow: 'inset 0 1px 3px rgba(139, 69, 219, 0.1)'
            }}
          >
            <p className="text-sm text-gray-700 leading-relaxed italic">
              "{letters[0].content}"
            </p>
            <div className="flex justify-end mt-3">
              <Heart className="h-4 w-4 text-pink-500" />
            </div>
          </motion.div>
        )}

        {openMode && (
          <Button
            onClick={() => setShowComposeModal(true)}
            className="w-full rounded-xl bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white"
          >
            <Mail className="h-4 w-4 mr-2" />
            Write
          </Button>
        )}

        {!openMode && (
          <>
            {letters.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Mail className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No letters yet</p>
                <p className="text-xs text-gray-400">Send your first love letter</p>
              </div>
            ) : (
              <Accordion type="single" collapsible className="space-y-2">
                {letters.slice(0, 3).map((letter, index) => (
                  <AccordionItem 
                    key={letter.id} 
                    value={letter.id}
                    className="border-0"
                  >
                    <AccordionTrigger className={`hover:no-underline ${isCompact ? 'p-2' : 'p-3'} rounded-xl bg-gradient-to-r from-white/60 to-purple-50/60 backdrop-blur-sm`}>
                      <div className="flex items-center gap-2 w-full">
                        <div className="relative">
                          <div className={`${isCompact ? 'w-6 h-6' : 'w-8 h-8'} bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center`}>
                            <span className={`text-white ${isCompact ? 'text-xs' : 'text-sm'}`}>
                              💕
                            </span>
                          </div>
                          {letter.type === 'voice' && (
                            <Mic className={`absolute -bottom-1 -right-1 ${isCompact ? 'h-2 w-2' : 'h-3 w-3'} bg-green-500 text-white rounded-full p-0.5`} />
                          )}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className={`${isCompact ? 'text-xs' : 'text-sm'} text-gray-800 truncate`}>
                              Love Letter
                            </span>
                            {!letter.isRead && letter.to === appState.currentUser.name && (
                              <div className={`${isCompact ? 'w-1 h-1' : 'w-2 h-2'} bg-red-500 rounded-full`}></div>
                            )}
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-3 pt-0">
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/80 p-4 rounded-xl border border-purple-100"
                        style={{
                          background: 'linear-gradient(145deg, #fef7ff 0%, #f3e8ff 100%)',
                          boxShadow: 'inset 0 1px 3px rgba(139, 69, 219, 0.1)'
                        }}
                      >
                        <p className="text-sm text-gray-700 leading-relaxed italic">
                          "{letter.content}"
                        </p>
                        <div className="flex justify-end mt-3">
                          <Heart className="h-4 w-4 text-pink-500" />
                        </div>
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            {letters.length > 3 && (
              <div className="text-center pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-gray-600 hover:text-gray-800"
                >
                  View all {letters.length} letters
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Compose Modal */}
      <Dialog open={showComposeModal} onOpenChange={setShowComposeModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center flex items-center justify-center gap-2">
              <motion.div
                animate={{ 
                  rotate: showComposeModal ? [0, -10, 10, 0] : 0 
                }}
                transition={{ duration: 0.5 }}
              >
                ✉️
              </motion.div>
              Compose Letter
            </DialogTitle>
            <DialogDescription className="text-center">
              Write a heartfelt message to your partner
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
              <p className="text-sm text-gray-700">
                To: <span className="text-purple-600">{appState.partner.name}</span>
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant={newLetter.type === 'text' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setNewLetter(prev => ({ ...prev, type: 'text' }))}
                className="flex-1 rounded-lg"
              >
                Text
              </Button>
              <Button
                variant={newLetter.type === 'voice' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setNewLetter(prev => ({ ...prev, type: 'voice' }))}
                className="flex-1 rounded-lg"
              >
                Voice
              </Button>
            </div>

            {newLetter.type === 'text' ? (
              <div>
                <Textarea
                  value={newLetter.content}
                  onChange={(e) => setNewLetter(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Pour your heart out..."
                  className="rounded-xl min-h-[120px] bg-gradient-to-br from-purple-50/50 to-pink-50/50"
                  rows={5}
                />
              </div>
            ) : (
              <div className="text-center py-8">
                <motion.button
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  whileTap={{ scale: 0.95 }}
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    isRecording 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gradient-to-br from-purple-400 to-pink-400 text-white hover:from-purple-500 hover:to-pink-500'
                  }`}
                >
                  {isRecording ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <MicOff className="h-6 w-6" />
                    </motion.div>
                  ) : (
                    <Mic className="h-6 w-6" />
                  )}
                </motion.button>
                <p className="text-sm text-gray-600 mt-3">
                  {isRecording ? 'Recording...' : 'Tap to record voice message'}
                </p>
              </div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: newLetter.content ? 1 : 0.5 }}
            >
              <Button
                onClick={handleSendLetter}
                disabled={!newLetter.content}
                className="w-full rounded-xl bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500"
              >
                <Send className="h-4 w-4 mr-2" />
                Send with Love
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </BaseWidget>
  );
}