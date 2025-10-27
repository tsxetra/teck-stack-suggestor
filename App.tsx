import React, { useState, useCallback } from 'react';
import { ProjectInput } from './components/ProjectInput';
import { StackSuggestionCard } from './components/StackSuggestionCard';
import { getTechStackSuggestion } from './services/geminiService';
import type { TechStack } from './types';
import { FrontendIcon, BackendIcon, DatabaseIcon } from './components/icons';

const App: React.FC = () => {
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [suggestions, setSuggestions] = useState<TechStack | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDescription.trim()) return;

    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const result = await getTechStackSuggestion(projectDescription);
      setSuggestions(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [projectDescription]);

  return (
    <div className="min-h-screen bg-background text-primary font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-4xl flex flex-col items-center space-y-12">
        <header className="text-center space-y-2">
          <h1 className="font-mono text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Tech <span className="text-accent">Blueprint</span> Generator
          </h1>
          <p className="text-lg text-secondary max-w-2xl">
            Describe your project, and our AI architect will draft the optimal technology blueprint.
          </p>
        </header>

        <div className="w-full p-6 bg-surface border border-surface/50 shadow-2xl">
           <ProjectInput 
            description={projectDescription}
            setDescription={setProjectDescription}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>

        {error && (
          <div className="w-full max-w-2xl p-4 bg-highlight/10 border border-highlight/50 text-highlight">
            <p className="font-bold text-center">Blueprint Error</p>
            <p className="text-center mt-1">{error}</p>
          </div>
        )}

        {suggestions && (
          <div className="w-full max-w-4xl animate-fade-in">
            <h2 className="font-mono text-3xl font-bold text-center mb-8">Your Project Blueprint</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <StackSuggestionCard
                title="Frontend"
                icon={<FrontendIcon className="w-8 h-8"/>}
                techName={suggestions.frontend.name}
                reason={suggestions.frontend.reason}
              />
              <StackSuggestionCard
                title="Backend"
                icon={<BackendIcon className="w-8 h-8"/>}
                techName={suggestions.backend.name}
                reason={suggestions.backend.reason}
              />
              <StackSuggestionCard
                title="Database"
                icon={<DatabaseIcon className="w-8 h-8"/>}
                techName={suggestions.database.name}
                reason={suggestions.database.reason}
              />
            </div>
          </div>
        )}
      </main>
      <footer className="mt-auto pt-8 text-center text-secondary text-xs font-mono">
        <p>Architecture by Gemini</p>
      </footer>
    </div>
  );
};

export default App;