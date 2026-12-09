import React, { useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { QUIZ_QUESTIONS } from '../data/educationalData'

const TOPICS = ['All Topics', 'Acids & Bases', 'Mixtures & Oxygen', 'Starch & Safety']

export function QuizSection({ onRecordQuizAttempt, onNavigate }) {
  const [selectedTopic, setSelectedTopic] = useState('All Topics')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [answers, setAnswers] = useState([]) // [{ questionId, selectedIndex, isCorrect }]
  const [isFinished, setIsFinished] = useState(false)

  const questions = useMemo(() => {
    if (selectedTopic === 'All Topics') return QUIZ_QUESTIONS
    return QUIZ_QUESTIONS.filter((q) => q.topic === selectedTopic)
  }, [selectedTopic])

  const currentQuestion = questions[currentIndex]

  const resetQuiz = (nextTopic = selectedTopic) => {
    setSelectedTopic(nextTopic)
    setCurrentIndex(0)
    setSelectedOption(null)
    setIsAnswered(false)
    setAnswers([])
    setIsFinished(false)
  }

  const handleSelectOption = (optionIdx) => {
    if (isAnswered) return
    setSelectedOption(optionIdx)
    setIsAnswered(true)
    const isCorrect = optionIdx === currentQuestion.correctIndex
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        selectedIndex: optionIdx,
        correctIndex: currentQuestion.correctIndex,
        options: currentQuestion.options,
        explanation: currentQuestion.explanation,
        isCorrect,
      },
    ])
  }

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1)
      setSelectedOption(null)
      setIsAnswered(false)
    } else {
      const score = answers.filter((a) => a.isCorrect).length
      const total = questions.length
      const percentage = Math.round((score / total) * 100)
      onRecordQuizAttempt({
        topic: selectedTopic,
        score,
        total,
        percentage,
      })
      setIsFinished(true)
    }
  }

  const scoreCount = answers.filter((a) => a.isCorrect).length
  const percentage = questions.length ? Math.round((scoreCount / questions.length) * 100) : 0

  const getRankFeedback = (pct) => {
    if (pct >= 85) {
      return {
        title: 'Outstanding — Master Chemist!',
        message: 'You demonstrated strong practical understanding of chemical reactions, indicators, and lab safety.',
        badge: 'bg-emerald-100 text-emerald-800',
      }
    }
    if (pct >= 60) {
      return {
        title: 'Great Effort — Junior Chemist!',
        message: 'You have a solid grasp of the fundamentals. Review the explanations below to reach 100%.',
        badge: 'bg-blue-100 text-blue-800',
      }
    }
    return {
      title: 'Keep Practicing — Lab Apprentice!',
      message: 'Revisit the Guided Experiments and Learning Materials, then retake the quiz to boost your score.',
      badge: 'bg-purple-100 text-purple-800',
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
          <HelpCircle className="h-3.5 w-3.5" /> Interactive Knowledge Check
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Chemistry Practical Quiz
        </h2>
        <p className="mx-auto mt-1 max-w-xl text-sm text-slate-600">
          Test your understanding of reactions, indicators, separation methods, oxygen preparation, starch testing, and safety rules. Scores save automatically!
        </p>
      </div>

      {/* Topic Filter Pills */}
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => resetQuiz(topic)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              selectedTopic === topic
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      {/* ACTIVE QUESTION CARD */}
      {!isFinished && currentQuestion && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* Progress Bar Header */}
          <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
              <span>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-700">
                {currentQuestion.topic}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
                style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <h3 className="text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
              {currentQuestion.question}
            </h3>

            {/* Options */}
            <div className="mt-4 space-y-2.5 sm:mt-5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx
                const isCorrectOpt = idx === currentQuestion.correctIndex

                let style = 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40'
                if (isAnswered) {
                  if (isCorrectOpt) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200'
                  } else if (isSelected) {
                    style = 'border-rose-400 bg-rose-50 text-rose-950'
                  } else {
                    style = 'border-slate-200 bg-slate-50/60 text-slate-400'
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-left text-xs font-semibold transition disabled:cursor-default sm:p-4 sm:text-sm ${style}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 bg-white/80 font-mono text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isAnswered && isCorrectOpt && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {isAnswered && isSelected && !isCorrectOpt && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Instant Feedback & Explanation */}
            {isAnswered && (
              <div className="mt-5 animate-fade-in space-y-4">
                <div
                  className={`rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                      : 'border-amber-200 bg-amber-50/80 text-amber-950'
                  }`}
                >
                  <p className="font-extrabold">
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Correct! Well done.'
                      : `Not quite — the correct answer is "${currentQuestion.options[currentQuestion.correctIndex]}".`}
                  </p>
                  <p className="mt-1">{currentQuestion.explanation}</p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
                  >
                    {currentIndex + 1 < questions.length ? 'Next Question' : 'View Final Score'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FINISHED SUMMARY & REVIEW */}
      {isFinished && (
        <div className="space-y-6 animate-fade-in">
          <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-7 text-center text-white shadow-md">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
              <Trophy className="h-9 w-9 text-amber-300" />
            </div>
            <p className="mt-3 text-xs font-bold tracking-widest text-blue-100 uppercase">
              Quiz Complete • {selectedTopic}
            </p>
            <h3 className="mt-1 text-4xl font-extrabold">
              {scoreCount} / {questions.length}{' '}
              <span className="text-2xl font-bold text-blue-200">({percentage}%)</span>
            </h3>
            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${getRankFeedback(percentage).badge}`}
            >
              <Award className="h-3.5 w-3.5" /> {getRankFeedback(percentage).title}
            </span>
            <p className="mx-auto mt-2.5 max-w-md text-xs text-blue-100 sm:text-sm">
              {getRankFeedback(percentage).message}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <button
                type="button"
                onClick={() => resetQuiz(selectedTopic)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-indigo-700 shadow-xs transition hover:bg-blue-50 sm:w-auto"
              >
                <RotateCcw className="h-4 w-4" /> Retake Quiz
              </button>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 sm:w-auto"
              >
                View Progress Dashboard →
              </button>
            </div>
          </div>

          {/* Detailed Answer Review */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h4 className="mb-3 text-sm font-extrabold text-slate-900">Detailed Answer Review</h4>
            <div className="space-y-3">
              {answers.map((ans, idx) => (
                <div
                  key={ans.questionId}
                  className={`rounded-xl border p-3.5 text-xs ${
                    ans.isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {idx + 1}. {ans.question}
                    </p>
                    {ans.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    )}
                  </div>
                  <p className="mt-1.5 text-slate-700">
                    <strong>Your answer:</strong> {ans.options[ans.selectedIndex]}
                    {!ans.isCorrect && (
                      <>
                        {' '}
                        • <strong className="text-emerald-700">Correct:</strong>{' '}
                        {ans.options[ans.correctIndex]}
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-slate-600">{ans.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
