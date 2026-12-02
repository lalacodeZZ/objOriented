import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ConceptId } from '../types/oop';

interface CompareRow {
  concept: string;
  meaning: string;
  cpp: string;
  java: string;
  linkedId: ConceptId;
}

const ROWS: CompareRow[] = [
  {
    concept: 'Class',
    meaning: 'Blueprint of objects (no memory)',
    cpp: 'class Student { ... };',
    java: 'class Student { ... }',
    linkedId: 'class',
  },
  {
    concept: 'Object',
    meaning: 'Instance of a class (uses memory)',
    cpp: 'Animal dog; / new Animal()',
    java: 'Animal dog = new Animal();',
    linkedId: 'object',
  },
  {
    concept: 'Encapsulation',
    meaning: 'Wrapping data & functions',
    cpp: 'private: / public: sections',
    java: 'private / public keywords',
    linkedId: 'encapsulation',
  },
  {
    concept: 'Data Abstraction',
    meaning: 'Hiding implementation details',
    cpp: 'Pure virtual (= 0) class',
    java: 'interface / abstract class',
    linkedId: 'abstraction',
  },
  {
    concept: 'Inheritance',
    meaning: 'Reusing parent properties (5 types)',
    cpp: 'class Dog : public Animal (supports Multiple)',
    java: 'class Dog extends Animal (Multiple via interfaces)',
    linkedId: 'inheritance',
  },
  {
    concept: 'Polymorphism',
    meaning: 'One name, multiple forms',
    cpp: 'Overloading + virtual functions',
    java: 'Overloading + method overriding',
    linkedId: 'polymorphism',
  },
  {
    concept: 'Data Binding',
    meaning: 'Mapping call to definition',
    cpp: 'Early (normal) vs Late (virtual)',
    java: 'Static vs Runtime (default)',
    linkedId: 'data-binding',
  },
  {
    concept: 'Message Passing',
    meaning: 'Communication between objects',
    cpp: 'emp.find_salary(name);',
    java: 'emp.findSalary(name);',
    linkedId: 'message-passing',
  },
];

interface CompareViewProps {
  onOpenConcept: (id: ConceptId) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({ onOpenConcept }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Side-by-Side Reference · C++ · Java
        </p>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
          OOP Concepts in C++ vs. Java
        </h1>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <th className="py-3 px-4">Concept</th>
              <th className="py-3 px-4">Key Meaning</th>
              <th className="py-3 px-4">C++</th>
              <th className="py-3 px-4">Java</th>
              <th className="py-3 px-4 text-right">Visual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ROWS.map((row) => (
              <tr
                key={row.linkedId}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">
                  {row.concept}
                </td>
                <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">
                  {row.meaning}
                </td>
                <td className="py-3.5 px-4 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {row.cpp}
                </td>
                <td className="py-3.5 px-4 font-mono text-xs text-indigo-700 dark:text-indigo-300">
                  {row.java}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onOpenConcept(row.linkedId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
