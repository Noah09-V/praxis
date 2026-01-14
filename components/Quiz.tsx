
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { generateQuiz } from '../services/gemini';
import { Loader2, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizProps {
  category: string;
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ category, onComplete }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchQuestions = async () => {
    setLoading(true);
    const data = await generateQuiz(category);
    setQuestions(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchQuestions();
  }, [category]);

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === questions[currentIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      onComplete(score);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
        <p className="text-slate-400 animate-pulse">Consulting the examiner...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 mb-4">Failed to load quiz questions.</p>
        <button 
          onClick={fetchQuestions}
          className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-all flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  const current = questions[currentIndex];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-slate-400 uppercase tracking-widest">Question {currentIndex + 1} of {questions.length}</span>
        <span className="text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">Score: {score}</span>
      </div>

      <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-700 shadow-inner">
        <p className="text-xl text-white font-medium whitespace-pre-wrap">{current.question}</p>
      </div>

      <div className="grid gap-3">
        {current.options.map((option, idx) => {
          const isCorrect = idx === current.correctAnswer;
          const isSelected = idx === selectedOption;
          
          let buttonClass = "w-full p-4 text-left rounded-xl border transition-all text-lg flex justify-between items-center ";
          if (!showExplanation) {
            buttonClass += "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500";
          } else {
            if (isCorrect) buttonClass += "bg-emerald-500/20 border-emerald-500 text-emerald-200";
            else if (isSelected) buttonClass += "bg-red-500/20 border-red-500 text-red-200";
            else buttonClass += "bg-slate-800/40 border-slate-800 text-slate-500";
          }

          return (
            <button
              key={idx}
              disabled={showExplanation}
              onClick={() => handleSelect(idx)}
              className={buttonClass}
            >
              <span>{option}</span>
              {showExplanation && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />}
              {showExplanation && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 bg-blue-500/10 border border-blue-500/30 rounded-xl"
          >
            <h4 className="text-blue-400 font-bold text-sm uppercase tracking-wide mb-2">Why?</h4>
            <p className="text-slate-300 leading-relaxed">{current.explanation}</p>
            <button
              onClick={handleNext}
              className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
