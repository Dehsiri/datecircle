import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronDown, Check, Search } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  format: string;
}

const COUNTRIES: Country[] = [
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬', format: '708 990 4578' },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸', format: '202 555 0123' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧', format: '7911 123456' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦', format: '416 555 0192' },
  { code: 'GH', name: 'Ghana', dialCode: '+233', flag: '🇬🇭', format: '24 123 4567' },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪', format: '712 345 678' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦', format: '82 123 4567' },
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳', format: '98765 43210' },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺', format: '412 345 678' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪', format: '151 23456789' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷', format: '6 12 34 56 78' },
];

interface PhoneInputScreenProps {
  onBack: () => void;
  onContinue: (fullPhoneNumber: string) => void;
  initialPhone?: string;
}

export const PhoneInputScreen: React.FC<PhoneInputScreenProps> = ({
  onBack,
  onContinue,
  initialPhone = '7089904578',
}) => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState<string>(initialPhone);
  const [isCountryPickerOpen, setIsCountryPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.dialCode.includes(searchQuery)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 6) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    const fullPhone = `${selectedCountry.dialCode} ${phoneNumber.trim()}`;
    onContinue(fullPhone);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full min-h-screen min-h-[100dvh] sm:min-h-0 bg-white flex flex-col justify-between p-4 sm:p-8 max-w-md mx-auto relative select-none safe-top safe-bottom overflow-y-auto no-scrollbar"
    >
      {/* Top Header with Back Arrow Button */}
      <div>
        <div className="pt-2 pb-4 sm:pb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 flex items-center justify-center text-[#E94057] transition-all shadow-xs cursor-pointer"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* Header Title & Subtitle */}
        <div className="space-y-2 sm:space-y-3 mt-2 sm:mt-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1A1D28] tracking-tight">
            My mobile
          </h1>
          <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-relaxed max-w-xs">
            please enter your valid phone number. We will send you a 4-digit code to verify your account
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mt-6 sm:mt-9 space-y-5 sm:space-y-7">
          {/* Styled Unified Phone Input Container */}
          <div className="relative">
            <div className="w-full rounded-2xl border border-gray-200/90 bg-[#FAFAFA] focus-within:bg-white focus-within:border-[#E94057] focus-within:ring-2 focus-within:ring-[#E94057]/10 transition-all p-3 sm:p-3.5 flex items-center gap-2 sm:gap-3 shadow-2xs">
              {/* Country Picker Trigger */}
              <button
                type="button"
                onClick={() => setIsCountryPickerOpen(true)}
                className="flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2 py-1 rounded-xl hover:bg-gray-100/80 transition-colors text-sm font-semibold text-gray-900 shrink-0 cursor-pointer"
              >
                <span className="text-lg sm:text-xl leading-none">{selectedCountry.flag}</span>
                <span className="text-xs font-bold text-gray-700">
                  ({selectedCountry.dialCode})
                </span>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
              </button>

              {/* Vertical Divider */}
              <div className="h-6 w-px bg-gray-200 shrink-0"></div>

              {/* Numeric Input */}
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value.replace(/[^\d\s-]/g, ''));
                  setError('');
                }}
                placeholder="7089904578"
                className="w-full bg-transparent text-sm sm:text-base font-semibold text-gray-900 tracking-wide focus:outline-none placeholder:text-gray-400 min-w-0"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 font-medium mt-2 pl-1">
                {error}
              </p>
            )}
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="w-full bg-[#E94057] hover:bg-[#D8324A] active:scale-[0.99] text-white rounded-2xl py-3.5 sm:py-4 font-semibold text-xs sm:text-sm shadow-md shadow-rose-500/20 transition-all cursor-pointer flex items-center justify-center"
          >
            Continue
          </button>
        </form>
      </div>

      {/* Country Selection Modal / Bottom Sheet */}
      <AnimatePresence>
        {isCountryPickerOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl max-h-[80vh] flex flex-col mx-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
                <h3 className="font-bold text-sm sm:text-base text-gray-900">Select Country</h3>
                <button
                  onClick={() => setIsCountryPickerOpen(false)}
                  className="text-xs sm:text-sm font-semibold text-[#E94057] px-2 py-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                >
                  Done
                </button>
              </div>

              {/* Search Bar */}
              <div className="my-3 relative shrink-0">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search country or code..."
                  className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#E94057]"
                />
              </div>

              {/* Country List */}
              <div className="overflow-y-auto divide-y divide-gray-50 flex-1 max-h-60 no-scrollbar">
                {filteredCountries.map((c) => {
                  const isSelected = c.code === selectedCountry.code;
                  return (
                    <button
                      key={c.code}
                      onClick={() => {
                        setSelectedCountry(c);
                        setIsCountryPickerOpen(false);
                      }}
                      className="w-full px-3 py-2 sm:py-2.5 flex items-center justify-between hover:bg-rose-50/50 rounded-xl text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <span className="text-lg sm:text-xl shrink-0">{c.flag}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-gray-900 truncate">{c.name}</p>
                          <p className="text-[10px] sm:text-[11px] text-gray-500">{c.dialCode}</p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#E94057] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="pb-2"></div>
    </motion.div>
  );
};
