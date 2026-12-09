import React, { useState } from 'react'
import { ExperimentsSection } from './components/ExperimentsSection'
import { Footer } from './components/Footer'
import { HomeSection } from './components/HomeSection'
import { LearnSection } from './components/LearnSection'
import { Navbar } from './components/Navbar'
import { ProgressSection } from './components/ProgressSection'
import { QuizSection } from './components/QuizSection'
import { SafetySection } from './components/SafetySection'
import { VirtualLabSection } from './components/VirtualLabSection'
import { useLabProgress } from './hooks/useLabProgress'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [activeExperimentId, setActiveExperimentId] = useState('acid-base-reactions')

  const {
    progress,
    setStudentName,
    completeExperiment,
    recordReaction,
    recordQuizAttempt,
    toggleStudiedModule,
    setSafetyCertified,
    resetProgress,
  } = useLabProgress()

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLaunchExperiment = (experimentId) => {
    setActiveExperimentId(experimentId)
    setActiveSection('experiments')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const completedExperimentsCount = Object.keys(progress.completedExperiments).length

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        completedExperimentsCount={completedExperimentsCount}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            onNavigate={handleNavigate}
            onLaunchExperiment={handleLaunchExperiment}
            progress={progress}
          />
        )}

        {activeSection === 'lab' && (
          <VirtualLabSection
            onDiscoverReaction={recordReaction}
            discoveredCount={progress.discoveredReactions.length}
          />
        )}

        {activeSection === 'experiments' && (
          <ExperimentsSection
            key={activeExperimentId}
            initialExperimentId={activeExperimentId}
            completedExperiments={progress.completedExperiments}
            onCompleteExperiment={completeExperiment}
          />
        )}

        {activeSection === 'learn' && (
          <LearnSection
            studiedModules={progress.studiedModules}
            onToggleStudied={toggleStudiedModule}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'quiz' && (
          <QuizSection
            onRecordQuizAttempt={recordQuizAttempt}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'safety' && (
          <SafetySection
            safetyCertified={progress.safetyCertified}
            onSetSafetyCertified={setSafetyCertified}
          />
        )}

        {activeSection === 'progress' && (
          <ProgressSection
            progress={progress}
            onSetStudentName={setStudentName}
            onResetProgress={resetProgress}
            onNavigate={handleNavigate}
            onLaunchExperiment={handleLaunchExperiment}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
