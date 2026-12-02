import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ConceptDefinition, ConceptId } from '../types/oop';

interface QuickRevisionViewProps {
  concepts: ConceptDefinition[];
  onOpenConcept: (id: ConceptId) => void;
}

export const QuickRevisionView: React.FC<QuickRevisionViewProps> = ({
  concepts,
  onOpenConcept,
}) => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Quick Revision — All OOP Concepts
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Click any concept below to jump directly to its interactive visual diagram.
        </p>
      </div>

      {/* Visual Cheat-Sheet Overview Banner (inspired by clean textbook OOP summary) */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-4">
            <div className="text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
              Object-Oriented Programming
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              All 8 core OOP concepts at a glance
            </p>
          </div>
          <div className="md:col-span-8 space-y-2">
            {concepts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onOpenConcept(c.id)}
                className="w-full flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left hover:border-indigo-400 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
              >
                <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-400 shrink-0 w-36">
                  {c.shortTitle}
                </span>
                <span className="text-xs text-slate-700 dark:text-slate-300 flex-1">
                  {c.keyMeaning}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
