import React, { useState } from 'react'
import {
  Atom,
  BarChart3,
  Beaker,
  BookOpen,
  FlaskConical,
  HelpCircle,
  Home,
  Menu,
  ShieldAlert,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'lab', label: 'Virtual Lab', shortLabel: 'Lab', icon: Beaker },
  { id: 'experiments', label: 'Experiments', shortLabel: 'Exps', icon: FlaskConical },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'quiz', label: 'Quiz', shortLabel: 'Quiz', icon: HelpCircle },
  { id: 'safety', label: 'Safety', shortLabel: 'Safety', icon: ShieldAlert },
  { id: 'progress', label: 'Progress', shortLabel: 'Stats', icon: BarChart3 },
]

const MOBILE_BOTTOM_TABS = ['home', 'lab', 'experiments', 'quiz', 'progress']

export function Navbar({ activeSection, onNavigate, completedExperimentsCount }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (id) => {
    onNavigate(id)
    setMobileOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-3 sm:h-16 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex min-w-0 cursor-pointer items-center gap-2 text-left focus:outline-none sm:gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-sm sm:h-10 sm:w-10">
              <Atom className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold leading-none tracking-tight text-slate-900 sm:text-base">
                ChemLab{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Virtual
                </span>
              </p>
              <p className="mt-0.5 hidden truncate text-[10px] font-semibold tracking-wider text-slate-500 uppercase xs:block sm:block">
                Virtual Chemistry Lab
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-indigo-50/70 hover:text-indigo-700'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  {item.id === 'progress' && completedExperimentsCount > 0 && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                        active ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {completedExperimentsCount}/5
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          {/* Quick CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            {activeSection !== 'lab' && (
              <button
                type="button"
                onClick={() => handleNav('lab')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100 lg:hidden xl:inline-flex"
              >
                <Beaker className="h-3.5 w-3.5" />
                <span>Lab</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3.5 shadow-xl lg:hidden animate-fade-in">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                const active = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </span>
                    {item.id === 'progress' && completedExperimentsCount > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                          active ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {completedExperimentsCount}/5
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom App Navigation Bar (Thumb-Friendly) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/90 bg-white/95 px-1.5 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {MOBILE_BOTTOM_TABS.map((tabId) => {
            const item = NAV_ITEMS.find((n) => n.id === tabId)
            const Icon = item.icon
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex min-h-[46px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition ${
                  active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-blue-600' : ''}`} />
                <span className="text-[10px] font-bold leading-none">{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
