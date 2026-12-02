import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Circle,
  Lock,
  Play,
  Plus,
  Send,
  Shield,
  ShieldAlert,
  Square,
  Triangle,
  Unlock,
} from 'lucide-react';
import { ConceptId } from '../types/oop';

interface ConceptVisualizerProps {
  conceptId: ConceptId;
}

/* 1. CLASS */
const ClassVisual: React.FC = () => {
  const [instances, setInstances] = useState<string[]>([]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-6 rounded-xl border-2 border-dashed border-indigo-300 bg-white p-5 dark:border-indigo-700 dark:bg-slate-900">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-indigo-700 dark:text-indigo-300">
            Class Blueprint
          </span>
          <span className="font-mono text-slate-500">Memory: 0 bytes</span>
        </div>
        <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">Student</div>

        <div className="mt-4 space-y-2 text-xs">
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
            <span className="text-slate-500">Data Members: </span>
            <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
              rollNo, name, course
            </span>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
            <span className="text-slate-500">Member Functions: </span>
            <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
              calculate_attendance(), find_result()
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setInstances((prev) =>
              prev.length >= 3 ? prev : [...prev, `student${prev.length + 1}`]
            )
          }
          disabled={instances.length >= 3}
          className="mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-45"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{instances.length >= 3 ? '3 Objects Created' : 'Create Student Object'}</span>
        </button>
      </div>

      <div className="hidden md:flex md:col-span-1 justify-center text-slate-400">
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </div>

      <div className="md:col-span-5 space-y-2.5">
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Memory Allocation (RAM)
        </div>
        {instances.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900">
            Zero memory used yet. Click &quot;Create Student Object&quot; to allocate an instance.
          </div>
        ) : (
          instances.map((name, i) => (
            <div
              key={name}
              className="rounded-xl border border-emerald-300 bg-white px-4 py-3 flex items-center justify-between text-xs dark:border-emerald-800 dark:bg-slate-900"
            >
              <div>
                <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {name} (Object)
                </div>
                <div className="text-[11px] text-slate-500">
                  rollNo: {101 + i} · Ready in memory
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                Allocated
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* 2. OBJECT */
const ObjectVisual: React.FC = () => {
  const [action, setAction] = useState<'idle' | 'eat' | 'run' | 'bark'>('idle');

  const statusText = {
    idle: 'Waiting for a behaviour call...',
    eat: 'Dog is eating! (eat() executed)',
    run: 'Dog is running fast! (run() executed)',
    bark: '"Woof! Woof!" (bark() executed)',
  }[action];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <span className="font-bold text-base text-slate-900 dark:text-slate-100">Dog</span>
            <span className="ml-2 text-slate-500">(Object of Animal)</span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            Identity #1042 · In RAM
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          {[
            ['ID', '1042'],
            ['Name', 'Bruno'],
            ['Breed', 'Beagle'],
            ['Age / Colour', '3 yrs · Tan'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80 dark:bg-slate-950 dark:border-slate-800"
            >
              <div className="text-[11px] text-slate-500">{k}</div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-5 space-y-2.5">
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Trigger Object Behaviours
        </div>
        {(
          [
            { id: 'eat', label: 'dog.eat()' },
            { id: 'run', label: 'dog.run()' },
            { id: 'bark', label: 'dog.bark()' },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setAction(b.id)}
            className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold transition-colors ${
              action === b.id
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span>{b.label}</span>
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ))}

        <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {statusText}
        </div>
      </div>
    </div>
  );
};

/* 3. ENCAPSULATION */
const EncapsulationVisual: React.FC = () => {
  const [rollNo, setRollNo] = useState(101);
  const [studentName, setStudentName] = useState('Ananya');
  const [msg, setMsg] = useState<{ tone: 'safe' | 'blocked'; text: string }>({
    tone: 'safe',
    text: 'Private fields rollNo and name are wrapped safely inside Student.',
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 space-y-2.5">
        <button
          type="button"
          onClick={() => {
            const nextRoll = rollNo + 1;
            const nextName = studentName === 'Ananya' ? 'Rohan' : 'Ananya';
            setRollNo(nextRoll);
            setStudentName(nextName);
            setMsg({
              tone: 'safe',
              text: `public set_data(${nextRoll}, "${nextName}") updated private fields safely.`,
            });
          }}
          className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-800 hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <span>Call public set_data()</span>
          <Unlock className="w-4 h-4 text-emerald-600" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() =>
            setMsg({
              tone: 'safe',
              text: `public view_data() -> Roll: ${rollNo}, Name: ${studentName}`,
            })
          }
          className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-800 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <span>Call public view_data()</span>
          <Unlock className="w-4 h-4 text-indigo-600" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() =>
            setMsg({
              tone: 'blocked',
              text: 'Blocked! rollNo is private—cannot be modified directly from outside.',
            })
          }
          className="w-full flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 px-4 py-3 text-xs font-medium text-red-800 hover:bg-red-100/70 dark:border-red-900/70 dark:bg-red-950/30 dark:text-red-300"
        >
          <span>Direct edit: student.rollNo = -1</span>
          <ShieldAlert className="w-4 h-4 text-red-600" aria-hidden="true" />
        </button>
      </div>

      <div className="hidden md:flex md:col-span-2 flex-col items-center gap-1">
        <Shield
          className={`w-8 h-8 ${
            msg.tone === 'blocked' ? 'text-red-600' : 'text-emerald-600 dark:text-emerald-400'
          }`}
          aria-hidden="true"
        />
        <span className="text-[11px] text-slate-500">Class Capsule</span>
      </div>

      <div className="md:col-span-5 rounded-2xl border-2 border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>class Student</span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Lock className="w-3 h-3" aria-hidden="true" />
            private data
          </span>
        </div>

        <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950">
          <div className="flex justify-between">
            <span className="text-slate-500">rollNo:</span>
            <span className="font-bold">{rollNo}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">name:</span>
            <span className="font-bold">&quot;{studentName}&quot;</span>
          </div>
        </div>

        <div
          className={`mt-3 rounded-lg px-3 py-2 text-xs ${
            msg.tone === 'blocked'
              ? 'bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-200'
              : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
          }`}
        >
          {msg.text}
        </div>
      </div>
    </div>
  );
};

/* 4. DATA ABSTRACTION */
const AbstractionVisual: React.FC = () => {
  const [sorted, setSorted] = useState(false);
  const [peekInside, setPeekInside] = useState(false);
  const values = sorted ? [3, 7, 19, 42] : [42, 7, 19, 3];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Public Interface (What You See)
          </div>
          <div className="mt-3 flex items-center gap-2 font-mono text-sm">
            {values.map((v, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 py-2 text-center font-bold dark:border-slate-800 dark:bg-slate-950"
              >
                {v}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSorted((s) => !s)}
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {sorted ? 'Reset Array' : 'Call sort(values)'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between text-xs font-semibold mb-3">
          <span>Hidden Implementation</span>
          <button
            type="button"
            onClick={() => setPeekInside((p) => !p)}
            className="text-indigo-600 hover:underline dark:text-indigo-400"
          >
            {peekInside ? 'Hide Details' : 'Peek Inside'}
          </button>
        </div>

        {peekInside ? (
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
              1. Pick pivot element &amp; partition sub-arrays
            </div>
            <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
              2. Recursively sort left &amp; right halves (QuickSort / TimSort)
            </div>
            <p className="pt-1 text-[11px] text-slate-500">
              As a caller, you never need to know which algorithm runs inside!
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 p-7 text-center text-xs text-slate-400 dark:border-slate-800">
            Internal sorting steps are hidden behind <span className="font-mono">sort()</span>.
          </div>
        )}
      </div>
    </div>
  );
};

/* 5. INHERITANCE & ALL 5 TYPES */
type InheritanceType = 'single' | 'multiple' | 'multilevel' | 'hierarchical' | 'hybrid';

const INHERITANCE_INFO: Record<
  InheritanceType,
  { label: string; caption: string; langNote: string }
> = {
  single: {
    label: 'Single',
    caption: 'One Derived class (Dog) inherits from one Base class (Animal). Diagram: A -> B',
    langNote: 'Supported identically in both C++ and Java.',
  },
  multiple: {
    label: 'Multiple',
    caption: 'One Derived class (Child) inherits from two Base classes (Father + Mother). Diagram: A + B -> C',
    langNote: 'C++ supports multiple class inheritance directly; Java uses multiple interfaces.',
  },
  multilevel: {
    label: 'Multilevel',
    caption: 'A class derives from another derived class in a chain. Diagram: A -> B -> C',
    langNote: 'Supported identically in both C++ and Java.',
  },
  hierarchical: {
    label: 'Hierarchical',
    caption: 'Multiple Derived classes (Dog, Cat, Tiger) share one single Base class (Animal).',
    langNote: 'Supported identically in both C++ and Java.',
  },
  hybrid: {
    label: 'Hybrid',
    caption: 'Combines two or more inheritance patterns (e.g., Hierarchical + Multiple).',
    langNote: 'C++ uses virtual inheritance to avoid ambiguity; Java combines class + interfaces.',
  },
};

const BoxNode: React.FC<{ title: string; role: string; highlight?: boolean }> = ({
  title,
  role,
  highlight,
}) => (
  <div
    className={`rounded-xl border px-4 py-2.5 text-center min-w-[110px] ${
      highlight
        ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/40'
        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
    }`}
  >
    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{title}</div>
    <div className="text-[10px] text-slate-500 dark:text-slate-400">{role}</div>
  </div>
);

const InheritanceVisual: React.FC = () => {
  const [type, setType] = useState<InheritanceType>('single');
  const meta = INHERITANCE_INFO[type];

  return (
    <div className="space-y-5">
      <div className="inline-flex flex-wrap rounded-lg bg-slate-200/70 p-1 gap-0.5 dark:bg-slate-800">
        {(Object.keys(INHERITANCE_INFO) as InheritanceType[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setType(key)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              type === key
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            {INHERITANCE_INFO[key].label}
          </button>
        ))}
      </div>

      {/* Tree Diagram Area */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col items-center justify-center min-h-[210px] dark:border-slate-800 dark:bg-slate-900">
        {type === 'single' && (
          <div className="flex flex-col items-center gap-3">
            <BoxNode title="Animal (A)" role="Base Class" />
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <BoxNode title="Dog (B)" role="Derived Class" highlight />
          </div>
        )}

        {type === 'multiple' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-6">
              <BoxNode title="Father (A)" role="Base 1" />
              <BoxNode title="Mother (B)" role="Base 2" />
            </div>
            <div className="flex items-center gap-12 text-indigo-600">
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </div>
            <BoxNode title="Child (C)" role="Inherits A + B" highlight />
          </div>
        )}

        {type === 'multilevel' && (
          <div className="flex flex-col items-center gap-2.5">
            <BoxNode title="Grandparent (A)" role="Base" />
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <BoxNode title="Parent (B)" role="Derived from A" />
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <BoxNode title="Child (C)" role="Derived from B" highlight />
          </div>
        )}

        {type === 'hierarchical' && (
          <div className="flex flex-col items-center gap-3">
            <BoxNode title="Animal" role="Single Base Class" highlight />
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <div className="flex flex-wrap justify-center gap-3">
              <BoxNode title="Dog" role="Derived 1" />
              <BoxNode title="Cat" role="Derived 2" />
              <BoxNode title="Tiger" role="Derived 3" />
            </div>
          </div>
        )}

        {type === 'hybrid' && (
          <div className="flex flex-col items-center gap-2.5">
            <BoxNode title="Device (A)" role="Root Base" />
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <div className="flex items-center gap-6">
              <BoxNode title="Printer (B)" role="Hierarchical" />
              <BoxNode title="Scanner (C)" role="Hierarchical" />
            </div>
            <ArrowDown className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <BoxNode title="AllInOne (D)" role="Multiple (B + C)" highlight />
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-900">
        <div className="font-medium text-slate-800 dark:text-slate-200">{meta.caption}</div>
        <div className="text-slate-500 dark:text-slate-400">{meta.langNote}</div>
      </div>
    </div>
  );
};

/* 6. POLYMORPHISM */
const SHAPES = [
  { id: 'circle', call: 'draw(Circle)', label: 'Circle', desc: 'Draws a smooth round circle' },
  { id: 'box', call: 'draw(Box)', label: 'Box', desc: 'Draws a 4-sided square box' },
  { id: 'triangle', call: 'draw(Triangle)', label: 'Triangle', desc: 'Draws a 3-sided triangle' },
] as const;

const PolymorphismVisual: React.FC = () => {
  const [shape, setShape] = useState<'circle' | 'box' | 'triangle'>('circle');
  const current = SHAPES.find((s) => s.id === shape)!;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 space-y-2.5">
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Same Function Name: <span className="font-mono text-indigo-600 dark:text-indigo-400">draw()</span>
        </div>
        {SHAPES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setShape(s.id)}
            className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left font-mono text-xs font-semibold transition-colors ${
              shape === s.id
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span>{s.call}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col items-center justify-center text-center min-h-[210px] dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
          {shape === 'circle' && <Circle className="w-12 h-12" aria-hidden="true" />}
          {shape === 'box' && <Square className="w-12 h-12" aria-hidden="true" />}
          {shape === 'triangle' && <Triangle className="w-12 h-12" aria-hidden="true" />}
        </div>
        <div className="mt-3 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
          {current.call}
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{current.desc}</p>
      </div>
    </div>
  );
};

/* 7. DATA BINDING */
const DataBindingVisual: React.FC = () => {
  const [bindingMode, setBindingMode] = useState<'early' | 'late'>('early');
  const [runtimeObj, setRuntimeObj] = useState<'Dog' | 'Cat'>('Dog');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => setBindingMode('early')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
            bindingMode === 'early'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Early Binding (Compile Time)
        </button>
        <button
          type="button"
          onClick={() => setBindingMode('late')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
            bindingMode === 'late'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Late Binding (Runtime)
        </button>
      </div>

      {bindingMode === 'early' ? (
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="md:col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950">
            <div className="text-[11px] text-slate-500 mb-1">Function Call</div>
            <div className="font-bold">add(2, 3)</div>
          </div>
          <div className="md:col-span-3 flex flex-col items-center text-center text-emerald-600 dark:text-emerald-400">
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] font-semibold mt-1">Locked at Compile Time</span>
          </div>
          <div className="md:col-span-4 rounded-xl border border-emerald-300 bg-emerald-50/60 p-3.5 font-mono text-xs dark:border-emerald-800 dark:bg-emerald-950/30">
            <div className="text-[11px] text-emerald-700 dark:text-emerald-300 mb-1">
              Direct Match (Fast)
            </div>
            <div className="font-bold">int add(int a, int b)</div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400">
              Choose object inside <span className="font-mono font-semibold">Animal* ptr</span> at runtime:
            </span>
            <div className="inline-flex gap-1.5">
              {(['Dog', 'Cat'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setRuntimeObj(t)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                    runtimeObj === t
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  new {t}()
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center pt-2">
            <div className="md:col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[11px] text-slate-500 mb-1">Virtual Call</div>
              <div className="font-bold">ptr-&gt;speak()</div>
            </div>
            <div className="md:col-span-3 flex flex-col items-center text-center text-amber-600 dark:text-amber-400">
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px] font-semibold mt-1">Resolved at Runtime</span>
            </div>
            <div className="md:col-span-4 rounded-xl border border-amber-300 bg-amber-50/60 p-3.5 font-mono text-xs dark:border-amber-700 dark:bg-amber-950/30">
              <div className="text-[11px] text-amber-800 dark:text-amber-300 mb-1">
                Virtual Target
              </div>
              <div className="font-bold">{runtimeObj}::speak()</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 8. MESSAGE PASSING */
const EMPLOYEES = [
  { name: 'Ananya', salary: '$95,000' },
  { name: 'Rohan', salary: '$82,000' },
  { name: 'Maya', salary: '$104,000' },
] as const;

const MessagePassingVisual: React.FC = () => {
  const [empIdx, setEmpIdx] = useState(0);
  const [sent, setSent] = useState(false);

  const selected = EMPLOYEES[empIdx];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Caller */}
        <div className="md:col-span-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Sender (main)</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {EMPLOYEES.map((e, idx) => (
              <button
                key={e.name}
                type="button"
                onClick={() => {
                  setEmpIdx(idx);
                  setSent(false);
                }}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                  empIdx === idx
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                {e.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSent(true)}
            className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Message</span>
          </button>
        </div>

        {/* Message Breakdown */}
        <div className="md:col-span-4 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 p-3.5 text-xs space-y-1.5 dark:border-indigo-700 dark:bg-indigo-950/20">
          <div className="font-mono font-bold text-center text-indigo-700 dark:text-indigo-300">
            emp.find_salary(&quot;{selected.name}&quot;)
          </div>
          <div className="flex justify-between text-[11px] pt-1 border-t border-indigo-200/70 dark:border-indigo-800/50">
            <span className="text-slate-500">Object:</span>
            <span className="font-mono font-semibold">emp</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-500">Message:</span>
            <span className="font-mono font-semibold">find_salary()</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-500">Information:</span>
            <span className="font-mono font-semibold">&quot;{selected.name}&quot;</span>
          </div>
        </div>

        {/* Receiver */}
        <div className="md:col-span-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Receiver Object</div>
          <div className="mt-1 font-mono text-sm font-bold">Employee emp</div>
          <div
            className={`mt-3 rounded-lg px-3 py-2 text-xs ${
              sent
                ? 'bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'bg-slate-50 text-slate-500 dark:bg-slate-950 dark:text-slate-400'
            }`}
          >
            {sent
              ? `Returned salary for ${selected.name}: ${selected.salary}`
              : 'Waiting to receive message...'}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ConceptVisualizer: React.FC<ConceptVisualizerProps> = ({ conceptId }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      {conceptId === 'class' && <ClassVisual />}
      {conceptId === 'object' && <ObjectVisual />}
      {conceptId === 'encapsulation' && <EncapsulationVisual />}
      {conceptId === 'abstraction' && <AbstractionVisual />}
      {conceptId === 'inheritance' && <InheritanceVisual />}
      {conceptId === 'polymorphism' && <PolymorphismVisual />}
      {conceptId === 'data-binding' && <DataBindingVisual />}
      {conceptId === 'message-passing' && <MessagePassingVisual />}
    </div>
  );
};
