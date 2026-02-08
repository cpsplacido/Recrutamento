import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  // Steps: 1 (Cadastro), 2 (Técnico), 3 (DISC)
  // Calculate percentage
  const percentage = Math.min(100, Math.max(0, ((currentStep - 1) / (totalSteps - 1)) * 100));

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-white shadow-sm h-2">
      <div 
        className="h-full bg-brand-green transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};