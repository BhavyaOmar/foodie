'use client';

import React from 'react';

interface FloatingActionButtonProps {
  onClick: () => void;
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-orange-600 hover:bg-orange-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:shadow-2xl transition transform hover:scale-110 z-40 text-2xl font-bold"
    >
      +
    </button>
  );
}
