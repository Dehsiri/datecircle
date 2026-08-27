import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';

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
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80',
      '/assets/abimbola-ayo.jpg',
    ],
  },
  {
    id: 2,
    title: 'Matches',
    desc: 'We match you with people that have a large array of similar interests.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=500&q=80',
      '/assets/tedehs-persona.jpg',
    ],
  },
  {
    id: 3,
    title: 'Premium',
    desc: 'Sign up today and enjoy the first month of premium benefits on us.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    ],
  },
];

export const WalkthroughCarousel: React.FC<WalkthroughCarouselProps> = ({
  onGetStarted,
  onSignIn,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slide = SLIDES[currentSlide];

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      onGetStarted();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-6 max-w-md mx-auto relative overflow-hidden select-none">
      {/* Top Status Bar Placeholder */}
      <div className="flex justify-between items-center text-xs font-semibold text-gray-500 pt-2 px-2">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px]">●●●</span>
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* Main Visual Carousel with 3-card stack */}
      <div className="relative my-auto py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="flex items-center justify-center gap-3 overflow-hidden px-4"
          >
            {/* Left Preview Card */}
            <div className="w-20 h-52 rounded-2xl overflow-hidden opacity-40 transform scale-90 shrink-0 shadow-sm border border-gray-100">
              <img
                src={slide.previewImages[0]}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center Main Card */}
            <div className="w-56 h-72 rounded-3xl overflow-hidden shadow-card border-2 border-white ring-1 ring-black/5 shrink-0 z-10">
              <img
                src={slide.previewImages[1]}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Preview Card */}
            <div className="w-20 h-52 rounded-2xl overflow-hidden opacity-40 transform scale-90 shrink-0 shadow-sm border border-gray-100">
              <img
                src={slide.previewImages[2]}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Title & Description */}
        <div className="text-center mt-8 px-4">
          <h2 className="text-2xl font-bold text-rose-primary tracking-tight">
            {slide.title}
          </h2>
          <p className="mt-2.5 text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
            {slide.desc}
          </p>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-6 bg-rose-primary'
                  : 'w-2 bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Actions */}
      <div className="space-y-4 pb-4">
        <p className="text-center text-xs text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onSignIn}
            className="text-rose-primary font-bold hover:underline"
          >
            Sign in
          </button>
        </p>

        <Button
          onClick={handleNext}
          fullWidth
          size="lg"
          className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-4 font-semibold shadow-md"
        >
          {currentSlide === SLIDES.length - 1 ? 'Create an account' : 'Next'}
        </Button>
      </div>
    </div>
  );
};
