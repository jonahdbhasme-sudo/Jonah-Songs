
import React from 'react';

interface NavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  currentIndex: number;
  total: number;
}

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);


const Navigation: React.FC<NavigationProps> = ({ onPrevious, onNext, canGoPrevious, canGoNext, currentIndex, total }) => {
  
  const baseButtonClasses = "px-4 py-2 rounded-lg flex items-center justify-center font-semibold transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";
  const enabledButtonClasses = "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm";
  const disabledButtonClasses = "bg-gray-300 text-gray-500 cursor-not-allowed";

  return (
    <div className="w-full flex items-center justify-between">
      <button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`${baseButtonClasses} ${canGoPrevious ? enabledButtonClasses : disabledButtonClasses}`}
      >
        <ChevronLeftIcon />
        <span className="hidden sm:inline ml-2">Previous</span>
      </button>
      {total > 0 && (
        <span className="text-gray-700 font-medium">
          {currentIndex + 1} / {total}
        </span>
      )}
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className={`${baseButtonClasses} ${canGoNext ? enabledButtonClasses : disabledButtonClasses}`}
      >
        <span className="hidden sm:inline mr-2">Next</span>
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default Navigation;
