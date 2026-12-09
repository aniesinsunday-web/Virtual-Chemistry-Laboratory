import React, { useState } from 'react'
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react'
import { GUIDED_EXPERIMENTS } from '../data/chemistryData'
import { LEARNING_CONCEPTS } from '../data/educationalData'

export function ProgressSection({
  progress,
  onSetStudentName,
  onResetProgress,
  onNavigate,
  onLaunchExperiment,
}) {
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState(progress.studentName)
  const [confirmReset, setConfirmReset] = useState(false)

  const completedCount = Object.keys(progress.completedExperiments).length
  const totalExperiments = GUIDED_EXPERIMENTS.length
  const bestQuiz = progress.quizHistory.reduce(
    (best, curr) => (curr.percentage > best ? curr.percentage : best),
    0
  )
  const avgQuiz = progress.quizHistory.length
    ? Math.round(
        progress.quizHistory.reduce((sum, q) => sum + q.percentage, 0) /
          progress.quizHistory.length
      )
    : 0

  // Overall mastery percentage across experiments, reactions, learning, safety, quiz
  const masteryScore = Math.min(
    100,
    Math.round(
      ((completedCount / totalExperiments) * 40 +
        (Math.min(progress.discoveredReactions.length, 5) / 5) * 20 +
        (bestQuiz / 100) * 20 +
        (progress.studiedModules.length / LEARNING_CONCEPTS.length) * 10 +
        (progress.safetyCertified ? 10 : 0))
    )
  )

  const badges = [
    {
      id: 'first-reaction',
      title: 'First Discovery',
      desc: 'Triggered your first reaction in the Virtual Lab',
      earned: progress.discoveredReactions.length >= 1,
      icon: Sparkles,
    },
    {
      id: 'safety-cert',
      title: 'Safety Certified',
      desc: 'Completed the Laboratory Safety Pledge',
      earned: progress.safetyCertified,
      icon: ShieldCheck,
    },
    {
      id: 'experimenter',
      title: 'Lab Explorer',
      desc: 'Completed 3 or more Guided Experiments',
      earned: completedCount >= 3,
      icon: FlaskConical,
    },
    {
      id: 'quiz-ace',
      title: 'Quiz Ace',
      desc: 'Scored 80% or higher on a Chemistry Quiz',
      earned: bestQuiz >= 80,
      icon: Trophy,
    },
    {
      id: 'master-chemist',
      title: 'ChemLab Master',
      desc: 'Completed all 5 curriculum experiments',
      earned: completedCount === totalExperiments,
      icon: Award,
    },
  ]

  const handleSaveName = (e) => {
    e.preventDefault()
    onSetStudentName(nameInput)
    setEditingName(false)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Profile & Mastery Banner */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 p-5 text-white shadow-md sm:gap-5 sm:p-6 md:flex-row md:items-center">
        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs sm:h-14 sm:w-14">
            <User className="h-6 w-6 text-white sm:h-7 sm:w-7" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-blue-100 uppercase sm:text-xs">
              Student Progress Portfolio
            </p>
            {editingName ? (
              <form onSubmit={handleSaveName} className="mt-1 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-44 max-w-full rounded-lg bg-white px-2.5 py-1.5 text-sm font-bold text-slate-900 focus:outline-none sm:w-52"
                  autoFocus
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Save
                </button>
              </form>
            ) : (
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <h2 className="truncate text-xl font-extrabold sm:text-2xl">{progress.studentName}</h2>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.studentName)
                    setEditingName(true)
                  }}
                  className="cursor-pointer rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-blue-100 hover:bg-white/25"
                >
                  Edit Name
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mastery Meter */}
        <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs md:w-auto md:min-w-[240px]">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Overall Lab Mastery</span>
            <span className="font-mono text-base">{masteryScore}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 transition-all duration-500"
              style={{ width: `${masteryScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Experiments Done</p>
          <p className="mt-1 text-2xl font-extrabold text-blue-700">
            {completedCount} <span className="text-sm font-semibold text-slate-400">/ {totalExperiments}</span>
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Best Quiz Score</p>
          <p className="mt-1 text-2xl font-extrabold text-purple-700">
            {progress.quizHistory.length ? `${bestQuiz}%` : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Lab Discoveries</p>
          <p className="mt-1 text-2xl font-extrabold text-indigo-700">
            {progress.discoveredReactions.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Topics Studied</p>
          <p className="mt-1 text-2xl font-extrabold text-sky-700">
            {progress.studiedModules.length}{' '}
            <span className="text-sm font-semibold text-slate-400">/ {LEARNING_CONCEPTS.length}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Completed Experiments List */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <FlaskConical className="h-4 w-4 text-blue-600" /> Curriculum Experiments
            </h3>
            <span className="text-xs font-bold text-slate-500">
              {Math.round((completedCount / totalExperiments) * 100)}% Complete
            </span>
          </div>

          <div className="space-y-2.5">
            {GUIDED_EXPERIMENTS.map((exp) => {
              const completedDate = progress.completedExperiments[exp.id]
              return (
                <div
                  key={exp.id}
                  className={`flex flex-col gap-2.5 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
                    completedDate
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${
                        completedDate ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900">{exp.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {completedDate
                          ? `Completed on ${new Date(completedDate).toLocaleDateString()}`
                          : 'Not yet completed'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchExperiment(exp.id)}
                    className="min-h-[38px] w-full cursor-pointer rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50 sm:w-auto"
                  >
                    {completedDate ? 'Redo' : 'Start'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quiz Score History */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <BarChart3 className="h-4 w-4 text-purple-600" /> Quiz Score History
            </h3>
            {progress.quizHistory.length > 0 && (
              <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-bold text-purple-700">
                Average: {avgQuiz}%
              </span>
            )}
          </div>

          {progress.quizHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-10 text-center">
              <BookOpen className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">No quiz attempts yet</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Take the interactive Chemistry Quiz to track your scores and mastery over time.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="mt-4 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white"
              >
                Take Quiz Now
              </button>
            </div>
          ) : (
            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {progress.quizHistory.map((attempt) => (
                <div
                  key={attempt.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{attempt.topic}</span>
                    <span className="font-mono font-extrabold text-indigo-700">
                      {attempt.score}/{attempt.total} ({attempt.percentage}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        attempt.percentage >= 80
                          ? 'bg-emerald-500'
                          : attempt.percentage >= 50
                            ? 'bg-blue-500'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${attempt.percentage}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[10px] text-slate-400">
                    {new Date(attempt.date).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievement Badges + Reset */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Award className="h-4 w-4 text-amber-500" /> Achievement Badges
          </h3>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-300 hover:text-rose-600"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-rose-700">Clear saved scores?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress()
                  setConfirmReset(false)
                }}
                className="cursor-pointer rounded-lg bg-rose-600 px-3 py-1 font-bold text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-4 text-center transition ${
                  badge.earned
                    ? 'border-indigo-200 bg-gradient-to-b from-blue-50/70 to-purple-50/70'
                    : 'border-slate-200 bg-slate-50/50 opacity-60 grayscale'
                }`}
              >
                <div
                  className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl ${
                    badge.earned
                      ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-xs'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-2.5 text-xs font-extrabold text-slate-900">{badge.title}</p>
                <p className="mt-1 text-[11px] leading-snug text-slate-600">{badge.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
