import React from 'react';

interface StackSuggestionCardProps {
  title: string;
  icon: React.ReactNode;
  techName: string;
  reason: string;
}

export const StackSuggestionCard: React.FC<StackSuggestionCardProps> = ({ title, icon, techName, reason }) => {
  return (
    <div className="bg-surface border border-surface p-6 w-full transform hover:-translate-y-2 hover:border-accent transition-all duration-300 shadow-lg">
      <div className="flex items-center gap-4 mb-4">
        <div className="text-accent">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-primary font-mono">{title}</h3>
      </div>
      <div>
        <h4 className="text-2xl font-semibold text-accent mb-2 font-mono">{techName}</h4>
        <p className="text-secondary">{reason}</p>
      </div>
    </div>
  );
};