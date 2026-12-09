import React, { useState } from 'react'
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Droplets,
  Flame,
  FlaskConical,
  RotateCcw,
  Sparkles,
  Thermometer,
} from 'lucide-react'
import {
  GUIDED_EXPERIMENTS,
  INDICATORS_LIST,
  INDICATOR_SAMPLES,
  STARCH_SAMPLES,
} from '../data/chemistryData'
import { BunsenBurnerSVG, LabVesselSVG } from './LabEquipmentSVG'

/* ============================================================================
   EXPERIMENT 1: ACID-BASE REACTIONS (NEUTRALIZATION & CARBONATE FIZZ)
============================================================================ */
function AcidBaseExperiment({ onComplete, isCompleted }) {
  const [mode, setMode] = useState('neutralization') // 'neutralization' | 'carbonate'
  const [step, setStep] = useState(0) // 0: empty, 1: NaOH added, 2: phenolphthalein added, 3..6: HCl drops
  const [hclDrops, setHclDrops] = useState(0)

  // Carbonate mode state
  const [carbMixed, setCarbMixed] = useState(false)

  const handleReset = () => {
    setStep(0)
    setHclDrops(0)
    setCarbMixed(false)
  }

  const handleAddNaOH = () => {
    setStep(1)
  }

  const handleAddIndicator = () => {
    setStep(2)
  }

  const handleAddHCl = () => {
    const nextDrops = Math.min(4, hclDrops + 1)
    setHclDrops(nextDrops)
    setStep(2 + nextDrops)
    if (nextDrops >= 3) {
      onComplete('acid-base-reactions')
    }
  }

  // Compute neutralization state
  const phMap = [7.0, 13.0, 13.0, 12.1, 10.6, 7.0, 2.2]
  const tempMap = [22, 22, 22, 26, 30, 34, 33]
  const currentPh = mode === 'carbonate' ? (carbMixed ? 6.5 : 11.2) : phMap[step]
  const currentTemp = mode === 'carbonate' ? (carbMixed ? 27 : 22) : tempMap[step]

  let liquidColor = 'rgba(226, 232, 240, 0.25)'
  if (mode === 'carbonate') {
    liquidColor = carbMixed ? 'rgba(186, 230, 253, 0.65)' : 'rgba(226, 232, 240, 0.65)'
  } else if (step === 1) {
    liquidColor = 'rgba(224, 231, 255, 0.55)'
  } else if (step >= 2 && step <= 4) {
    liquidColor = step === 4 ? 'rgba(244, 114, 182, 0.55)' : 'rgba(236, 72, 153, 0.85)'
  } else if (step >= 5) {
    liquidColor = 'rgba(224, 242, 254, 0.45)'
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive Apparatus */}
      <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-blue-50/40 p-5 lg:col-span-6">
        {/* Sub-mode Toggle */}
        <div className="mb-4 flex w-full gap-2 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('neutralization')
              handleReset()
            }}
            className={`flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-bold transition ${
              mode === 'neutralization' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            HCl + NaOH Titration
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('carbonate')
              handleReset()
            }}
            className={`flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-bold transition ${
              mode === 'carbonate' ? 'bg-white text-purple-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            HCl + Na₂CO₃ (CO₂ Fizz)
          </button>
        </div>

        {/* Live Readouts */}
        <div className="mb-3 grid w-full grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center">
            <span className="text-[11px] font-semibold text-slate-500">Live pH</span>
            <p className="font-mono text-xl font-extrabold text-indigo-700">{currentPh.toFixed(1)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
              <Thermometer className="h-3.5 w-3.5 text-rose-500" /> Temperature
            </span>
            <p className="font-mono text-xl font-extrabold text-rose-600">{currentTemp}°C</p>
          </div>
        </div>

        <LabVesselSVG
          equipmentId="conical-flask"
          liquidColor={liquidColor}
          fillPercent={mode === 'carbonate' ? (carbMixed ? 62 : 35) : step === 0 ? 0 : Math.min(78, 28 + step * 8)}
          bubbles={mode === 'carbonate' && carbMixed}
          bubbleColor="#ffffff"
          flameMode="off"
        />

        <p className="mt-3 text-center text-xs font-semibold text-slate-600">
          {mode === 'carbonate'
            ? carbMixed
              ? 'Vigorous CO₂ effervescence! 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂ ↑'
              : 'Sodium Carbonate (Na₂CO₃) is ready in the conical flask.'
            : step === 0
              ? 'Conical flask is empty. Follow Step 1 on the right.'
              : step === 1
                ? '25 mL NaOH (alkali, pH 13.0) added — still colorless.'
                : step === 2
                  ? 'Phenolphthalein turns the alkaline NaOH bright magenta-pink!'
                  : step < 5
                    ? `Neutralizing... (${hclDrops * 8} mL HCl added). Notice the temperature rising!`
                    : step === 5
                      ? 'Endpoint reached! pH = 7.0 (Neutral). Solution turns colorless and reaches 34°C!'
                      : 'Excess HCl added — solution is now acidic (pH 2.2) and remains colorless.'}
        </p>
      </div>

      {/* Step-by-Step Controls */}
      <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
        {mode === 'neutralization' ? (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Guided Procedure</h4>

            <div className={`rounded-xl border p-3.5 transition ${step >= 1 ? 'border-emerald-200 bg-emerald-50/60' : 'border-blue-200 bg-blue-50/40'}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Step 1: Pour Sodium Hydroxide (NaOH)</p>
                  <p className="mt-0.5 text-xs text-slate-600">Measure 25 mL of strong alkali into the conical flask.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddNaOH}
                  disabled={step >= 1}
                  className="min-h-[40px] w-full shrink-0 cursor-pointer rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-blue-700 disabled:bg-emerald-600 sm:w-auto"
                >
                  {step >= 1 ? 'Added ✓' : 'Add NaOH'}
                </button>
              </div>
            </div>

            <div className={`rounded-xl border p-3.5 transition ${step >= 2 ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200 bg-white'}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Step 2: Add Phenolphthalein Indicator</p>
                  <p className="mt-0.5 text-xs text-slate-600">Add 3 drops to reveal the alkaline pH with a pink color.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddIndicator}
                  disabled={step < 1 || step >= 2}
                  className="min-h-[40px] w-full shrink-0 cursor-pointer rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {step >= 2 ? 'Pink ✓' : 'Add Drops'}
                </button>
              </div>
            </div>

            <div className={`rounded-xl border p-3.5 transition ${step >= 5 ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200 bg-white'}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Step 3: Titrate with Hydrochloric Acid (HCl)</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Click 3 times to add acid until the pink color vanishes at pH 7.0 ({hclDrops}/3 to neutralize).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddHCl}
                  disabled={step < 2 || hclDrops >= 4}
                  className="min-h-[40px] w-full shrink-0 cursor-pointer rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  + Add HCl ({hclDrops})
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Bonus Reaction: Acid + Carbonate</h4>
            <p className="text-xs leading-relaxed text-slate-600">
              Add hydrochloric acid to sodium carbonate solution to observe rapid carbon dioxide (CO₂) gas evolution.
            </p>
            <button
              type="button"
              onClick={() => {
                setCarbMixed(true)
                onComplete('acid-base-reactions')
              }}
              disabled={carbMixed}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
            >
              {carbMixed ? 'CO₂ Effervescence Active ✓' : 'Pour Dilute HCl into Na₂CO₃'}
            </button>
          </div>
        )}

        {/* Result & Reset */}
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-xs leading-relaxed text-slate-700">
          <p className="font-bold text-indigo-900">Key Concept: Exothermic Neutralization</p>
          <p className="mt-1">
            When H⁺ ions from HCl meet OH⁻ ions from NaOH, they bond to form neutral H₂O molecules and release heat (22°C → 34°C), leaving table salt (NaCl) dissolved in water.
          </p>
          <div className="mt-3 flex items-center justify-between">
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Experiment Completed!
              </span>
            ) : (
              <span className="text-slate-500">Reach pH 7.0 endpoint to complete</span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   EXPERIMENT 2: ACID-BASE INDICATORS
============================================================================ */
function IndicatorsExperiment({ onComplete, isCompleted }) {
  const [selectedSample, setSelectedSample] = useState(INDICATOR_SAMPLES[0])
  const [selectedIndicator, setSelectedIndicator] = useState(INDICATORS_LIST[4])
  const [testedRecords, setTestedRecords] = useState([])
  const [activeResult, setActiveResult] = useState(null)

  const handleRunTest = () => {
    const res = selectedIndicator.getResult(selectedSample.ph)
    setActiveResult({
      sample: selectedSample,
      indicator: selectedIndicator,
      ...res,
    })
    const key = `${selectedSample.id}-${selectedIndicator.id}`
    setTestedRecords((prev) => {
      if (prev.some((item) => item.key === key)) return prev
      const next = [{ key, sampleName: selectedSample.name, ph: selectedSample.ph, indicatorName: selectedIndicator.name, ...res }, ...prev]
      if (next.length >= 3) {
        onComplete('acid-base-indicators')
      }
      return next
    })
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive Test Tube Visualizer */}
      <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-purple-50/40 p-5 lg:col-span-5">
        <div className="w-full text-center">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-700 shadow-2xs">
            Sample: {selectedSample.name} ({selectedSample.formula})
          </span>
        </div>

        <div className="my-2">
          <LabVesselSVG
            equipmentId="test-tube"
            liquidColor={activeResult ? activeResult.color : 'rgba(219, 234, 254, 0.55)'}
            fillPercent={58}
            flameMode="off"
          />
        </div>

        {/* pH Scale Reference Bar */}
        <div className="w-full">
          <div className="flex h-3 w-full overflow-hidden rounded-full">
            {['#dc2626', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4', '#3b82f6', '#4f46e5', '#6366f1', '#7c3aed', '#6d28d9'].map(
              (c, i) => (
                <div key={c + i} className="flex-1" style={{ backgroundColor: c }} />
              )
            )}
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] font-bold text-slate-500">
            <span>pH 1 (Acid)</span>
            <span>pH 7 (Neutral)</span>
            <span>pH 14 (Alkali)</span>
          </div>
        </div>

        {activeResult && (
          <div className="mt-4 w-full rounded-xl border border-indigo-200 bg-white p-3 text-center animate-fade-in">
            <p className="text-sm font-extrabold text-slate-900">{activeResult.label}</p>
            <p className="mt-0.5 text-xs text-slate-600">{activeResult.note}</p>
          </div>
        )}
      </div>

      {/* Controls & Results Table */}
      <div className="space-y-4 lg:col-span-7">
        <div>
          <p className="text-xs font-bold text-slate-800">Step 1: Choose Test Solution</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {INDICATOR_SAMPLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSample(s)
                  setActiveResult(null)
                }}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  selectedSample.id === s.id
                    ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-800">Step 2: Choose Acid–Base Indicator</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {INDICATORS_LIST.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => {
                  setSelectedIndicator(ind)
                  setActiveResult(null)
                }}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  selectedIndicator.id === ind.id
                    ? 'border-purple-600 bg-purple-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleRunTest}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
        >
          <Droplets className="h-4 w-4" /> Add {selectedIndicator.name} to {selectedSample.name}
        </button>

        {/* Recorded Table */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-900">
              Recorded Indicator Results ({testedRecords.length}/3 needed to complete)
            </h4>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Completed
              </span>
            )}
          </div>
          {testedRecords.length === 0 ? (
            <p className="py-3 text-center text-xs text-slate-400">
              Test at least 3 different combinations to fill your observation table.
            </p>
          ) : (
            <div className="max-h-40 space-y-1.5 overflow-y-auto">
              {testedRecords.map((rec) => (
                <div
                  key={rec.key}
                  className="flex flex-col gap-1 rounded-lg bg-slate-50 px-3 py-2 text-xs sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-semibold text-slate-800">
                    {rec.sampleName} + <span className="text-indigo-700">{rec.indicatorName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-slate-300"
                      style={{ backgroundColor: rec.color }}
                    />
                    {rec.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   EXPERIMENT 3: SEPARATION OF MIXTURES (FILTRATION, EVAPORATION, DISTILLATION)
============================================================================ */
function SeparationExperiment({ onComplete, isCompleted }) {
  const [stage, setStage] = useState('filtration') // 'filtration' | 'evaporation' | 'distillation'
  const [running, setRunning] = useState(false)
  const [completedStages, setCompletedStages] = useState({})

  const handleRunStage = () => {
    setRunning(true)
    setTimeout(() => {
      setCompletedStages((prev) => {
        const next = { ...prev, [stage]: true }
        if (Object.keys(next).length >= 2) {
          onComplete('separation-of-mixtures')
        }
        return next
      })
    }, 800)
  }

  const switchStage = (nextStage) => {
    setStage(nextStage)
    setRunning(false)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive SVG Apparatus per Separation Method */}
      <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-sky-50/40 p-5 lg:col-span-6">
        <div className="mb-3 flex w-full gap-1.5 rounded-xl bg-slate-200/70 p-1">
          {[
            { id: 'filtration', label: '1. Filtration' },
            { id: 'evaporation', label: '2. Evaporation' },
            { id: 'distillation', label: '3. Distillation' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchStage(tab.id)}
              className={`flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-bold transition ${
                stage === tab.id ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              {tab.label} {completedStages[tab.id] ? '✓' : ''}
            </button>
          ))}
        </div>

        {/* STAGE 1: FILTRATION SVG */}
        {stage === 'filtration' && (
          <svg viewBox="0 0 260 250" className="h-auto w-full max-w-[240px] sm:max-w-[260px]" aria-label="Gravity Filtration Apparatus">
            {/* Funnel + Filter Paper */}
            <polygon points="82,42 178,42 138,108 122,108" fill="#f8fafc" stroke="#64748b" strokeWidth="2.4" />
            <polygon points="90,46 170,46 136,102 124,102" fill="#fffbeb" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Funnel Stem */}
            <rect x="125" y="106" width="10" height="36" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />

            {/* Muddy mixture & Sand residue trapped in filter paper */}
            {running && (
              <>
                <polygon points="103,68 157,68 136,101 124,101" fill="#b45309" fillOpacity="0.85" />
                <text x="178" y="75" fontSize="10" fill="#92400e" fontWeight="700">
                  Sand Residue
                </text>
                {/* Clear Filtrate Dripping */}
                <circle cx="130" cy="148" r="3.5" fill="#38bdf8" className="animate-drop" />
                <circle cx="130" cy="162" r="3" fill="#38bdf8" className="animate-drop" style={{ animationDelay: '0.35s' }} />
              </>
            )}

            {/* Receiving Conical Flask */}
            <path
              d="M112 138 L112 162 L78 222 Q74 236 90 238 L170 238 Q186 236 182 222 L148 162 L148 138"
              fill="#f8fafc"
              fillOpacity="0.7"
              stroke="#64748b"
              strokeWidth="2.5"
            />
            {running && (
              <>
                <path
                  d="M90 202 L170 202 L180 222 Q184 235 170 236 L90 236 Q76 235 80 222 Z"
                  fill="#38bdf8"
                  fillOpacity="0.55"
                />
                <text x="96" y="225" fontSize="9.5" fill="#0369a1" fontWeight="700">
                  Clear Salt Filtrate
                </text>
              </>
            )}
          </svg>
        )}

        {/* STAGE 2: EVAPORATION SVG */}
        {stage === 'evaporation' && (
          <div className="flex w-full flex-col items-center">
            <svg viewBox="0 0 220 135" className="h-auto w-full max-w-[220px]" aria-label="Evaporating Dish">
              {running && (
                <g stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" fill="none">
                  <path d="M88 55 Q80 38 92 22" className="animate-steam-1" />
                  <path d="M110 50 Q118 32 108 16" className="animate-steam-2" />
                  <path d="M132 55 Q140 38 128 22" className="animate-steam-3" />
                </g>
              )}
              {/* Porcelain Evaporating Dish */}
              <path d="M45 72 Q52 118 110 118 Q168 118 175 72 Z" fill="#ffffff" stroke="#64748b" strokeWidth="2.6" />
              {/* Salt solution or crystallized salt */}
              {!running ? (
                <path d="M56 84 Q65 112 110 112 Q155 112 164 84 Z" fill="#7dd3fc" fillOpacity="0.6" />
              ) : (
                <g>
                  <path d="M68 100 Q110 115 152 100 L144 108 Q110 116 76 108 Z" fill="#e2e8f0" />
                  {[84, 96, 108, 118, 130].map((cx) => (
                    <rect key={cx} x={cx} y="98" width="5" height="5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" transform={`rotate(20 ${cx} 98)`} />
                  ))}
                  <text x="64" y="66" fontSize="10" fill="#0369a1" fontWeight="700">
                    H₂O Steam ↑ • White NaCl Crystals!
                  </text>
                </g>
              )}
              <line x1="36" y1="122" x2="184" y2="122" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <BunsenBurnerSVG flameMode={running ? 'blue' : 'off'} className="-mt-2 h-28 w-24" />
          </div>
        )}

        {/* STAGE 3: DISTILLATION SVG */}
        {stage === 'distillation' && (
          <svg viewBox="0 0 300 220" className="h-auto w-full max-w-[300px]" aria-label="Simple Distillation Apparatus">
            {/* Distillation Flask */}
            <circle cx="72" cy="136" r="34" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
            <rect x="64" y="76" width="16" height="30" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" />
            <path d="M40 144 A32 32 0 0 0 104 144 Z" fill="#38bdf8" fillOpacity="0.65" />
            {/* Heat glow under flask */}
            {running && (
              <>
                <path d="M72 174 C62 192 64 205 72 210 C80 205 82 192 72 174 Z" fill="#3b82f6" className="animate-flame" />
                <circle cx="64" cy="146" r="3" fill="#ffffff" className="animate-bubble-1" />
                <circle cx="78" cy="148" r="2.5" fill="#ffffff" className="animate-bubble-2" />
              </>
            )}

            {/* Liebig Condenser Tube */}
            <line x1="80" y1="88" x2="215" y2="145" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
            <line x1="80" y1="88" x2="215" y2="145" stroke={running ? '#bae6fd' : '#e2e8f0'} strokeWidth="3.5" strokeLinecap="round" />
            {/* Outer cooling jacket */}
            <rect
              x="105"
              y="98"
              width="86"
              height="18"
              rx="6"
              fill="#60a5fa"
              fillOpacity="0.28"
              stroke="#2563eb"
              strokeWidth="1.5"
              transform="rotate(23 148 107)"
            />

            {/* Pure Distillate Drop + Receiving Beaker */}
            {running && <circle cx="222" cy="156" r="3.5" fill="#0284c7" className="animate-drop" />}
            <path d="M198 158 L198 206 Q198 212 204 212 L242 212 Q248 212 248 206 L248 158" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" />
            {running && <rect x="200" y="188" width="46" height="22" rx="3" fill="#38bdf8" fillOpacity="0.65" />}
            <text x="182" y="142" fontSize="9" fill="#1d4ed8" fontWeight="700">
              Condenser
            </text>
            <text x="193" y="220" fontSize="9" fill="#0369a1" fontWeight="700">
              Pure H₂O
            </text>
          </svg>
        )}
      </div>

      {/* Instructions & Controls */}
      <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-900">
            {stage === 'filtration' && 'Stage 1: Gravity Filtration (Sand + Salt Water)'}
            {stage === 'evaporation' && 'Stage 2: Evaporation (Recovering Solid Salt)'}
            {stage === 'distillation' && 'Stage 3: Simple Distillation (Collecting Pure Water)'}
          </h4>
          <p className="text-xs leading-relaxed text-slate-600">
            {stage === 'filtration' &&
              'Sand particles are insoluble and too large to pass through microscopic pores in filter paper, so sand stays behind as the residue while dissolved salt water passes through as the clear filtrate.'}
            {stage === 'evaporation' &&
              'Heating the clear salt filtrate boils off the water (boiling point 100°C) as steam, leaving behind pure white crystals of sodium chloride (NaCl) in the porcelain dish.'}
            {stage === 'distillation' &&
              'When you need to keep the liquid solvent instead of letting it escape into the air, water vapor travels into a cool Liebig condenser, turns back into liquid, and drips into the receiving beaker as pure distilled water.'}
          </p>

          <button
            type="button"
            onClick={handleRunStage}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
          >
            {stage === 'filtration' && <Droplets className="h-4 w-4" />}
            {stage !== 'filtration' && <Flame className="h-4 w-4" />}
            {running
              ? 'Process Running! Observe Apparatus Above'
              : stage === 'filtration'
                ? 'Pour Sand–Salt Mixture Through Filter Funnel'
                : stage === 'evaporation'
                  ? 'Light Bunsen Burner to Evaporate Water'
                  : 'Heat Flask & Condense Pure Distilled Water'}
          </button>
        </div>

        <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-4 text-xs text-slate-700">
          <p className="font-bold text-sky-900">Separation Progress</p>
          <p className="mt-1">
            Try at least 2 separation techniques above to complete this experiment ({Object.keys(completedStages).length}/3 explored).
          </p>
          {isCompleted && (
            <p className="mt-2 inline-flex items-center gap-1 font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Experiment Completed!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   EXPERIMENT 4: PREPARATION OF OXYGEN (H2O2 + MnO2 + GLOWING SPLINT TEST)
============================================================================ */
function OxygenPrepExperiment({ onComplete, isCompleted }) {
  const [step, setStep] = useState(0) // 0: empty, 1: MnO2 added, 2: H2O2 added (O2 collecting), 3: Glowing splint tested!

  const handleStep = (next) => {
    setStep(next)
    if (next === 3) {
      onComplete('preparation-of-oxygen')
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive Oxygen Generation & Collection Over Water SVG */}
      <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-violet-50/40 p-4 sm:p-5 lg:col-span-7">
        <svg viewBox="0 0 360 230" className="h-auto w-full max-w-md" aria-label="Oxygen preparation over water apparatus">
          {/* Conical Flask (Left) */}
          <path
            d="M68 62 L68 96 L36 176 Q32 192 48 194 L112 194 Q128 192 124 176 L92 96 L92 62 Z"
            fill="#f8fafc"
            stroke="#64748b"
            strokeWidth="2.4"
          />
          {/* Rubber Stopper */}
          <rect x="65" y="54" width="30" height="14" rx="3" fill="#475569" />

          {/* Thistle Funnel */}
          <line x1="74" y1="22" x2="74" y2="168" stroke="#64748b" strokeWidth="3.5" />
          <polygon points="62,14 86,14 77,28 71,28" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.8" />

          {/* H2O2 Liquid inside Conical Flask */}
          {step >= 2 && (
            <path d="M46 154 L114 154 L123 176 Q127 191 112 192 L48 192 Q33 191 37 176 Z" fill="#38bdf8" fillOpacity="0.45" />
          )}

          {/* MnO2 Black Catalyst Powder */}
          {step >= 1 && (
            <ellipse cx="80" cy="189" rx="34" ry="6" fill="#1e293b" />
          )}

          {/* Reaction Bubbles in Flask */}
          {step >= 2 && (
            <g>
              <circle cx="64" cy="176" r="3" fill="#ffffff" className="animate-bubble-1" />
              <circle cx="84" cy="178" r="3.5" fill="#ffffff" className="animate-bubble-2" />
              <circle cx="96" cy="174" r="2.8" fill="#ffffff" className="animate-bubble-3" />
            </g>
          )}

          {/* Delivery Tube to Water Trough */}
          <path
            d="M86 58 L86 36 L176 36 L176 176 L246 176"
            fill="none"
            stroke="#64748b"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {step >= 2 && (
            <path
              d="M86 58 L86 36 L176 36 L176 176 L246 176"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          )}

          {/* Water Trough (Right) */}
          <rect x="194" y="138" width="136" height="60" rx="4" fill="#bae6fd" fillOpacity="0.55" stroke="#64748b" strokeWidth="2.4" />

          {/* Inverted Gas Jar */}
          <path d="M226 178 L226 62 Q226 52 238 52 L286 52 Q298 52 298 62 L298 178" fill="#ffffff" fillOpacity="0.7" stroke="#64748b" strokeWidth="2.4" />

          {/* Water inside inverted jar (displaced downward by O2 gas!) */}
          <rect
            x="228"
            y={step >= 2 ? 148 : 66}
            width="68"
            height={step >= 2 ? 30 : 112}
            fill="#7dd3fc"
            fillOpacity="0.55"
            className="transition-all duration-1000"
          />

          {/* Collected O2 Label & Bubbles */}
          {step >= 2 && (
            <g>
              <circle cx="250" cy="166" r="3.5" fill="#ffffff" className="animate-bubble-1" />
              <circle cx="264" cy="168" r="4" fill="#ffffff" className="animate-bubble-2" />
              <circle cx="274" cy="164" r="3" fill="#ffffff" className="animate-bubble-3" />
              <text x="236" y="102" fontSize="12" fill="#4f46e5" fontWeight="800">
                O₂ Gas
              </text>
            </g>
          )}

          {/* Glowing Splint Relighting Test! */}
          {step === 3 && (
            <g>
              <line x1="262" y1="18" x2="262" y2="86" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
              <g className="animate-splint-flare">
                <path d="M262 66 C248 80 250 96 262 104 C274 96 276 80 262 66 Z" fill="#f97316" />
                <path d="M262 76 C255 86 256 96 262 102 C268 96 269 86 262 76 Z" fill="#fde047" />
              </g>
              <text x="200" y="34" fontSize="10.5" fill="#ea580c" fontWeight="800">
                Splint Relights Brightly!
              </text>
            </g>
          )}

          <text x="48" y="212" fontSize="10" fill="#475569" fontWeight="700">
            Reaction Flask
          </text>
          <text x="218" y="214" fontSize="10" fill="#0369a1" fontWeight="700">
            Water Trough & Gas Jar
          </text>
        </svg>

        <div className="mt-2 w-full rounded-xl border border-violet-100 bg-white px-3.5 py-2 text-center font-mono text-xs font-semibold text-violet-900">
          2H₂O₂ (aq) —[MnO₂ catalyst]→ 2H₂O (l) + O₂ (g) ↑
        </div>
      </div>

      {/* Step Controls */}
      <div className="flex flex-col justify-between space-y-3 lg:col-span-5">
        <div className="space-y-2.5">
          <h4 className="text-sm font-bold text-slate-900">Step-by-Step Procedure</h4>

          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={step >= 1}
            className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
              step >= 1
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                : 'border-violet-300 bg-white hover:bg-violet-50'
            }`}
          >
            <p className="text-xs font-bold">
              {step >= 1 ? '✓ ' : '1. '}Add Manganese(IV) Oxide (MnO₂) Catalyst
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">Place a spatula of black MnO₂ powder in the conical flask.</p>
          </button>

          <button
            type="button"
            onClick={() => handleStep(2)}
            disabled={step < 1 || step >= 2}
            className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
              step >= 2
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                : 'border-slate-200 bg-white hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-50'
            }`}
          >
            <p className="text-xs font-bold">
              {step >= 2 ? '✓ ' : '2. '}Pour Hydrogen Peroxide (H₂O₂)
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">Oxygen bubbles immediately and displaces water in the gas jar.</p>
          </button>

          <button
            type="button"
            onClick={() => handleStep(3)}
            disabled={step < 2 || step >= 3}
            className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
              step >= 3
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                : 'border-orange-300 bg-orange-50/50 hover:bg-orange-100/70 disabled:cursor-not-allowed disabled:opacity-50'
            }`}
          >
            <p className="text-xs font-bold">
              {step >= 3 ? '✓ ' : '3. '}Insert Glowing Wooden Splint (Confirm O₂)
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">Test the collected gas—pure oxygen bursts a glowing splint into flame!</p>
          </button>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Oxygen Confirmed & Completed!
            </span>
          ) : (
            <span className="text-slate-500">Complete all 3 steps to finish</span>
          )}
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   EXPERIMENT 5: TESTING FOR STARCH (INTERACTIVE SPOTTING TILE)
============================================================================ */
function StarchTestExperiment({ onComplete, isCompleted }) {
  const [testedIds, setTestedIds] = useState([])
  const [lastSample, setLastSample] = useState(null)

  const handleTestSample = (sample) => {
    setLastSample(sample)
    setTestedIds((prev) => {
      if (prev.includes(sample.id)) return prev
      const next = [...prev, sample.id]
      if (next.length >= 4) {
        onComplete('testing-for-starch')
      }
      return next
    })
  }

  const handleTestAll = () => {
    setTestedIds(STARCH_SAMPLES.map((s) => s.id))
    setLastSample(STARCH_SAMPLES[0])
    onComplete('testing-for-starch')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Interactive Ceramic Spotting Tile — Click any food sample to add Iodine Drops
          </h4>
          <p className="text-xs text-slate-600">
            Test at least 4 samples ({testedIds.length}/6 tested) to identify which foods contain starch.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleTestAll}
            className="cursor-pointer rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
          >
            Add Iodine to All
          </button>
          <button
            type="button"
            onClick={() => {
              setTestedIds([])
              setLastSample(null)
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Tile
          </button>
        </div>
      </div>

      {/* White Ceramic 6-Well Spotting Tile */}
      <div className="rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-100 p-3.5 shadow-inner sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {STARCH_SAMPLES.map((sample) => {
            const tested = testedIds.includes(sample.id)
            const wellColor = !tested
              ? sample.baseColor
              : sample.hasStarch
                ? '#172554' // intense blue-black
                : '#b45309' // yellow-brown iodine

            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleTestSample(sample)}
                className="group flex cursor-pointer flex-col items-center rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md sm:p-4"
              >
                {/* Ceramic depression well */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-200 bg-slate-50 shadow-inner sm:h-20 sm:w-20">
                  <div
                    className="h-11 w-11 rounded-full transition-all duration-700 ease-out sm:h-14 sm:w-14"
                    style={{
                      backgroundColor: wellColor,
                      boxShadow: tested ? 'inset 0 2px 8px rgba(0,0,0,0.3)' : 'none',
                    }}
                  />
                  {!tested && (
                    <span className="absolute -bottom-1 rounded-full bg-amber-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs group-hover:bg-indigo-600 sm:text-[10px]">
                      + I₂ Drops
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs font-extrabold text-slate-900">{sample.name}</p>
                <p className="mt-1 text-[11px] font-semibold">
                  {!tested ? (
                    <span className="text-slate-400">Untested</span>
                  ) : sample.hasStarch ? (
                    <span className="text-indigo-800">Blue-Black (Starch +)</span>
                  ) : (
                    <span className="text-amber-700">Yellow-Brown (No Starch)</span>
                  )}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Live Observation Footer */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
        <div className="text-xs text-slate-700">
          {lastSample ? (
            <>
              <p className="font-bold text-indigo-950">{lastSample.name} Result:</p>
              <p className="mt-0.5">{lastSample.resultNote}</p>
            </>
          ) : (
            <p>Click any well on the spotting tile above to drop yellow-brown iodine solution onto the sample.</p>
          )}
        </div>
        {isCompleted && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> Completed!
          </span>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
   MAIN EXPERIMENTS HUB COMPONENT
============================================================================ */
export function ExperimentsSection({ completedExperiments, onCompleteExperiment, initialExperimentId }) {
  const [activeId, setActiveId] = useState(initialExperimentId || GUIDED_EXPERIMENTS[0].id)

  const currentExperiment =
    GUIDED_EXPERIMENTS.find((e) => e.id === activeId) || GUIDED_EXPERIMENTS[0]
  const isCompleted = Boolean(completedExperiments[currentExperiment.id])
  const totalCompleted = Object.keys(completedExperiments).length

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
            <FlaskConical className="h-3.5 w-3.5" /> Hands-On Curriculum Simulations
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Interactive Chemistry Experiments
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Perform five core secondary-school chemistry practicals safely step-by-step. Completing an experiment automatically updates your Progress Dashboard.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800">
          <Award className="h-4 w-4 text-emerald-600" />
          Completed: {totalCompleted} / {GUIDED_EXPERIMENTS.length} Practicals
        </div>
      </div>

      {/* 5 Experiment Selector Cards (Swipeable strip on mobile, 5-col grid on desktop) */}
      <div className="mb-1 flex items-center justify-end lg:hidden">
        <span className="text-[10px] font-semibold text-slate-400">Swipe experiments →</span>
      </div>
      <div className="no-scrollbar mb-5 flex snap-x gap-2.5 overflow-x-auto pb-2 lg:mb-6 lg:grid lg:grid-cols-5 lg:gap-3 lg:overflow-visible lg:pb-0">
        {GUIDED_EXPERIMENTS.map((exp) => {
          const active = exp.id === activeId
          const done = Boolean(completedExperiments[exp.id])
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => setActiveId(exp.id)}
              className={`relative flex min-w-[185px] shrink-0 snap-start cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition lg:min-w-0 ${
                active
                  ? 'border-indigo-500 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-bold ${
                    active ? 'text-blue-100' : 'text-indigo-600'
                  }`}
                >
                  EXP {exp.number}
                </span>
                {done && (
                  <CheckCircle2
                    className={`h-4 w-4 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                )}
              </div>
              <div className="mt-2">
                <p className="text-sm font-extrabold leading-snug">{exp.title}</p>
                <p
                  className={`mt-1 text-[11px] leading-snug ${
                    active ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {exp.subtitle}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Experiment Workspace Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Top Banner */}
        <div className={`bg-gradient-to-r ${currentExperiment.accent} px-4 py-4 text-white sm:px-6 sm:py-5`}>
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-xs font-bold">
                  Experiment {currentExperiment.number}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
                  {currentExperiment.difficulty} • {currentExperiment.duration}
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/25 px-2.5 py-0.5 text-xs font-bold text-emerald-100">
                    <Sparkles className="h-3.5 w-3.5" /> Completed
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-extrabold sm:text-2xl">{currentExperiment.title}</h3>
              <p className="mt-1 max-w-3xl text-xs text-blue-100 sm:text-sm">
                {currentExperiment.objective}
              </p>
            </div>
            <div className="rounded-xl bg-black/20 px-3.5 py-2 font-mono text-[11px] font-semibold break-words text-white backdrop-blur-xs sm:px-4 sm:py-2.5 sm:text-xs">
              {currentExperiment.equation}
            </div>
          </div>
        </div>

        {/* Safety Callout */}
        <div className="flex items-start gap-2.5 border-b border-amber-100 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 sm:px-6">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <strong>Safety Precaution:</strong> {currentExperiment.safety}
          </p>
        </div>

        {/* Interactive Simulation Body */}
        <div className="p-4 sm:p-6">
          {currentExperiment.id === 'acid-base-reactions' && (
            <AcidBaseExperiment onComplete={onCompleteExperiment} isCompleted={isCompleted} />
          )}
          {currentExperiment.id === 'acid-base-indicators' && (
            <IndicatorsExperiment onComplete={onCompleteExperiment} isCompleted={isCompleted} />
          )}
          {currentExperiment.id === 'separation-of-mixtures' && (
            <SeparationExperiment onComplete={onCompleteExperiment} isCompleted={isCompleted} />
          )}
          {currentExperiment.id === 'preparation-of-oxygen' && (
            <OxygenPrepExperiment onComplete={onCompleteExperiment} isCompleted={isCompleted} />
          )}
          {currentExperiment.id === 'testing-for-starch' && (
            <StarchTestExperiment onComplete={onCompleteExperiment} isCompleted={isCompleted} />
          )}
        </div>
      </div>
    </section>
  )
}
