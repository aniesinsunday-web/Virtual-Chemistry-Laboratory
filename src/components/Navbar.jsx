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
  { id: 'home', label: 'Home', icon: Home },
  { id: 'lab', label: 'Virtual Lab', icon: Beaker },
  { id: 'experiments', label: 'Experiments', icon: FlaskConical },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'safety', label: 'Safety', icon: ShieldAlert },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
]

export function Navbar({ activeSection, onNavigate, completedExperimentsCount }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (id) => {
    onNavigate(id)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-sm">
            <Atom className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-extrabold leading-none tracking-tight text-slate-900">
              ChemLab <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Virtual</span>
            </p>
            <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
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
                    className={`ml-0.5 rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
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
        <div className="flex items-center gap-2">
          {activeSection !== 'lab' && (
            <button
              type="button"
              onClick={() => handleNav('lab')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100 sm:inline-flex lg:hidden xl:inline-flex"
            >
              <Beaker className="h-3.5 w-3.5" /> Enter Lab
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'border border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
