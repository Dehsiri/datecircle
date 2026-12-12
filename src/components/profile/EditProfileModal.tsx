import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { X, Check } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [age, setAge] = useState(user?.age || 28);
  const [occupation, setOccupation] = useState(user?.occupation || '');
  const [location, setLocation] = useState(user?.location || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      setFullName(user.fullName || '');
      setAge(user.age || 28);
      setOccupation(user.occupation || '');
      setLocation(user.location || '');
      setBio(user.bio || '');
      setAvatarUrl(user.avatarUrl || '');
    }
  }, [isOpen, user]);

  if (!isOpen || !user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      age: Number(age),
      occupation,
      location,
      bio,
      avatarUrl,
    });
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white w-full max-w-sm rounded-3xl sm:rounded-4xl p-4 sm:p-6 shadow-modal relative overflow-hidden max-h-[90dvh] flex flex-col text-left"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
            <h3 className="text-base sm:text-lg font-bold text-slate-midnight">Edit Profile</h3>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSave} className="overflow-y-auto flex-1 py-3 sm:py-4 space-y-3.5 sm:space-y-4 no-scrollbar">
            {/* Avatar URL Input */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Profile Photo
              </label>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <img
                  src={avatarUrl}
                  alt="Preview"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-rose-light shrink-0"
                />
                <Input
                  placeholder="https://... avatar URL"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <Input
                label="Age"
                type="number"
                min={18}
                max={99}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                required
              />
              <Input
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <Input
              label="Career / Occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              required
            />

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Bio & Dating Intent
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-white border border-gray-200 text-slate-midnight text-xs rounded-xl p-2.5 sm:p-3 outline-none focus:ring-2 focus:ring-rose-primary/20 focus:border-rose-primary leading-relaxed placeholder:text-gray-400 font-medium"
                placeholder="Tell potential matches about your passions and what kind of dates you love..."
              />
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              className="bg-rose-primary text-white rounded-2xl py-3.5 font-semibold text-xs gap-2 mt-4 cursor-pointer"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Changes Saved!</span>
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
