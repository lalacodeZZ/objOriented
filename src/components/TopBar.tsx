import React from 'react';
import { ViewMode } from '../types/oop';

interface TopBarProps {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeView, onSelectView }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectView('visualizer')}
          className="text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 dark:text-slate-100 dark:hover:text-indigo-400"
        >
          objOriented
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onSelectView('visualizer')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 dark:hover:text-slate-100 ${
              activeView === 'visualizer'
                ? 'text-indigo-600 underline decoration-indigo-600 decoration-2 underline-offset-8 dark:text-indigo-400 dark:decoration-indigo-400'
                : ''
            }`}
          >
            Concepts
          </button>
          <button
            type="button"
            onClick={() => onSelectView('revision')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 dark:hover:text-slate-100 ${
              activeView === 'revision'
                ? 'text-indigo-600 underline decoration-indigo-600 decoration-2 underline-offset-8 dark:text-indigo-400 dark:decoration-indigo-400'
                : ''
            }`}
          >
            Quick Revision
          </button>
          <button
            type="button"
            onClick={() => onSelectView('compare')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 dark:hover:text-slate-100 ${
              activeView === 'compare'
                ? 'text-indigo-600 underline decoration-indigo-600 decoration-2 underline-offset-8 dark:text-indigo-400 dark:decoration-indigo-400'
                : ''
            }`}
          >
            C++ vs Java
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'quiz' ? 'visualizer' : 'quiz')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'quiz'
                ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600'
            }`}
          >
            {activeView === 'quiz' ? 'Back to Visuals' : 'Quick Quiz'}
          </button>
        </div>
      </div>
    </header>
  );
};
