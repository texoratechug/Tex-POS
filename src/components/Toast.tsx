import React from 'react';
import { usePOS } from '../context/POSContext';

export const Toast: React.FC = () => {
  const { toastMessage } = usePOS();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[100] bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-DEFAULT shadow-lg border-2 border-primary flex items-center gap-3 animate-bounce">
      <span className="material-symbols-outlined text-secondary-fixed">info</span>
      <span className="font-label-lg text-label-lg">{toastMessage}</span>
    </div>
  );
};
