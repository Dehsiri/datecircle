import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { X, Check } from 'lucide-react';
import { InterestedIn, RelationshipIntent } from '../../types';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { preferences, updatePreferences } = useAuth();

  const [interestedIn, setInterestedIn] = useState<InterestedIn>(
    preferences.interestedIn
  );
  const [minAge, setMinAge] = useState(preferences.minAge);
  const [maxAge, setMaxAge] = useState(preferences.maxAge);
  const [maxDistanceKm, setMaxDistanceKm] = useState(
    preferences.maxDistanceKm
  );
  const [relationshipIntent, setRelationshipIntent] = useState<RelationshipIntent>(
    preferences.relationshipIntent
  );
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setInterestedIn(preferences.interestedIn);
      setMinAge(preferences.minAge);
      setMaxAge(preferences.maxAge);
      setMaxDistanceKm(preferences.maxDistanceKm);
      setRelationshipIntent(preferences.relationshipIntent);
    }
  }, [isOpen, preferences]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      interestedIn,
      minAge,
      maxAge,
      maxDistanceKm,
      relationshipIntent,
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
            <h3 className="text-base sm:text-lg font-bold text-slate-midnight">
              Dating Preferences
            </h3>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="overflow-y-auto flex-1 py-3 sm:py-4 space-y-4 sm:space-y-5 no-scrollbar">
            {/* Interested in */}
            <div>
              <label className="block text-xs font-bold text-slate-midnight mb-2">
                I am interested in
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['women', 'men', 'everyone'] as InterestedIn[]).map((gender) => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => setInterestedIn(gender)}
                    className={`py-2 px-2.5 sm:px-3 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                      interestedIn === gender
                        ? 'bg-rose-primary text-white border-rose-primary shadow-xs'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>

            {/* Age Range Sliders */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-midnight">Age Range</span>
                <span className="text-rose-primary font-bold">
                  {minAge} - {maxAge} years
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block text-[10px] text-gray-400 font-semibold mb-0.5">Min Age ({minAge})</span>
                  <input
                    type="range"
                    min={18}
                    max={maxAge}
                    value={minAge}
                    onChange={(e) => setMinAge(Math.min(Number(e.target.value), maxAge))}
                    className="w-full accent-rose-primary"
                  />
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 font-semibold mb-0.5">Max Age ({maxAge})</span>
                  <input
                    type="range"
                    min={minAge}
                    max={65}
                    value={maxAge}
                    onChange={(e) => setMaxAge(Math.max(Number(e.target.value), minAge))}
                    className="w-full accent-rose-primary"
                  />
                </div>
              </div>
            </div>

            {/* Max Distance */}
            <div>
              <div className="flex justify-between items-center mb-1 text-xs">
                <span className="font-bold text-slate-midnight">Max Distance</span>
                <span className="text-rose-primary font-bold">{maxDistanceKm} km</span>
              </div>
              <input
                type="range"
                min={5}
                max={150}
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="w-full accent-rose-primary"
              />
            </div>

            {/* Relationship Intent */}
            <div>
              <label className="block text-xs font-bold text-slate-midnight mb-2">
                Relationship Intent
              </label>
              <div className="space-y-1.5 sm:space-y-2">
                {(
                  [
                    'Intentional Dating',
                    'Long-term Partner',
                    'Casual Dates',
                    'Marriage Minded',
                  ] as RelationshipIntent[]
                ).map((intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => setRelationshipIntent(intent)}
                    className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border text-xs font-medium transition-all cursor-pointer ${
                      relationshipIntent === intent
                        ? 'border-rose-primary bg-rose-light text-rose-primary font-bold'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{intent}</span>
                    {relationshipIntent === intent && (
                      <Check className="w-4 h-4 text-rose-primary stroke-[2.5]" />
                    )}
                  </button>
                ))}
              </div>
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
                  <span>Preferences Saved!</span>
                </>
              ) : (
                'Save Preferences'
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
