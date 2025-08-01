import React, { useState } from 'react';
import { BaseWidget } from './BaseWidget';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { motion } from 'motion/react';
import { MapPin, Coffee, Heart, Home, Briefcase, Car, RefreshCw } from 'lucide-react';
import { AppState } from '../../App';

interface LocationStatus {
  location: string;
  status: string;
  emoji: string;
  lastUpdated: string;
}

interface SharedLocationWidgetProps {
  appState: AppState;
  onRemove: () => void;
}

const statusOptions = [
  { status: 'Working hard', emoji: '💼', icon: Briefcase },
  { status: 'Coffee break', emoji: '☕', icon: Coffee },
  { status: 'Missing you', emoji: '💕', icon: Heart },
  { status: 'On my way home', emoji: '🚗', icon: Car },
  { status: 'At home', emoji: '🏠', icon: Home },
  { status: 'Free time', emoji: '😊', icon: Heart }
];

export function SharedLocationWidget({ appState, onRemove }: SharedLocationWidgetProps) {
  const [userLocation, setUserLocation] = useState<LocationStatus>({
    location: 'Downtown',
    status: 'Coffee break',
    emoji: '☕',
    lastUpdated: '2 min ago'
  });

  const [partnerLocation, setPartnerLocation] = useState<LocationStatus>({
    location: 'Home',
    status: 'Missing you',
    emoji: '💕',
    lastUpdated: '5 min ago'
  });

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [newStatus, setNewStatus] = useState({
    location: userLocation.location,
    status: userLocation.status,
    emoji: userLocation.emoji
  });

  const handleUpdateStatus = () => {
    setUserLocation({
      ...newStatus,
      lastUpdated: 'now'
    });
    setShowUpdateModal(false);
  };

  const handleStatusSelect = (statusOption: typeof statusOptions[0]) => {
    setNewStatus(prev => ({
      ...prev,
      status: statusOption.status,
      emoji: statusOption.emoji
    }));
  };

  const distance = '2.3 km apart';

  return (
    <BaseWidget
      title="Shared Location & Status"
      onRemove={onRemove}
      backgroundColor="bg-gradient-to-br from-orange-50 to-amber-50"
      headerActions={
        <Button
          size="sm"
          onClick={() => setShowUpdateModal(true)}
          className="h-6 px-2 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 border-0"
        >
          <RefreshCw className="h-3 w-3" />
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Map Visualization */}
        <div className="relative h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl overflow-hidden">
          {/* Watercolor background effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 via-green-200/30 to-yellow-200/30 rounded-xl" />
          
          {/* Connection line */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              d="M 25 40 Q 80 20 135 80"
              stroke="#f97316"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>

          {/* User Pin */}
          <motion.div
            className="absolute"
            style={{ left: '15%', top: '25%' }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <span className="text-white text-xs">{appState.currentUser.name[0]}</span>
              </div>
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-l-transparent border-r-transparent border-t-blue-400"></div>
            </div>
          </motion.div>

          {/* Partner Pin */}
          <motion.div
            className="absolute"
            style={{ left: '75%', top: '55%' }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <span className="text-white text-xs">{appState.partner.name[0]}</span>
              </div>
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-l-transparent border-r-transparent border-t-pink-400"></div>
            </div>
          </motion.div>

          {/* Distance indicator */}
          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-lg px-2 py-1">
            <p className="text-xs text-gray-600">{distance}</p>
          </div>
        </div>

        {/* Status Cards */}
        <div className="space-y-2">
          {/* User Status */}
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-white/60 to-blue-50/60 rounded-xl">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">{appState.currentUser.name[0]}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gray-500" />
                <span className="text-sm text-gray-700">{userLocation.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg">{userLocation.emoji}</span>
                <span className="text-xs text-gray-600">{userLocation.status}</span>
                <span className="text-xs text-gray-400">• {userLocation.lastUpdated}</span>
              </div>
            </div>
          </div>

          {/* Partner Status */}
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-white/60 to-pink-50/60 rounded-xl">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">{appState.partner.name[0]}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gray-500" />
                <span className="text-sm text-gray-700">{partnerLocation.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg">{partnerLocation.emoji}</span>
                <span className="text-xs text-gray-600">{partnerLocation.status}</span>
                <span className="text-xs text-gray-400">• {partnerLocation.lastUpdated}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Update Status Modal */}
      <Dialog open={showUpdateModal} onOpenChange={setShowUpdateModal}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">Update Your Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Where are you?</label>
              <Input
                value={newStatus.location}
                onChange={(e) => setNewStatus(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Enter your location"
                className="rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">How are you feeling?</label>
              <div className="grid grid-cols-2 gap-2">
                {statusOptions.map((option, index) => {
                  const Icon = option.icon;
                  const isSelected = newStatus.status === option.status;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleStatusSelect(option)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        isSelected 
                          ? 'bg-gradient-to-br from-orange-100 to-amber-100 border-2 border-orange-300 scale-105' 
                          : 'bg-white/60 border border-gray-200 hover:bg-white/80'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{option.emoji}</span>
                        <Icon className="h-4 w-4 text-gray-600" />
                      </div>
                      <p className="text-xs text-gray-700 mt-1">{option.status}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              onClick={handleUpdateStatus}
              className="w-full rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500"
            >
              Update Status
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </BaseWidget>
  );
}