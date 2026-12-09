import React, { useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Search,
  Sparkles,
} from 'lucide-react'
import { LAB_EQUIPMENT } from '../data/chemistryData'
import { LAB_PROCEDURES, LEARNING_CONCEPTS } from '../data/educationalData'
import { EquipmentIcon } from './LabEquipmentSVG'

export function LearnSection({ studiedModules, onToggleStudied, onNavigate }) {
  const [activeTab, setActiveTab] = useState('concepts') // 'concepts' | 'equipment' | 'procedures'
  const [query, setQuery] = useState('')

  const filteredConcepts = LEARNING_CONCEPTS.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.summary.toLowerCase().includes(query.toLowerCase())
  )

  const equipmentWithBurner = [
    ...LAB_EQUIPMENT,
    {
      id: 'bunsen-burner',
      name: 'Bunsen Burner',
      shortName: 'Bunsen Burner',
      capacity: null,
      description:
        'Gas burner with an adjustable air-hole collar that mixes air with fuel to produce a yellow safety flame or a hot roaring blue flame.',
      bestFor: 'Heating solutions in beakers, conical flasks, evaporating dishes, and test tubes.',
      supportsHeat: true,
    },
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <BookOpen className="h-3.5 w-3.5" /> Study Hub & Lab Manual
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Chemistry Learning Materials
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Clear, student-friendly explanations of core chemistry principles, laboratory glassware, and step-by-step experimental procedures.
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2 text-right">
          <p className="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
            Topics Reviewed
          </p>
          <p className="text-lg font-extrabold text-indigo-950">
            {studiedModules.length} / {LEARNING_CONCEPTS.length}
          </p>
        </div>
      </div>

      {/* Tabs + Search Bar */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="grid w-full grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 sm:inline-flex sm:w-auto">
          {[
            { id: 'concepts', label: 'Chemistry Concepts', shortLabel: 'Concepts', icon: Sparkles },
            { id: 'equipment', label: 'Lab Equipment', shortLabel: 'Equipment', icon: FlaskConical },
            { id: 'procedures', label: 'Lab Procedures', shortLabel: 'Procedures', icon: ClipboardList },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold transition sm:px-3.5 sm:text-xs ${
                  active
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {activeTab === 'concepts' && (
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chemistry topics..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        )}
      </div>

      {/* TAB 1: CONCEPTS */}
      {activeTab === 'concepts' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredConcepts.map((concept) => {
            const studied = studiedModules.includes(concept.id)
            return (
              <article
                key={concept.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
                  studied ? 'border-emerald-200' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      {concept.readTime}
                    </span>
                    {studied && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" /> Studied
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-lg font-extrabold text-slate-900">{concept.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{concept.summary}</p>

                  <div className="mt-3 rounded-xl border border-indigo-100 bg-gradient-to-r from-blue-50/80 to-purple-50/80 px-3 py-2 font-mono text-[11px] font-semibold break-words text-indigo-950 sm:text-xs">
                    {concept.formulaHighlight}
                  </div>

                  <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-700">
                    {concept.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleStudied(concept.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      studied
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {studied ? 'Marked as Studied' : 'Mark as Studied'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('experiments')}
                    className="cursor-pointer text-xs font-bold text-blue-600 hover:text-blue-800"
                  >
                    Try Experiment →
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* TAB 2: EQUIPMENT GUIDE */}
      {activeTab === 'equipment' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipmentWithBurner.map((eq) => (
            <div
              key={eq.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50">
                  <EquipmentIcon id={eq.id} className="h-12 w-12" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{eq.name}</h3>
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      eq.supportsHeat
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {eq.supportsHeat ? 'Heat-Safe Borosilicate' : 'Do Not Heat Directly'}
                  </span>
                </div>
              </div>
              <p className="mt-3.5 text-xs leading-relaxed text-slate-600">{eq.description}</p>
              <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                <strong className="text-indigo-700">Best used for:</strong> {eq.bestFor}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: LAB PROCEDURES */}
      {activeTab === 'procedures' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LAB_PROCEDURES.map((proc, index) => (
            <div
              key={proc.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 font-mono text-xs font-bold text-white">
                  0{index + 1}
                </span>
                <h3 className="text-base font-extrabold text-slate-900">{proc.title}</h3>
              </div>
              <ol className="mt-4 space-y-2.5">
                {proc.steps.map((stepText, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-mono text-[10px] font-bold text-indigo-700">
                      {idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
