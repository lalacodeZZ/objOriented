import React from 'react';
import { X } from 'lucide-react';
import { ConceptDefinition, ConceptId } from '../types/oop';

interface CurriculumSidebarProps {
  concepts: ConceptDefinition[];
  activeConceptId: ConceptId;
  onSelectConcept: (id: ConceptId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const GROUPS = ['Core OOP Concepts', 'Runtime & Design'] as const;

export const CurriculumSidebar: React.FC<CurriculumSidebarProps> = ({
  concepts,
  activeConceptId,
  onSelectConcept,
  mobileOpen,
  onCloseMobile,
}) => {
  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 lg:hidden">
        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
          OOP Concepts
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close menu"
          className="p-1 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav
        aria-label="OOP concepts navigation"
        className="flex-1 overflow-y-auto custom-scrollbar px-3 py-5 space-y-6"
      >
        {GROUPS.map((groupName) => {
          const items = concepts.filter((c) => c.groupLabel === groupName);
          return (
            <div key={groupName}>
              <div className="px-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {groupName}
              </div>
              <ul className="mt-2 space-y-0.5">
                {items.map((item) => {
                  const isActive = item.id === activeConceptId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConcept(item.id);
                          onCloseMobile();
                        }}
                        className={`flex w-full items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs shrink-0 ${
                            isActive
                              ? 'text-indigo-600 dark:text-indigo-400'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.number}.
                        </span>
                        <span className="truncate">{item.shortTitle}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 border-r border-slate-200 bg-slate-50/30 dark:border-slate-800 dark:bg-slate-950">
        <div className="sticky top-14 h-[calc(100vh-3.5rem)]">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-68 border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
