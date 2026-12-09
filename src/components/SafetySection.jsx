import React, { useState } from 'react'
import {
  AlertOctagon,
  CheckCircle2,
  CheckSquare,
  ShieldAlert,
  ShieldCheck,
  Square,
  XCircle,
} from 'lucide-react'
import { GHS_HAZARDS, SAFETY_CHECKLIST, SAFETY_RULES } from '../data/educationalData'

export function SafetySection({ safetyCertified, onSetSafetyCertified }) {
  const [selectedHazard, setSelectedHazard] = useState(GHS_HAZARDS[0])
  const [checkedItems, setCheckedItems] = useState(
    safetyCertified ? SAFETY_CHECKLIST.map((_, i) => i) : []
  )

  const handleToggleItem = (index) => {
    setCheckedItems((prev) => {
      const next = prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      onSetSafetyCertified(next.length === SAFETY_CHECKLIST.length)
      return next
    })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
            <ShieldAlert className="h-3.5 w-3.5" /> Laboratory Safety & Precautions
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Chemistry Lab Safety Guide
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Even in a virtual laboratory, learning proper safety discipline prepares you for real school and university chemistry labs.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold ${
            safetyCertified
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-amber-200 bg-amber-50 text-amber-800'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          {safetyCertified ? 'Lab Safety Certified ✓' : 'Complete Checklist Below to Certify'}
        </div>
      </div>

      {/* Essential Do & Don't Safety Rules */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SAFETY_RULES.map((rule) => (
          <div
            key={rule.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md"
          >
            <div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-indigo-700 uppercase">
                {rule.category}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-slate-900">{rule.title}</h3>

              <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                <div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-2.5 text-emerald-950">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p>
                    <strong>DO:</strong> {rule.doText}
                  </p>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-rose-50/70 p-2.5 text-rose-950">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <p>
                    <strong>DON’T:</strong> {rule.dontText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive GHS Hazard Symbols + Safety Pledge */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* GHS Hazard Explorer */}
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <AlertOctagon className="h-5 w-5 shrink-0 text-red-600" />
            <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
              Interactive Chemical Hazard Symbols (GHS)
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Click any warning diamond on a reagent bottle to inspect its meaning, common school examples, and required precaution.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
            {GHS_HAZARDS.map((hazard) => {
              const active = selectedHazard.id === hazard.id
              return (
                <button
                  key={hazard.id}
                  type="button"
                  onClick={() => setSelectedHazard(hazard)}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border p-3.5 text-center transition ${
                    active
                      ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-200'
                      : 'border-slate-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  {/* Red GHS Diamond */}
                  <div className="flex h-10 w-10 rotate-45 items-center justify-center rounded-md border-[3px] border-red-600 bg-white shadow-2xs sm:h-11 sm:w-11">
                    <span className="-rotate-45 text-base sm:text-lg">{hazard.symbol}</span>
                  </div>
                  <span className="mt-1 text-[11px] font-bold leading-tight text-slate-800 sm:text-xs">{hazard.name}</span>
                </button>
              )
            })}
          </div>

          <div className={`mt-5 rounded-2xl border p-4 animate-fade-in ${selectedHazard.color}`}>
            <h4 className="text-sm font-extrabold">{selectedHazard.name} Hazard</h4>
            <p className="mt-1 text-xs leading-relaxed">
              <strong>Meaning:</strong> {selectedHazard.meaning}
            </p>
            <p className="mt-1.5 text-xs">
              <strong>School Lab Examples:</strong> {selectedHazard.examples}
            </p>
            <p className="mt-1.5 text-xs">
              <strong>Required Precaution:</strong> {selectedHazard.precaution}
            </p>
          </div>
        </div>

        {/* Interactive Student Safety Readiness Pledge */}
        <div className="flex flex-col justify-between rounded-3xl border border-indigo-200 bg-gradient-to-b from-blue-50/60 to-purple-50/60 p-4 shadow-xs sm:p-6 lg:col-span-5">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <ShieldCheck className="h-5 w-5 text-indigo-600" /> Student Safety Pledge
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Confirm all 5 laboratory safety rules below to earn your <strong>Lab Safety Certified</strong> badge on the Progress Dashboard.
            </p>

            <div className="mt-4 space-y-2.5">
              {SAFETY_CHECKLIST.map((item, idx) => {
                const checked = checkedItems.includes(idx)
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleToggleItem(idx)}
                    className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                      checked
                        ? 'border-emerald-300 bg-white text-emerald-950 shadow-2xs'
                        : 'border-slate-200 bg-white/80 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span>{item}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className={`mt-5 rounded-2xl p-3.5 text-center text-xs font-bold ${
              safetyCertified
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/80 text-slate-600'
            }`}
          >
            {safetyCertified
              ? '🎉 Congratulations! You are Lab Safety Certified.'
              : `${checkedItems.length} of ${SAFETY_CHECKLIST.length} safety pledges confirmed`}
          </div>
        </div>
      </div>
    </section>
  )
}
