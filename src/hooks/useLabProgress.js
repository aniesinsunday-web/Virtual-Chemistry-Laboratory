import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'chemlab_virtual_progress_v1'

const DEFAULT_PROGRESS = {
  studentName: 'Chemistry Student',
  completedExperiments: {}, // { [expId]: isoDateString }
  discoveredReactions: [], // array of reactionId strings
  quizHistory: [], // [{ id, date, topic, score, total, percentage }]
  studiedModules: [], // array of learning module ids
  safetyCertified: false,
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedExperiments: parsed.completedExperiments || {},
      discoveredReactions: Array.isArray(parsed.discoveredReactions) ? parsed.discoveredReactions : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      studiedModules: Array.isArray(parsed.studiedModules) ? parsed.studiedModules : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function useLabProgress() {
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [progress])

  const setStudentName = useCallback((name) => {
    setProgress((prev) => ({
      ...prev,
      studentName: name.trim() || 'Chemistry Student',
    }))
  }, [])

  const completeExperiment = useCallback((experimentId) => {
    setProgress((prev) => {
      if (prev.completedExperiments[experimentId]) return prev
      return {
        ...prev,
        completedExperiments: {
          ...prev.completedExperiments,
          [experimentId]: new Date().toISOString(),
        },
      }
    })
  }, [])

  const recordReaction = useCallback((reactionId) => {
    if (!reactionId) return
    setProgress((prev) => {
      if (prev.discoveredReactions.includes(reactionId)) return prev
      return {
        ...prev,
        discoveredReactions: [...prev.discoveredReactions, reactionId],
      }
    })
  }, [])

  const recordQuizAttempt = useCallback((attempt) => {
    setProgress((prev) => ({
      ...prev,
      quizHistory: [
        {
          id: `${Date.now()}`,
          date: new Date().toISOString(),
          ...attempt,
        },
        ...prev.quizHistory,
      ].slice(0, 20),
    }))
  }, [])

  const toggleStudiedModule = useCallback((moduleId) => {
    setProgress((prev) => {
      const exists = prev.studiedModules.includes(moduleId)
      return {
        ...prev,
        studiedModules: exists
          ? prev.studiedModules.filter((id) => id !== moduleId)
          : [...prev.studiedModules, moduleId],
      }
    })
  }, [])

  const setSafetyCertified = useCallback((certified) => {
    setProgress((prev) => ({
      ...prev,
      safetyCertified: certified,
    }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS)
  }, [])

  return {
    progress,
    setStudentName,
    completeExperiment,
    recordReaction,
    recordQuizAttempt,
    toggleStudiedModule,
    setSafetyCertified,
    resetProgress,
  }
}
