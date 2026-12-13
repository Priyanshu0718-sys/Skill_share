import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const styles = {
    success: 'border-forest/20 bg-forest text-white',
    info: 'border-[#DCE2DC] bg-white text-charcoal',
    error: 'border-red-300 bg-red-600 text-white',
  };

  const Icon =
    toast.type === 'error'
      ? AlertCircle
      : toast.type === 'info'
        ? Info
        : CheckCircle2;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm">
      <div
        role="status"
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg ${
          styles[toast.type] || styles.success
        }`}
      >
        <Icon className={`h-5 w-5 shrink-0 ${toast.type === 'success' ? 'text-lime' : ''}`} />
        <p className="text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          className="ml-1 rounded-lg p-1 opacity-75 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
