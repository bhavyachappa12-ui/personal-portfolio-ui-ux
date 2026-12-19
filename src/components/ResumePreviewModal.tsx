import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, CheckCircle2, FileText, Loader2, AlertCircle } from 'lucide-react';
import {
  RESUME_FILENAME,
  createResumePdfBlobUrl,
  generateResumePdf,
} from '../utils/generateResumePdf';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ isOpen, onClose }) => {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  useEffect(() => {
    if (!isOpen) return;

    let activeUrl: string | null = null;
    setLoadError(false);

    try {
      activeUrl = createResumePdfBlobUrl();
      setBlobUrl(activeUrl);
    } catch {
      setLoadError(true);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = prevOverflow;
      if (activeUrl) {
        URL.revokeObjectURL(activeUrl);
      }
      setBlobUrl(null);
    };
  }, [isOpen, onClose]);

  const handleDownload = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    try {
      await generateResumePdf();
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2400);
    } catch {
      setDownloadState('idle');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] max-h-[920px] bg-white border border-[#E5E5E5] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#FAFAF8] border-b border-[#E5E5E5] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#171717] truncate">
                    {RESUME_FILENAME}
                  </h3>
                  <p className="text-[11px] font-mono text-[#666666]">
                    A4 PDF Preview · Ready to share
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloadState === 'downloading'}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white transition-all active:scale-95 disabled:opacity-70 ${
                    downloadState === 'done'
                      ? 'bg-emerald-600'
                      : 'bg-[#171717] hover:bg-[#7C3AED]'
                  }`}
                >
                  {downloadState === 'downloading' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span className="hidden sm:inline">Saving...</span>
                    </>
                  ) : downloadState === 'done' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Download PDF</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-full bg-white border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Viewport */}
            <div className="flex-1 bg-[#FAFAF8] relative overflow-hidden">
              {loadError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-[#171717]">
                    Could not render inline preview in this browser.
                  </p>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#7C3AED] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF Instead</span>
                  </button>
                </div>
              ) : blobUrl ? (
                <iframe
                  src={`${blobUrl}#view=FitH`}
                  title="Chappa Naga Venkata Bhavya Resume PDF Preview"
                  className="w-full h-full border-0 bg-white preserve-light"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center gap-2 text-sm text-[#666666]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#7C3AED]" />
                  <span>Generating resume preview...</span>
                </div>
              )}
            </div>

            {/* Subtle Footer Hint for browsers that don't embed PDFs */}
            <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-[#E5E5E5] flex items-center justify-between gap-3 text-[11px] text-[#666666] shrink-0">
              <span>Press Esc or click outside to close.</span>
              <span className="hidden sm:inline font-mono">
                If your browser hides embedded PDFs, use Download PDF above.
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
