"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Sparkles, Trophy, X } from "lucide-react"

interface TimelineQuizProps {
  isOpen: boolean
  onClose: () => void
  monthName: string
}

const quizQuestions = [
  {
    question: "Where did we first meet?",
    options: ["Video Shoot", "College Campus", "Cafe", "Train Station"],
    correct: 0,
    explanation: "We met for the first time during the video shoot of Literario! 🎬"
  },
  {
    question: "What was our first 'just us' outing?",
    options: ["Nauka", "Cafe", "Movie", "College"],
    correct: 0,
    explanation: "9th January at Nauka 🌿💖 - our first 'just us' moment!"
  },
  {
    question: "What did I give you on 13th February?",
    options: ["Chocolate", "All This Love", "Flowers", "Book"],
    correct: 1,
    explanation: "I gave you 'All This Love' - without realizing how accurately it described my heart 💖"
  },
  {
    question: "When did I first confess?",
    options: ["January", "February", "March", "April"],
    correct: 2,
    explanation: "March 19th - I finally stopped hiding and confessed that I liked you 💕"
  },
  {
    question: "What happened on 9th May?",
    options: ["First Date", "The Hug at Station", "Movie Night", "Cafe Visit"],
    correct: 1,
    explanation: "I helped carry your bags and dropped you at the station - that hug felt peaceful, simple and right 🚂"
  },
  {
    question: "Where did we go during Navratri?",
    options: ["Home", "Garba", "Cafe", "College"],
    correct: 1,
    explanation: "September 30th - Garba night! It felt like standing next to someone who made ordinary moments feel sacred 🕺"
  },
  {
    question: "What did I give you on 19th August?",
    options: ["Gifts", "Letter", "Song", "Photo"],
    correct: 0,
    explanation: "Gifts that meant something to me, because they were meant for you 🎁"
  },
  {
    question: "How many photos do we have together?",
    options: ["300+", "600+", "900+", "1200+"],
    correct: 2,
    explanation: "900+ photos and counting! Every photo tells our story 📸"
  }
]

export function TimelineQuiz({ isOpen, onClose, monthName }: TimelineQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [answered, setAnswered] = useState(false)

  const question = quizQuestions[currentQuestion]

  const handleAnswer = (index: number) => {
    if (answered) return
    
    setSelectedAnswer(index)
    setAnswered(true)
    
    if (index === question.correct) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setAnswered(false)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10002] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 backdrop-blur-xl border-2 border-primary/20 p-6 sm:p-8 rounded-3xl shadow-2xl">
              {/* Close Button */}
              <Button
                onClick={onClose}
                size="icon"
                variant="ghost"
                className="absolute top-4 right-4 rounded-full"
              >
                <X size={20} />
              </Button>

              {!showResult ? (
                <>
                  {/* Question Header */}
                  <div className="text-center mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4"
                    >
                      <Sparkles size={32} className="text-primary" />
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-serif mb-2" style={{
                      background: "linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}>
                      Quiz Time! 💖
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Question {currentQuestion + 1} of {quizQuestions.length}
                    </p>
                    <div className="mt-2 h-2 bg-primary/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl sm:text-2xl font-serif text-center mb-6">
                      {question.question}
                    </h3>

                    {/* Options */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {question.options.map((option, index) => {
                        const isCorrect = index === question.correct
                        const isSelected = selectedAnswer === index
                        const showCorrect = answered && isCorrect
                        const showWrong = answered && isSelected && !isCorrect

                        return (
                          <motion.button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            disabled={answered}
                            whileHover={!answered ? { scale: 1.02 } : {}}
                            whileTap={!answered ? { scale: 0.98 } : {}}
                            className={`p-4 rounded-xl text-left transition-all ${
                              showCorrect
                                ? "bg-green-500/20 border-2 border-green-500 text-green-700 dark:text-green-400"
                                : showWrong
                                ? "bg-red-500/20 border-2 border-red-500 text-red-700 dark:text-red-400"
                                : isSelected && !answered
                                ? "bg-primary/20 border-2 border-primary"
                                : "bg-white/40 border border-primary/10 hover:bg-primary/10 hover:border-primary/30"
                            } ${answered ? "cursor-not-allowed" : "cursor-pointer"}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                showCorrect
                                  ? "bg-green-500 text-white"
                                  : showWrong
                                  ? "bg-red-500 text-white"
                                  : "bg-primary/20 text-primary"
                              }`}>
                                {String.fromCharCode(65 + index)}
                              </div>
                              <span className="font-medium">{option}</span>
                            </div>
                          </motion.button>
                        )
                      })}
                    </div>

                    {/* Explanation */}
                    {answered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl ${
                          selectedAnswer === question.correct
                            ? "bg-green-500/10 border border-green-500/30"
                            : "bg-blue-500/10 border border-blue-500/30"
                        }`}
                      >
                        <p className="text-sm sm:text-base">
                          {question.explanation}
                        </p>
                      </motion.div>
                    )}

                    {/* Next Button */}
                    {answered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-center"
                      >
                        <Button
                          onClick={handleNext}
                          size="lg"
                          className="rounded-full px-8 gap-2"
                        >
                          {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                          <Sparkles size={20} />
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                </>
              ) : (
                /* Results Screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex justify-center"
                  >
                    <Trophy size={80} className="text-primary" fill="currentColor" />
                  </motion.div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-serif mb-2" style={{
                      background: "linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}>
                      Quiz Complete! 🎉
                    </h2>
                    <p className="text-2xl sm:text-3xl font-bold text-primary mt-4">
                      {score} / {quizQuestions.length}
                    </p>
                    <p className="text-muted-foreground mt-2">
                      {score === quizQuestions.length
                        ? "Perfect! You know our story inside out! 💖"
                        : score >= quizQuestions.length * 0.7
                        ? "Great job! You remember our moments well! ✨"
                        : "Nice try! Keep exploring our story! 🌻"}
                    </p>
                  </div>

                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={handleRestart}
                      variant="outline"
                      className="rounded-full"
                    >
                      Play Again
                    </Button>
                    <Button
                      onClick={onClose}
                      className="rounded-full gap-2"
                    >
                      Continue
                      <Heart size={18} fill="currentColor" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

