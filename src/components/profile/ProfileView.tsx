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
  Heart,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { EditProfileModal } from './EditProfileModal';
import { PreferencesModal } from './PreferencesModal';

export const ProfileView: React.FC = () => {
  const { user, signOut } = useAuth();
  const { resetAllData, matches, dateInvites } = useDating();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F8F9FA] overflow-y-auto text-left no-scrollbar">
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-8 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-midnight tracking-tight">
              My Profile
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Manage your profile details, dating intentions, and account settings
            </p>
          </div>
          <button
            onClick={() => setIsPreferencesOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-all cursor-pointer shadow-xs"
            title="Dating Preferences"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-rose-primary" />
            <span className="hidden sm:inline">Preferences</span>
          </button>
        </div>

        {/* Responsive Grid Layout: 1 col on mobile, 3 cols on tablet/desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start pb-8">
          {/* Left Column (1 col): Avatar Card & Stats */}
          <div className="md:col-span-1 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center flex flex-col items-center">
            {/* Verification Pill */}
            {user.isVerified && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-light text-rose-primary text-xs font-bold mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Dater</span>
              </div>
            )}

            {/* Profile Avatar */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-4">
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-full h-full rounded-full object-cover border-4 border-rose-light shadow-md"
              />
              <button
                onClick={() => setIsEditProfileOpen(true)}
                className="absolute bottom-0 right-0 p-2 rounded-full bg-rose-primary text-white hover:bg-rose-dark shadow-md transition-transform active:scale-95 cursor-pointer"
                title="Edit Photo"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-xl font-bold text-slate-midnight">
              {user.fullName}, {user.age}
            </h2>

            <div className="mt-1.5 flex flex-col items-center gap-1 text-xs text-gray-500 font-medium">
              {user.occupation && (
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{user.occupation}</span>
                </span>
              )}
              {user.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{user.location}</span>
                </span>
              )}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-3 w-full my-5 pt-4 border-t border-gray-100">
              <div className="bg-rose-50/50 rounded-2xl p-2.5 text-center">
                <span className="block text-lg font-extrabold text-rose-primary">
                  {matches.length}
                </span>
                <span className="text-[11px] font-bold text-gray-500">Matches</span>
              </div>
              <div className="bg-rose-50/50 rounded-2xl p-2.5 text-center">
                <span className="block text-lg font-extrabold text-rose-primary">
                  {dateInvites.length}
                </span>
                <span className="text-[11px] font-bold text-gray-500">Date Plans</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="w-full space-y-2">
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
                fullWidth
                size="md"
                className="rounded-xl py-2.5 text-xs text-gray-700 cursor-pointer"
              >
                <span>Dating Preferences</span>
              </Button>
            </div>
          </div>

          {/* Right Column (2 cols on md+): Bio, Dating Intentions & Settings */}
          <div className="md:col-span-2 space-y-6">
            {/* Bio Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-slate-midnight uppercase tracking-wider mb-3">
                About Me
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed bg-gray-50/80 p-4 rounded-2xl border border-gray-100 italic">
                "{user.bio || 'Looking for intentional dating and genuine connection.'}"
              </p>
            </div>

            {/* Safety & Real Date Guarantee */}
            <div className="bg-gradient-to-br from-rose-50/70 to-pink-50/50 rounded-3xl p-6 border border-rose-100 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-rose-primary" />
                <h3 className="text-sm font-bold text-slate-midnight">
                  Date Circle Safe Dating System
                </h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Your profile is protected by our automated safety review, real-time message flags, and Google Calendar verified venue integrations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                <div className="flex items-center gap-2 bg-white/80 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Verified Photo & ID</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Safe Public Venues</span>
                </div>
              </div>
            </div>

            {/* Account Settings & Quick Links */}
            <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 divide-y divide-gray-50">
              <button
                onClick={() => setIsPreferencesOpen(true)}
                className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 rounded-2xl transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 text-slate-midnight">
                  <SlidersHorizontal className="w-4 h-4 text-rose-primary" />
                  <div>
                    <h4 className="text-xs font-bold">Dating Preferences</h4>
                    <p className="text-[10px] text-gray-400">Age range, distance, and relationship goals</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-bold">›</span>
              </button>

              <button
                onClick={resetAllData}
                className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 rounded-2xl transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 text-slate-midnight">
                  <RotateCcw className="w-4 h-4 text-amber-500" />
                  <div>
                    <h4 className="text-xs font-bold">Reset Demo Matches & Swipes</h4>
                    <p className="text-[10px] text-gray-400">Restore default demo profiles and conversations</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-bold">›</span>
              </button>

              <button
                onClick={signOut}
                className="w-full flex items-center justify-between p-3.5 hover:bg-red-50/50 rounded-2xl transition-colors text-left text-red-600 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-4 h-4" />
                  <div>
                    <h4 className="text-xs font-bold">Sign Out</h4>
                    <p className="text-[10px] text-red-400">Log out of this session</p>
                  </div>
                </div>
                <span className="text-xs text-red-300 font-bold">›</span>
              </button>
            </div>
          </div>
        </div>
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
