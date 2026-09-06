import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useDating } from '../../context/DatingContext';
import {
  User,
  Settings,
  SlidersHorizontal,
  LogOut,
  ShieldCheck,
  Sparkles,
  Edit3,
  MapPin,
  Briefcase,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { EditProfileModal } from './EditProfileModal';
import { PreferencesModal } from './PreferencesModal';

export const ProfileView: React.FC = () => {
  const { user, signOut } = useAuth();
  const { resetAllData } = useDating();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 text-left no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 px-1 shrink-0">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-midnight tracking-tight">
          Profile
        </h1>
        <button
          onClick={() => setIsPreferencesOpen(true)}
          className="p-2 sm:p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors cursor-pointer"
          title="Dating Preferences"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-4 sm:mb-6 text-center relative overflow-hidden">
        {/* Verification Pill */}
        {user.isVerified && (
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-light text-rose-primary text-xs font-bold mb-3 sm:mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Dater</span>
          </div>
        )}

        {/* Profile Avatar */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-3 sm:mb-4">
          <img
            src={user.avatarUrl}
            alt={user.fullName}
            className="w-full h-full rounded-full object-cover border-4 border-rose-light shadow-md"
          />
          <button
            onClick={() => setIsEditProfileOpen(true)}
            className="absolute bottom-0 right-0 p-1.5 sm:p-2 rounded-full bg-rose-primary text-white hover:bg-rose-dark shadow-sm transition-transform active:scale-95 cursor-pointer"
            title="Edit Photo"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-slate-midnight truncate">
          {user.fullName}, {user.age}
        </h2>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-gray-500 font-medium">
          {user.occupation && (
            <span className="flex items-center gap-1 truncate">
              <Briefcase className="w-3 h-3 text-gray-400 shrink-0" />
              <span>{user.occupation}</span>
            </span>
          )}
          {user.location && (
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
              <span>{user.location}</span>
            </span>
          )}
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="mt-3 sm:mt-4 text-xs text-gray-600 leading-relaxed max-w-xs mx-auto italic bg-gray-50 p-2.5 sm:p-3 rounded-2xl border border-gray-100">
            "{user.bio}"
          </p>
        )}

        {/* Quick Edit Profile CTA */}
        <div className="mt-4 sm:mt-5 flex gap-2">
          <Button
            onClick={() => setIsEditProfileOpen(true)}
            fullWidth
            size="md"
            className="bg-rose-primary text-white rounded-xl py-2.5 font-semibold text-xs gap-1.5 shadow-sm cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </Button>
          <Button
            onClick={() => setIsPreferencesOpen(true)}
            variant="outline"
            size="md"
            className="rounded-xl py-2.5 text-xs text-gray-700 cursor-pointer"
          >
            <span>Preferences</span>
          </Button>
        </div>
      </div>

      {/* Account & Settings Options */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-sm border border-gray-100 divide-y divide-gray-50 mb-6">
        <button
          onClick={() => setIsPreferencesOpen(true)}
          className="w-full flex items-center justify-between p-3 sm:p-3.5 hover:bg-gray-50 rounded-2xl transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-midnight">
            <SlidersHorizontal className="w-4 h-4 text-rose-primary" />
            <span className="text-xs font-bold">Dating Preferences</span>
          </div>
          <span className="text-xs text-gray-400">›</span>
        </button>

        <button
          onClick={resetAllData}
          className="w-full flex items-center justify-between p-3 sm:p-3.5 hover:bg-gray-50 rounded-2xl transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-midnight">
            <RotateCcw className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold">Reset Demo Matches & Swipes</span>
          </div>
          <span className="text-xs text-gray-400">›</span>
        </button>

        <button
          onClick={signOut}
          className="w-full flex items-center justify-between p-3 sm:p-3.5 hover:bg-red-50/50 rounded-2xl transition-colors text-left text-red-600 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 sm:gap-3">
            <LogOut className="w-4 h-4" />
            <span className="text-xs font-bold">Sign Out</span>
          </div>
          <span className="text-xs text-red-300">›</span>
        </button>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
      />

      <PreferencesModal
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
      />
    </div>
  );
};
