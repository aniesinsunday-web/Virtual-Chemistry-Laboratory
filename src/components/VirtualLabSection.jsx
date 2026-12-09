import React, { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  Beaker,
  CheckCircle2,
  Droplets,
  Flame,
  Info,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Thermometer,
  Trash2,
} from 'lucide-react'
import {
  CHEMICALS,
  LAB_EQUIPMENT,
  SANDBOX_PRESETS,
  evaluateMixture,
} from '../data/chemistryData'
import { EquipmentIcon, LabVesselSVG } from './LabEquipmentSVG'

const CATEGORIES = ['All', 'Acids', 'Bases', 'Indicators', 'Salts & Oxidizers', 'Neutral & Samples']

function getPhColor(ph) {
  if (ph <= 2.5) return 'bg-red-500'
  if (ph <= 4.5) return 'bg-orange-500'
  if (ph <= 6.2) return 'bg-amber-400'
  if (ph <= 7.8) return 'bg-emerald-500'
  if (ph <= 10.5) return 'bg-sky-500'
  if (ph <= 12) return 'bg-indigo-600'
  return 'bg-purple-700'
}

export function VirtualLabSection({ onDiscoverReaction, discoveredCount }) {
  const [selectedEquipment, setSelectedEquipment] = useState('beaker')
  const [vesselChemicals, setVesselChemicals] = useState([]) // array of chemical ids
  const [flameMode, setFlameMode] = useState('off') // 'off' | 'safety' | 'blue'
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [mobilePanel, setMobilePanel] = useState('chemicals') // 'chemicals' | 'equipment' | 'analysis'
  const [isSwirling, setIsSwirling] = useState(false)
  const [pouringColor, setPouringColor] = useState(null)
  const [safetyNotice, setSafetyNotice] = useState('')
  const [logs, setLogs] = useState([
    {
      id: 'init',
      time: 'Ready',
      text: 'Welcome to the Virtual Lab Bench! Select your glassware and add virtual chemicals to simulate reactions.',
    },
  ])

  const activeEquipment = useMemo(
    () => LAB_EQUIPMENT.find((eq) => eq.id === selectedEquipment) || LAB_EQUIPMENT[0],
    [selectedEquipment]
  )

  const isHeated = flameMode === 'blue' || flameMode === 'safety'

  const evaluation = useMemo(
    () => evaluateMixture(vesselChemicals, isHeated),
    [vesselChemicals, isHeated]
  )

  useEffect(() => {
    if (evaluation.isCompatibleReaction && evaluation.reactionId) {
      onDiscoverReaction(evaluation.reactionId)
    }
  }, [evaluation.isCompatibleReaction, evaluation.reactionId, onDiscoverReaction])

  const addLog = (text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    setLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, time, text }, ...prev].slice(0, 12))
  }

  const handleSelectEquipment = (eqId) => {
    setSelectedEquipment(eqId)
    const eq = LAB_EQUIPMENT.find((item) => item.id === eqId)
    if (eq && !eq.supportsHeat && flameMode !== 'off') {
      setFlameMode('off')
      setSafetyNotice(
        'Safety Auto-Shutoff: Measuring cylinders are calibrated glass and must NEVER be heated over a Bunsen burner.'
      )
      addLog('Bunsen burner turned off automatically because a Measuring Cylinder cannot be heated.')
    } else {
      setSafetyNotice('')
      addLog(`Switched glassware to ${eq.name}.`)
    }
  }

  const handleToggleFlame = (mode) => {
    if (mode !== 'off' && !activeEquipment.supportsHeat) {
      setSafetyNotice(
        'Safety Alert: Never heat a Measuring Cylinder! Switch to a Beaker, Conical Flask, or Test Tube before turning on the Bunsen burner.'
      )
      return
    }
    setSafetyNotice('')
    setFlameMode(mode)
    if (mode === 'off') {
      addLog('Bunsen burner turned OFF.')
    } else if (mode === 'safety') {
      addLog('Bunsen burner lit on Yellow Safety Flame (air hole closed).')
    } else {
      addLog('Bunsen burner adjusted to Roaring Blue Flame (air hole open — strong heating).')
    }
  }

  const handleAddChemical = (chem) => {
    if (vesselChemicals.length >= 6) {
      setSafetyNotice('Vessel is near capacity! Empty the vessel before adding more chemicals.')
      return
    }
    setSafetyNotice('')
    setPouringColor(chem.solidColor)
    setTimeout(() => setPouringColor(null), 650)

    const next = [...vesselChemicals, chem.id]
    setVesselChemicals(next)
    addLog(`Added ${chem.state === 'powder' ? '1 spatula' : '15 mL'} of ${chem.name} (${chem.formula}).`)
  }

  const handleSwirl = () => {
    if (vesselChemicals.length === 0) return
    setIsSwirling(true)
    addLog(`Gently swirled the ${activeEquipment.shortName.toLowerCase()} to mix reagents thoroughly.`)
    setTimeout(() => setIsSwirling(false), 1100)
  }

  const handleClear = () => {
    setVesselChemicals([])
    setFlameMode('off')
    setSafetyNotice('')
    addLog(`Emptied and rinsed the ${activeEquipment.shortName.toLowerCase()} with distilled water.`)
  }

  const handleLoadPreset = (preset) => {
    setSelectedEquipment(preset.equipment)
    setVesselChemicals(preset.chemicals)
    setFlameMode(preset.heated ? 'blue' : 'off')
    setSafetyNotice('')
    addLog(`Loaded demo reaction: ${preset.title} (${preset.subtitle}).`)
  }

  const filteredChemicals =
    categoryFilter === 'All'
      ? CHEMICALS
      : CHEMICALS.filter((c) => c.category === categoryFilter)

  const fillPercent = Math.min(84, vesselChemicals.length * 16)
  const volumeMl = vesselChemicals.length * (activeEquipment.id === 'test-tube' ? 4 : 25)

  // Count distinct added chemicals for display badges
  const chemicalSummary = useMemo(() => {
    const counts = {}
    vesselChemicals.forEach((id) => {
      counts[id] = (counts[id] || 0) + 1
    })
    return Object.entries(counts).map(([id, count]) => ({
      chem: CHEMICALS.find((c) => c.id === id),
      count,
    }))
  }, [vesselChemicals])

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Beaker className="h-3.5 w-3.5" /> Interactive Digital Workbench
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Virtual Chemistry Laboratory
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Choose laboratory glassware, select virtual chemicals from the reagent shelf, apply Bunsen burner heat, and observe scientifically accurate reactions in real time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-purple-200 bg-purple-50/70 px-4 py-2 text-right">
            <p className="text-[11px] font-semibold tracking-wider text-purple-600 uppercase">
              Reactions Discovered
            </p>
            <p className="text-lg font-extrabold text-purple-900">{discoveredCount} / 8</p>
          </div>
        </div>
      </div>

      {/* Quick-Load Demo Presets */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-50/70 via-white to-purple-50/70 p-3.5 sm:mb-6 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-700 uppercase">
            <Sparkles className="h-4 w-4 shrink-0" /> Quick-Start Demo Reactions
          </span>
          <span className="text-[10px] font-semibold text-slate-400 lg:hidden">Swipe →</span>
        </div>
        <div className="no-scrollbar flex snap-x gap-2.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:gap-2 lg:overflow-visible lg:pb-0">
          {SANDBOX_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleLoadPreset(preset)}
              className="group min-w-[200px] shrink-0 snap-start cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md lg:min-w-0"
            >
              <p className="text-xs font-bold text-slate-800 group-hover:text-indigo-700">
                {preset.title}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">{preset.subtitle}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Responsive Lab Grid (Bench first on mobile, 3-column on desktop) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* LEFT COLUMN (Desktop) / TAB 2 (Mobile): Equipment + Bunsen Burner Controls */}
        <div
          className={`order-3 space-y-5 lg:order-1 lg:col-span-3 ${
            mobilePanel === 'equipment' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Equipment Selector */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">1. Select Lab Equipment</h3>
            <p className="mt-0.5 text-xs text-slate-500">Pick the vessel suited to your test.</p>

            <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
              {LAB_EQUIPMENT.map((eq) => {
                const active = selectedEquipment === eq.id
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => handleSelectEquipment(eq.id)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                      active
                        ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20'
                        : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <EquipmentIcon id={eq.id} className="h-10 w-10 shrink-0" />
                    <div className="min-w-0">
                      <p className={`truncate text-xs font-bold ${active ? 'text-blue-900' : 'text-slate-800'}`}>
                        {eq.shortName}
                      </p>
                      <p className="text-[11px] text-slate-500">{eq.capacity} mL</p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">{activeEquipment.name}</p>
              <p className="mt-1 leading-relaxed">{activeEquipment.bestFor}</p>
            </div>
          </div>

          {/* Bunsen Burner Control */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Flame className="h-4 w-4 text-orange-500" /> 2. Bunsen Burner
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                  flameMode === 'off'
                    ? 'bg-slate-100 text-slate-500'
                    : flameMode === 'blue'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-amber-100 text-amber-700'
                }`}
              >
                {flameMode === 'off' ? 'Off' : flameMode === 'blue' ? 'Roaring Blue' : 'Safety Yellow'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Adjust the collar to control flame heat under your vessel.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleToggleFlame('off')}
                className={`cursor-pointer rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                  flameMode === 'off'
                    ? 'border-slate-800 bg-slate-800 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Off
              </button>
              <button
                type="button"
                onClick={() => handleToggleFlame('safety')}
                className={`cursor-pointer rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                  flameMode === 'safety'
                    ? 'border-amber-500 bg-amber-500 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-amber-50'
                }`}
              >
                Safety
              </button>
              <button
                type="button"
                onClick={() => handleToggleFlame('blue')}
                className={`cursor-pointer rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                  flameMode === 'blue'
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-blue-50'
                }`}
              >
                Blue Flame
              </button>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (Desktop) / TOP VIEWPORT (Mobile): Interactive Lab Bench & Live Sensors */}
        <div className="order-1 space-y-4 lg:order-2 lg:col-span-5 lg:space-y-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50 via-white to-blue-50/40 p-4 shadow-sm sm:p-5">
            {/* Digital Sensor Readout Bar */}
            <div className="mb-3.5 grid grid-cols-3 gap-2 sm:mb-4 sm:gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-2 sm:px-3">
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 sm:text-[11px]">
                  <span>pH Meter</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${getPhColor(evaluation.ph)}`} />
                </div>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 sm:text-lg">
                  {evaluation.ph.toFixed(1)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-2 sm:px-3">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
                  <Thermometer className="h-3.5 w-3.5 text-rose-500" /> Temp
                </div>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 sm:text-lg">
                  {evaluation.temperature}°C
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-2 sm:px-3">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
                  <Droplets className="h-3.5 w-3.5 text-blue-500" /> Volume
                </div>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 sm:text-lg">{volumeMl} mL</p>
              </div>
            </div>

            {/* Safety Warning Banner */}
            {safetyNotice && (
              <div className="mb-3.5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 animate-fade-in">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <p>{safetyNotice}</p>
              </div>
            )}

            {/* Central Lab Bench Viewport */}
            <div className="relative flex min-h-[290px] flex-col items-center justify-end rounded-2xl border border-dashed border-indigo-200/80 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.06),_transparent_65%)] px-3 pt-12 pb-3 sm:min-h-[340px] sm:px-4 sm:pt-8 sm:pb-4">
              {/* Reaction Status Pill */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5 sm:top-3 sm:left-3 sm:right-3 sm:gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs sm:px-3 sm:text-xs ${
                    evaluation.isCompatibleReaction
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {evaluation.isCompatibleReaction ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> Reaction Active!
                    </>
                  ) : (
                    <>
                      <Info className="h-3.5 w-3.5 shrink-0" /> {evaluation.status === 'idle' ? 'Bench Ready' : 'Physical Mixture'}
                    </>
                  )}
                </span>

                {evaluation.precipitate && (
                  <span className="max-w-full truncate rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[10px] font-semibold text-sky-800 sm:text-[11px]">
                    Solid: {evaluation.precipitate.label}
                  </span>
                )}
              </div>

              <LabVesselSVG
                equipmentId={selectedEquipment}
                liquidColor={evaluation.liquidColor}
                fillPercent={fillPercent}
                bubbles={evaluation.bubbles}
                bubbleColor={evaluation.bubbleColor}
                steam={evaluation.steam}
                precipitate={evaluation.precipitate}
                isSwirling={isSwirling}
                flameMode={flameMode}
                pouringColor={pouringColor}
              />
            </div>

            {/* Compact Live Equation Pill visible directly below bench on mobile */}
            {vesselChemicals.length > 0 && (
              <div className="mt-3 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-2 font-mono text-[11px] font-semibold break-words text-indigo-950 lg:hidden">
                {evaluation.equation}
              </div>
            )}

            {/* Contents Tags & Vessel Controls */}
            <div className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {chemicalSummary.length === 0 ? (
                  <span className="text-xs text-slate-400">Vessel contains: Empty</span>
                ) : (
                  chemicalSummary.map(({ chem, count }) => (
                    <span
                      key={chem.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: chem.solidColor }}
                      />
                      {chem.formula}
                      {count > 1 && <span className="text-indigo-600">×{count}</span>}
                    </span>
                  ))
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={handleSwirl}
                  disabled={vesselChemicals.length === 0}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSwirling ? 'animate-spin' : ''}`} />
                  Swirl
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Empty
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Workbench Tab Switcher (keeps vessel visible right above controls!) */}
          <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/90 p-1.5 lg:hidden">
            {[
              { id: 'chemicals', label: 'Chemicals' },
              { id: 'equipment', label: 'Tools & Heat' },
              { id: 'analysis', label: 'Analysis & Log' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobilePanel(tab.id)}
                className={`min-h-[40px] cursor-pointer rounded-xl px-2 py-2 text-xs font-bold transition ${
                  mobilePanel === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Scientific Explanation & Equation Card */}
          <div
            className={`rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs sm:p-5 ${
              mobilePanel === 'analysis' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">
                  Live Reaction Analysis
                </p>
                <h3 className="mt-0.5 text-base font-extrabold text-slate-900">
                  {evaluation.title}
                </h3>
              </div>
              {vesselChemicals.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title="Reset Bench"
                  className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Balanced Chemical Equation */}
            <div className="mt-3 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 px-3.5 py-2.5 font-mono text-xs font-semibold break-words text-indigo-950 sm:text-sm">
              {evaluation.equation}
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              <p>
                <strong className="text-slate-900">Observation:</strong> {evaluation.observation}
              </p>
              <p>
                <strong className="text-slate-900">Why it happens:</strong> {evaluation.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Desktop) / TAB 1 & 3 (Mobile): Virtual Chemical Reagent Shelf + Lab Notebook */}
        <div className="order-2 space-y-5 lg:order-3 lg:col-span-4">
          <div
            className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-xs ${
              mobilePanel === 'chemicals' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h3 className="text-sm font-bold text-slate-900">3. Virtual Chemical Shelf</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Click any chemical bottle to pour it into your {activeEquipment.shortName.toLowerCase()}.
            </p>

            {/* Category Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    categoryFilter === cat
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Chemical Reagent Bottles Grid */}
            <div className="mt-3 grid max-h-[420px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
              {filteredChemicals.map((chem) => (
                <button
                  key={chem.id}
                  type="button"
                  onClick={() => handleAddChemical(chem)}
                  className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2.5 text-left transition hover:border-indigo-400 hover:bg-indigo-50/40 active:scale-[0.99]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {/* Miniature reagent bottle swatch */}
                    <div className="relative flex h-10 w-8 shrink-0 flex-col items-center justify-end overflow-hidden rounded-b-lg rounded-t-sm border border-slate-300 bg-slate-50">
                      <div className="absolute top-0 h-2 w-4 rounded-b-xs bg-slate-700" />
                      <div
                        className="h-6 w-full transition-transform group-hover:scale-y-110"
                        style={{ backgroundColor: chem.solidColor }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-800 group-hover:text-indigo-800">
                        {chem.name}
                      </p>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-blue-700">
                          {chem.formula}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                          {chem.hazard}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-bold text-blue-700 group-hover:bg-blue-600 group-hover:text-white">
                    + Add
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Session Lab Notebook */}
          <div
            className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-xs ${
              mobilePanel === 'analysis' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h3 className="text-sm font-bold text-slate-900">Lab Observation Log</h3>
            <div className="mt-2.5 max-h-44 space-y-2 overflow-y-auto pr-1">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-600"
                >
                  <span className="mr-2 font-mono text-[10px] font-semibold text-indigo-600">
                    [{entry.time}]
                  </span>
                  {entry.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
