import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ConceptDefinition, ConceptId } from '../types/oop';

interface QuizViewProps {
  concepts: ConceptDefinition[];
  onOpenConcept: (id: ConceptId) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ concepts, onOpenConcept }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = concepts.reduce(
    (acc, c) => acc + (answers[c.id] === c.quiz.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Beginner Concept Check · {concepts.length} Questions
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Quick OOP Quiz
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right font-mono text-xs tabular-nums">
            <div className="text-slate-500 dark:text-slate-400">Score</div>
            <div className="text-base font-bold text-slate-900 dark:text-slate-100">
              {correctCount} / {concepts.length}
            </div>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {concepts.map((concept, idx) => {
          const picked = answers[concept.id];
          const hasPicked = picked !== undefined;
          const isRight = picked === concept.quiz.correctIndex;

          return (
            <div
              key={concept.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Question {idx + 1} · {concept.title}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenConcept(concept.id)}
                  className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <span>Open Visual</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <h2 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                {concept.quiz.question}
              </h2>

              <div className="mt-3 space-y-2">
                {concept.quiz.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const correct = optIdx === concept.quiz.correctIndex;
                  let cls =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-800';
                  if (hasPicked) {
                    if (correct) {
                      cls =
                        'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100';
                    } else if (chosen) {
                      cls =
                        'border-red-300 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-100';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [concept.id]: optIdx,
                        }))
                      }
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isRight
                      ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-200 bg-amber-50/60 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    {isRight ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span>Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-600" aria-hidden="true" />
                        <span>Good try</span>
                      </>
                    )}
                  </div>
                  <p>{concept.quiz.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
