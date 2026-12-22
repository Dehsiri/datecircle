import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { assetUrl } from '../../lib/utils';

interface WalkthroughCarouselProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

interface Slide {
  id: number;
  title: string;
  desc: string;
  image: string;
  previewImages: [string, string, string];
}

const SLIDES: Slide[] = [
  {
    id: 1,
    title: 'Algorithm',
    desc: 'Users going through a vetting process to ensure you never match with bots.',
    image: assetUrl('/assets/onboarding-algorithm.jpg'),
    previewImages: [
      assetUrl('/assets/onboarding-matches.jpg'),
      assetUrl('/assets/onboarding-algorithm.jpg'),
      assetUrl('/assets/abimbola-ayo.jpg'),
    ],
  },
  {
    id: 2,
    title: 'Matches',
    desc: 'We match you with people that have a large array of similar interests.',
    image: assetUrl('/assets/onboarding-matches.jpg'),
    previewImages: [
      assetUrl('/assets/onboarding-algorithm.jpg'),
      assetUrl('/assets/onboarding-matches.jpg'),
      assetUrl('/assets/onboarding-premium.jpg'),
    ],
  },
  {
    id: 3,
    title: 'Premium',
    desc: 'Sign up today and enjoy the first month of premium benefits on us.',
    image: assetUrl('/assets/onboarding-premium.jpg'),
    previewImages: [
      assetUrl('/assets/onboarding-matches.jpg'),
      assetUrl('/assets/onboarding-premium.jpg'),
      assetUrl('/assets/onboarding-algorithm.jpg'),
    ],
  },
];

export const WalkthroughCarousel: React.FC<WalkthroughCarouselProps> = ({
  onGetStarted,
  onSignIn,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slide = SLIDES[currentSlide];

  return (
    <div className="h-full min-h-screen min-h-[100dvh] sm:min-h-0 bg-white flex flex-col justify-between p-4 sm:p-6 max-w-md mx-auto relative overflow-hidden select-none safe-top safe-bottom">
      {/* Top Status Bar Placeholder */}
      <div className="flex justify-between items-center text-xs font-semibold text-gray-800 pt-1 px-3 shrink-0">
        <span className="font-semibold text-xs sm:text-[13px]">9:41</span>
        <div className="flex items-center gap-1.5">
          {/* Signal Bars */}
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 h-1 bg-gray-900 rounded-xs"></span>
            <span className="w-0.5 h-1.5 bg-gray-900 rounded-xs"></span>
            <span className="w-0.5 h-2.5 bg-gray-900 rounded-xs"></span>
            <span className="w-0.5 h-3 bg-gray-900 rounded-xs"></span>
          </div>
          {/* Wifi */}
          <svg className="w-3.5 h-3.5 fill-gray-900" viewBox="0 0 24 24">
            <path d="M12 18c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5zm-5.7-4.3c3.1-3.1 8.2-3.1 11.3 0l1.4-1.4c-3.9-3.9-10.2-3.9-14.1 0l1.4 1.4zm2.8 2.8c1.6-1.6 4.1-1.6 5.7 0l1.4-1.4c-2.3-2.3-6.2-2.3-8.5 0l1.4 1.4z" />
          </svg>
          {/* Battery */}
          <div className="w-5 h-2.5 border border-gray-900 rounded-xs p-0.5 flex items-center">
            <div className="w-full h-full bg-gray-900 rounded-2xs"></div>
          </div>
        </div>
      </div>

      {/* Main Visual Carousel with 3-card stack */}
      <div className="relative my-auto py-2 sm:py-4 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="flex items-center justify-center gap-2 sm:gap-3 overflow-visible w-full px-1 sm:px-2"
          >
            {/* Left Preview Card */}
            <div
              onClick={() => setCurrentSlide((prev) => (prev > 0 ? prev - 1 : 2))}
              className="w-10 sm:w-16 h-36 sm:h-56 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer opacity-85 transform -translate-x-1 sm:-translate-x-2 shrink-0 shadow-sm"
            >
              <img
                src={slide.previewImages[0]}
                alt="Previous"
                className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
              />
            </div>

            {/* Center Main Card */}
            <div className="w-40 sm:w-56 h-56 sm:h-80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-gray-100 shrink-0 z-10">
              <img
                src={slide.previewImages[1]}
                alt={slide.title}
                className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
              />
            </div>

            {/* Right Preview Card */}
            <div
              onClick={() => setCurrentSlide((prev) => (prev < 2 ? prev + 1 : 0))}
              className="w-10 sm:w-16 h-36 sm:h-56 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer opacity-85 transform translate-x-1 sm:translate-x-2 shrink-0 shadow-sm"
            >
              <img
                src={slide.previewImages[2]}
                alt="Next"
                className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Title & Description */}
        <div className="text-center mt-4 sm:mt-7 px-3 sm:px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E53950] tracking-tight">
            {slide.title}
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-[13px] text-gray-500 max-w-[260px] mx-auto leading-relaxed">
            {slide.desc}
          </p>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center items-center gap-1.5 mt-3.5 sm:mt-5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide
                  ? 'bg-[#E53950] w-2.5 h-2.5'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Actions */}
      <div className="space-y-3 sm:space-y-4 pb-2 shrink-0">
        <p className="text-center text-xs text-gray-700">
          Already have an account?{' '}
          <button
            onClick={onSignIn}
            className="text-[#E53950] font-bold hover:underline cursor-pointer"
          >
            Sign in
          </button>
        </p>

        <Button
          onClick={onGetStarted}
          fullWidth
          size="lg"
          className="bg-[#B82828] hover:bg-[#A32222] text-white rounded-2xl py-3.5 sm:py-4 font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99] cursor-pointer"
        >
          Create an account
        </Button>
      </div>
    </div>
  );
};
