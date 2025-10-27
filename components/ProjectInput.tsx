import React from 'react';

interface ProjectInputProps {
  description: string;
  setDescription: (description: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const ProjectInput: React.FC<ProjectInputProps> = ({ description, setDescription, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-2xl space-y-4">
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Describe your project's requirements... e.g., 'A real-time collaborative whiteboard for remote teams with drawing tools and video chat.'"
        className="w-full h-40 p-4 bg-background border border-secondary/50 focus:ring-1 focus:ring-accent focus:border-accent focus:outline-none transition-all duration-200 resize-none placeholder-secondary font-mono"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !description.trim()}
        className="w-full flex items-center justify-center py-3 px-6 bg-accent/10 border border-accent text-accent font-mono font-bold hover:bg-accent/20 disabled:bg-secondary/20 disabled:text-secondary disabled:border-secondary disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Drafting Blueprint...
          </>
        ) : (
          'Generate Blueprint'
        )}
      </button>
    </form>
  );
};