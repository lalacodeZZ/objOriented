import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import { CONCEPTS } from './data/concepts';
import { ConceptId, LanguageChoice, ViewMode } from './types/oop';
import { TopBar } from './components/TopBar';
import { CurriculumSidebar } from './components/CurriculumSidebar';
import { ConceptVisualizer } from './components/ConceptVisualizer';
import { QuickRevisionView } from './components/QuickRevisionView';
import { CompareView } from './components/CompareView';
import { QuizView } from './components/QuizView';

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>('visualizer');
  const [activeConceptId, setActiveConceptId] = useState<ConceptId>('class');
  const [codeLang, setCodeLang] = useState<LanguageChoice>('cpp');
  const [showCode, setShowCode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const conceptIndex = useMemo(
    () => Math.max(0, CONCEPTS.findIndex((c) => c.id === activeConceptId)),
    [activeConceptId]
  );
  const concept = CONCEPTS[conceptIndex];

  const selectConcept = (id: ConceptId) => {
    setActiveConceptId(id);
    setActiveView('visualizer');
  };

  const effectiveCode =
    codeLang === 'cpp' && concept.code.cpp ? concept.code.cpp : concept.code.java;

  const prevConcept = conceptIndex > 0 ? CONCEPTS[conceptIndex - 1] : null;
  const nextConcept = conceptIndex < CONCEPTS.length - 1 ? CONCEPTS[conceptIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <TopBar activeView={activeView} onSelectView={(v) => setActiveView(v)} />

      {activeView === 'revision' ? (
        <main className="flex-1">
          <QuickRevisionView concepts={CONCEPTS} onOpenConcept={selectConcept} />
        </main>
      ) : activeView === 'compare' ? (
        <main className="flex-1">
          <CompareView onOpenConcept={selectConcept} />
        </main>
      ) : activeView === 'quiz' ? (
        <main className="flex-1">
          <QuizView concepts={CONCEPTS} onOpenConcept={selectConcept} />
        </main>
      ) : (
        <div className="mx-auto flex w-full max-w-[1320px] flex-1">
          <CurriculumSidebar
            concepts={CONCEPTS}
            activeConceptId={concept.id}
            onSelectConcept={selectConcept}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="min-w-0 flex-1 px-4 sm:px-10 py-8">
            <div className="mx-auto max-w-3xl">
              {/* Top Utility */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300"
                  >
                    <Menu className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Topics</span>
                  </button>
                  <span>
                    {concept.groupLabel} · {concept.number} of {CONCEPTS.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDarkMode((d) => !d)}
                  aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {darkMode ? (
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* 1. Define */}
              <section className="mt-5">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
                  {concept.title}
                </h1>

                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {concept.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Example:{' '}
                  </span>
                  {concept.exampleSummary}
                </p>
              </section>

              {/* 2. Visualize */}
              <section className="mt-7">
                <ConceptVisualizer conceptId={concept.id} />
              </section>

              {/* 3. Optional Simple Code */}
              <section className="mt-6">
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-50/70 dark:bg-slate-950/50">
                    <button
                      type="button"
                      onClick={() => setShowCode((s) => !s)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                    >
                      <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span>{showCode ? 'Hide Code Example' : 'View Code Example'}</span>
                      {showCode ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {showCode && (
                      <div className="inline-flex items-center rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
                        {concept.code.cpp && (
                          <button
                            type="button"
                            onClick={() => setCodeLang('cpp')}
                            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                              codeLang === 'cpp'
                                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            C++
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setCodeLang('java')}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                            codeLang === 'java' || !concept.code.cpp
                              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          Java
                        </button>
                      </div>
                    )}
                  </div>

                  {showCode && (
                    <pre className="border-t border-slate-200 p-4 overflow-x-auto custom-scrollbar font-mono text-[13px] leading-6 text-slate-800 dark:border-slate-800 dark:text-slate-200">
                      <code>{effectiveCode.lines.join('\n')}</code>
                    </pre>
                  )}
                </div>
              </section>

              {/* Prev / Next */}
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                {prevConcept ? (
                  <button
                    type="button"
                    onClick={() => selectConcept(prevConcept.id)}
                    className="flex items-center gap-2 text-left text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {prevConcept.number}. {prevConcept.shortTitle}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextConcept ? (
                  <button
                    type="button"
                    onClick={() => selectConcept(nextConcept.id)}
                    className="flex items-center gap-2 text-right text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <span>
                      {nextConcept.number}. {nextConcept.shortTitle}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
