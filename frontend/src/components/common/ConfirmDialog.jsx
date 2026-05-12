/**
 * Confirmation dialog for destructive actions
 */
import { HiExclamation } from 'react-icons/hi';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-sm glass-strong rounded-2xl p-6 shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-danger-500/20 flex items-center justify-center">
            <HiExclamation className="w-5 h-5 text-danger-400" />
          </div>
          <h3 className="text-lg font-semibold text-dark-50 font-heading">{title || 'Confirm Action'}</h3>
        </div>

        <p className="text-dark-300 text-sm mb-6">
          {message || 'Are you sure you want to proceed? This action cannot be undone.'}
        </p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-dark-300 bg-dark-600/50 hover:bg-dark-600 transition-default"
            id="confirm-cancel-btn"
          >
            Cancel
          </button>
          <button
            onClick={() => { onConfirm(); onClose(); }}
            className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-danger-500 hover:bg-danger-600 transition-default"
            id="confirm-delete-btn"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
