import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetName?: string;
  onReportSubmitted?: (reason: string, details?: string) => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  targetName = 'Abimbola Ayo',
  onReportSubmitted,
}) => {
  const [selectedReason, setSelectedReason] = useState<string>('Inappropriate or explicit content');
  const [details, setDetails] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const reportReasons = [
    'Inappropriate or explicit content',
    'Solicitation or commercial activity',
    'Harassment or offensive behavior',
    'Fake profile or impersonation',
    'Feels unsafe or suspicious',
    'Other reason',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#EA4358', '#FF6B8B', '#FEECEE'],
      });
    } catch {}

    if (onReportSubmitted) {
      onReportSubmitted(selectedReason, details);
    }

    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 1800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl p-4 sm:p-6 w-full max-w-sm shadow-2xl relative border border-gray-100 text-left max-h-[90dvh] overflow-y-auto no-scrollbar"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {isSubmitted ? (
            <div className="py-6 sm:py-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1A1D28]">
                Report Submitted
              </h3>
              <p className="text-xs text-gray-500 max-w-xs mt-1.5 leading-relaxed">
                Thank you for helping keep Date Circle safe and respectful. Our safety team will review this report promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-rose-50 text-[#EA4358] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#1A1D28] truncate">
                    Report {targetName.split(' ')[0]}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                    Select a reason for reporting this conversation
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2 pt-1 max-h-[200px] sm:max-h-[220px] overflow-y-auto pr-1 no-scrollbar">
                {reportReasons.map((reason) => (
                  <label
                    key={reason}
                    className={`flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                      selectedReason === reason
                        ? 'border-[#EA4358] bg-[#FFF0F2] text-[#EA4358]'
                        : 'border-gray-200 bg-[#FBFBFC] text-gray-700 hover:bg-gray-100/70'
                    }`}
                  >
                    <input
                      type="radio"
                      name="reportReason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={() => setSelectedReason(reason)}
                      className="accent-[#EA4358] w-4 h-4 shrink-0"
                    />
                    <span className="leading-tight">{reason}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 block mb-1">
                  Additional details (optional)
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Provide any additional context..."
                  rows={2}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none focus:ring-2 focus:ring-[#EA4358]/20 focus:border-[#EA4358] text-[#1A1D28] placeholder:text-gray-400 font-medium"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 sm:py-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 sm:py-3 rounded-xl bg-[#EA4358] hover:bg-[#D42A42] text-white text-xs font-bold transition-all shadow-xs active:scale-[0.98] cursor-pointer"
                >
                  Submit Report
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
