import React from 'react'
import { Atom } from 'lucide-react'

export function Footer({ onNavigate }) {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white pb-20 lg:mt-12 lg:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:flex-row sm:px-6 sm:py-8 sm:text-left lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <Atom className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              ChemLab <span className="text-indigo-600">Virtual</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Emerging Technologies in Education — Practical Chemistry Project
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500">
          {[
            { id: 'home', label: 'Home' },
            { id: 'lab', label: 'Virtual Lab' },
            { id: 'experiments', label: 'Experiments' },
            { id: 'learn', label: 'Learn' },
            { id: 'quiz', label: 'Quiz' },
            { id: 'safety', label: 'Safety' },
            { id: 'progress', label: 'Progress' },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="cursor-pointer transition hover:text-indigo-700"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}
