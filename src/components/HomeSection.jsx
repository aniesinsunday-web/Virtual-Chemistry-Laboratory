import React, { useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  Beaker,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  HelpCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { GUIDED_EXPERIMENTS } from '../data/chemistryData'
import { LabVesselSVG } from './LabEquipmentSVG'

const HERO_DEMOS = [
  {
    id: 'indicator',
    label: 'Alkali + Indicator',
    formula: 'NaOH + Phenolphthalein',
    color: 'rgba(236, 72, 153, 0.82)',
    bubbles: false,
    steam: false,
    flameMode: 'off',
    ph: '13.0',
    temp: '22°C',
    note: 'Bright pink confirms alkaline pH!',
  },
  {
    id: 'oxygen',
    label: 'Oxygen Bubbles',
    formula: '2H₂O₂ —[MnO₂]→ 2H₂O + O₂↑',
    color: 'rgba(56, 189, 248, 0.65)',
    bubbles: true,
    steam: false,
    flameMode: 'off',
    ph: '6.8',
    temp: '34°C',
    note: 'Vigorous oxygen gas evolution!',
  },
  {
    id: 'heating',
    label: 'Bunsen Heating',
    formula: 'CuSO₄ (aq) + Heat',
    color: 'rgba(37, 99, 235, 0.78)',
    bubbles: true,
    steam: true,
    flameMode: 'blue',
    ph: '4.8',
    temp: '86°C',
    note: 'Roaring blue flame heats steadily!',
  },
]

export function HomeSection({ onNavigate, onLaunchExperiment, progress }) {
  const [heroDemoIndex, setHeroDemoIndex] = useState(0)
  const activeDemo = HERO_DEMOS[heroDemoIndex]
  const completedCount = Object.keys(progress.completedExperiments).length

  const features = [
    {
      id: 'lab',
      title: 'Interactive Virtual Lab',
      desc: 'Select beakers, conical flasks, test tubes, measuring cylinders, and a Bunsen burner to combine virtual chemicals safely.',
      icon: Beaker,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'experiments',
      title: '5 Curriculum Experiments',
      desc: 'Hands-on simulations for Acid–Base Reactions, Indicators, Separation of Mixtures, Preparation of Oxygen, and Starch Testing.',
      icon: FlaskConical,
      color: 'from-indigo-600 to-purple-600',
    },
    {
      id: 'learn',
      title: 'Learning Materials',
      desc: 'Student-friendly concept notes, illustrated glassware guides, and clear step-by-step laboratory procedures.',
      icon: BookOpen,
      color: 'from-sky-600 to-blue-600',
    },
    {
      id: 'quiz',
      title: 'Auto-Scored Quiz',
      desc: '12 multiple-choice chemistry practical questions with instant explanations, scoring, and performance feedback.',
      icon: HelpCircle,
      color: 'from-purple-600 to-violet-600',
    },
    {
      id: 'progress',
      title: 'Progress Tracking',
      desc: 'Monitor completed experiments, discovered reactions, quiz score history, and unlock achievement badges.',
      icon: BarChart3,
      color: 'from-blue-600 to-purple-600',
    },
    {
      id: 'safety',
      title: 'Laboratory Safety Center',
      desc: 'Essential Do/Don’t rules, interactive GHS hazard symbols, and a safety pledge to build real-world lab habits.',
      icon: ShieldCheck,
      color: 'from-indigo-600 to-blue-700',
    },
  ]

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 via-white to-white">
        {/* Subtle Decorative Background Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="pointer-events-none absolute top-12 -right-24 h-80 w-80 rounded-full bg-purple-200/35 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:px-8 lg:py-16">
          {/* Hero Copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-[11px] font-bold text-indigo-700 shadow-2xs sm:px-3.5 sm:text-xs">
              <GraduationCap className="h-4 w-4 shrink-0 text-purple-600" />
              Practical Chemistry Education for Secondary Schools
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:mt-5 sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ChemLab Virtual
              </span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">
              <strong>Virtual Chemistry Laboratory</strong> empowers secondary school students to perform realistic, safe, and scientifically accurate chemistry experiments anytime—bridging the practical learning gap for schools without well-equipped physical laboratories.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-7"
              >
                <Beaker className="h-4 w-4" />
                Enter Laboratory
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('experiments')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 shadow-xs transition hover:border-indigo-300 hover:bg-indigo-50/60 sm:w-auto"
              >
                <FlaskConical className="h-4 w-4" />
                Explore 5 Experiments
              </button>
            </div>

            {/* Trust / Impact Stats */}
            <div className="mt-7 grid max-w-xl grid-cols-3 gap-3 border-t border-slate-200/80 pt-5 sm:mt-8 sm:gap-4 sm:pt-6">
              <div>
                <p className="text-xl font-extrabold text-blue-700 sm:text-2xl">5</p>
                <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Guided Practicals</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-indigo-700 sm:text-2xl">12+</p>
                <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Virtual Reagents</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-purple-700 sm:text-2xl">100%</p>
                <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Safe & Interactive</p>
              </div>
            </div>
          </div>

          {/* Interactive Live Lab Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-indigo-100 bg-white p-5 shadow-xl shadow-indigo-500/10">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-700">Live Simulation Preview</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-700">pH {activeDemo.ph}</span>
                  <span className="rounded-md bg-rose-50 px-2 py-0.5 text-rose-700">{activeDemo.temp}</span>
                </div>
              </div>

              <div className="my-3 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-slate-50 to-blue-50/50 py-3">
                <LabVesselSVG
                  equipmentId="conical-flask"
                  liquidColor={activeDemo.color}
                  fillPercent={56}
                  bubbles={activeDemo.bubbles}
                  steam={activeDemo.steam}
                  flameMode={activeDemo.flameMode}
                />
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2 text-center">
                <p className="font-mono text-xs font-bold text-indigo-950">{activeDemo.formula}</p>
                <p className="mt-0.5 text-[11px] text-slate-600">{activeDemo.note}</p>
              </div>

              {/* Mini Preview Switcher */}
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {HERO_DEMOS.map((demo, idx) => (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setHeroDemoIndex(idx)}
                    className={`min-h-[40px] cursor-pointer rounded-xl px-1.5 py-2 text-[10px] leading-tight font-bold transition sm:px-2 sm:text-[11px] ${
                      heroDemoIndex === idx
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {demo.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIMENTS QUICK LAUNCH */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-purple-600 uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Practical Curriculum
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Featured Virtual Experiments
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Your progress: <strong className="text-indigo-700">{completedCount} of 5 completed</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {GUIDED_EXPERIMENTS.map((exp) => {
            const done = Boolean(progress.completedExperiments[exp.id])
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => onLaunchExperiment(exp.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700">
                      #{exp.number}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-slate-900 group-hover:text-blue-700">
                    {exp.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{exp.subtitle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition">
                  {done ? 'Revisit Lab' : 'Start Practical'} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* PLATFORM FEATURES GRID */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Everything Students Need for Practical Chemistry
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Explore all interactive modules designed to make laboratory learning accessible on phones, tablets, and desktop computers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => onNavigate(feat.id)}
                  className="group flex cursor-pointer flex-col items-start rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feat.color} text-white shadow-xs`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{feat.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                    Open Section <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
