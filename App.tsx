
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, GraduationCap, Trophy, Layout, Book, ExternalLink, Zap } from 'lucide-react';
import { SLIDES, PRAXIS_RESOURCES } from './constants';
import Slide from './components/Slide';
import Quiz from './components/Quiz';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});

  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuizComplete = (slideId: string, score: number) => {
    setQuizScores(prev => ({ ...prev, [slideId]: score }));
  };

  const currentSlide = SLIDES[currentIndex];
  const progress = ((currentIndex + 1) / SLIDES.length) * 100;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="min-h-screen text-slate-200 flex flex-col items-center justify-center p-4 md:p-12 bg-[#020617] overflow-x-hidden selection:bg-blue-500/30">
      {/* Immersive Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-900/20 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/20 rounded-full blur-[160px] animate-pulse [animation-delay:2s]" />
        <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-purple-900/10 rounded-full blur-[140px]" />
      </div>

      {/* Modern Progress Tracking */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-900 z-[60]">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "circOut" }}
        />
      </div>

      <main className="w-full relative z-10 flex flex-col items-center gap-12 py-10">
        <AnimatePresence mode="wait">
          <Slide key={currentSlide.id} slide={currentSlide}>
            {currentSlide.type === 'intro' && (
              <div className="mt-12 flex flex-col items-center gap-6">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(59,130,246,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextSlide}
                  className="group px-12 py-5 bg-white text-slate-950 text-xl font-black rounded-full transition-all flex items-center gap-4 shadow-2xl hover:bg-blue-50"
                >
                  ENTER THE PREP HUB <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-xs">Recommended for certified path teachers</p>
              </div>
            )}

            {currentSlide.type === 'quiz' && (
              <Quiz 
                category={currentSlide.category || 'Reading'} 
                onComplete={(score) => handleQuizComplete(currentSlide.id, score)} 
              />
            )}

            {currentSlide.type === 'resource' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                {PRAXIS_RESOURCES.map((res, i) => (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-slate-950/80 hover:bg-slate-900 border-2 border-slate-800 hover:border-blue-500/50 rounded-2xl transition-all group shadow-xl"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-500 font-bold uppercase tracking-tighter mb-1">Source {i + 1}</span>
                      <span className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{res.name}</span>
                    </div>
                    <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                  </motion.a>
                ))}
              </div>
            )}

            {currentSlide.type === 'conclusion' && (
              <div className="mt-12 text-center space-y-10">
                <div className="flex justify-center gap-8">
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}
                    className="p-8 bg-slate-950/80 border-2 border-amber-500/30 rounded-[2rem] shadow-2xl"
                  >
                    <Trophy className="w-20 h-20 text-amber-400 mx-auto mb-4" />
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Readiness Status</p>
                    <p className="text-4xl font-black text-white">QUALIFIED</p>
                  </motion.div>
                </div>
                <button 
                  onClick={() => setCurrentIndex(0)}
                  className="px-10 py-5 border-2 border-slate-700 hover:border-slate-400 rounded-full text-slate-300 transition-all font-black text-lg hover:bg-slate-800"
                >
                  REVIEW ALL MODULES
                </button>
              </div>
            )}
          </Slide>
        </AnimatePresence>

        {/* Global Navigation Controls */}
        <div className="flex items-center gap-10 bg-slate-900/50 backdrop-blur-xl p-3 px-8 rounded-full border border-slate-700/50 shadow-2xl">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`p-4 rounded-full transition-all ${currentIndex === 0 ? 'opacity-20 cursor-not-allowed text-slate-600' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
          >
            <ChevronLeft className="w-8 h-8" />
          </motion.button>
          
          <div className="flex flex-col items-center">
            <span className="text-[0.6rem] font-black text-slate-500 uppercase tracking-widest mb-1">Progress</span>
            <div className="text-xl font-black text-white font-mono tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} <span className="text-slate-600">/</span> {String(SLIDES.length).padStart(2, '0')}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            disabled={currentIndex === SLIDES.length - 1 || (currentSlide.type === 'quiz' && quizScores[currentSlide.id] === undefined)}
            className={`p-4 rounded-full transition-all ${
              (currentIndex === SLIDES.length - 1 || (currentSlide.type === 'quiz' && quizScores[currentSlide.id] === undefined)) 
              ? 'opacity-20 cursor-not-allowed text-slate-600' 
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/30'
            }`}
          >
            <ChevronRight className="w-8 h-8" />
          </motion.button>
        </div>
      </main>

      <footer className="fixed bottom-8 right-8 flex items-center gap-3 text-slate-500 text-xs font-black uppercase tracking-[0.3em] bg-black/20 px-6 py-3 rounded-full backdrop-blur">
        <GraduationCap className="w-5 h-5 text-blue-500" />
        <span>Professional Teacher's Suite v2.0</span>
      </footer>
    </div>
  );
};

export default App;
