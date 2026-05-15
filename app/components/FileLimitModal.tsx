import React from "react";

interface FileLimitModalProps {
  open: boolean;
  type: "image" | "pdf" | "document";
  limit?: string | undefined;
  onClose: () => void;
}

export default function FileLimitModal({ open, type, limit, onClose }: FileLimitModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-500 mx-auto flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">File Too Large</h3>
          <p className="text-gray-600 text-sm mb-6">
            The {type} you selected exceeds the maximum allowed size of {limit || "1.5MB"}. Please choose a smaller file.
          </p>
          <button onClick={onClose} className="w-full bg-[#C15F3C] text-white font-bold py-3 rounded-xl hover:bg-[#A94E30] transition-colors">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
