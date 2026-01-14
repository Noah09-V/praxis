
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent, SlideType } from '../types';
import { CheckCircle2, BookOpen, PenTool, ExternalLink, ArrowRight, Award, AlertTriangle, Zap, Target, BookMarked } from 'lucide-react';

interface SlideProps {
  slide: SlideContent;
  children?: React.ReactNode;
}

const Slide: React.FC<SlideProps> = ({ slide, children }) => {
  const getCategoryStyles = () => {
    switch (slide.category) {
      case 'Reading': return { icon: <BookOpen className="w-10 h-10" />, color: 'text-blue-400', bg: 'from-blue-600/20', border: 'border-blue-500/30' };
      case 'Writing': return { icon: <PenTool className="w-10 h-10" />, color: 'text-emerald-400', bg: 'from-emerald-600/20', border: 'border-emerald-500/30' };
      default: return { icon: <Award className="w-10 h-10" />, color: 'text-amber-400', bg: 'from-amber-600/20', border: 'border-amber-500/30' };
    }
  };

  const styles = getCategoryStyles();

  // Extract step number if title contains "Step X"
  const stepMatch = slide.title.match(/Step (\d+)/i);
  const stepNumber = stepMatch ? stepMatch[1] : null;

  const variants = {
    initial: { opacity: 0, y: 20, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.98 }
  };

  return (
    <motion.div
      key={slide.id}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      className={`w-full max-w-5xl mx-auto min-h-[600px] flex flex-col bg-slate-900/80 backdrop-blur-2xl rounded-[2.5rem] border-2 ${styles.border} p-8 md:p-14 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden`}
    >
      {/* Decorative gradient background */}
      <div className={`absolute top-0 left-0 w-full h-64 bg-gradient-to-b ${styles.bg} to-transparent opacity-30 pointer-events-none`} />

      <div className={`absolute top-0 right-0 p-10 opacity-30 ${styles.color}`}>
        {styles.icon}
      </div>

      <header className="mb-10 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className={`px-4 py-1.5 text-xs font-black tracking-[0.2em] uppercase rounded-full bg-slate-800 ${styles.color} border-2 border-slate-700/50 flex items-center gap-2`}>
              <Zap className="w-3 h-3" /> {slide.category || 'EXAM MODULE'}
            </span>
          </div>
          {stepNumber && (
            <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/10">
              <span className="text-white/40 text-[0.6rem] font-black uppercase tracking-widest">Phase</span>
              <span className="text-white font-black text-lg">{stepNumber}</span>
            </div>
          )}
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter leading-none mb-6">
          {slide.title}
        </h1>
        <div className={`h-1.5 w-32 rounded-full bg-gradient-to-r from-white via-white/50 to-transparent opacity-50`} />
      </header>

      <div className="flex-1 relative z-10">
        {slide.content && (
          <div className="flex gap-4 mb-10">
             <div className="mt-1.5"><BookMarked className={`w-6 h-6 ${styles.color}`} /></div>
             <p className="text-2xl text-slate-200 leading-relaxed font-medium">
               {slide.content}
             </p>
          </div>
        )}

        {slide.points && (
          <div className="grid gap-6">
            {slide.points.map((point, idx) => {
              const isTrap = point.toLowerCase().includes('trap') || point.toLowerCase().includes('error');
              const isAction = point.toLowerCase().includes('step') || point.toLowerCase().includes('identify') || point.toLowerCase().includes('rule');
              
              return (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  key={idx}
                  className={`flex items-start gap-5 p-6 rounded-2xl bg-white/5 border-l-4 ${
                    isTrap ? 'border-amber-500' : isAction ? 'border-emerald-500' : 'border-blue-500'
                  } hover:bg-white/10 transition-all group cursor-default shadow-lg`}
                >
                  <div className={`mt-1 p-2 rounded-xl ${
                    isTrap ? 'bg-amber-500/20 text-amber-400' : isAction ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                  } group-hover:scale-110 transition-transform`}>
                    {isTrap ? <AlertTriangle className="w-6 h-6" /> : isAction ? <Target className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                  </div>
                  <span className="text-slate-100 text-xl font-medium leading-normal">{point}</span>
                </motion.div>
              );
            })}
          </div>
        )}

        {children}
      </div>
    </motion.div>
  );
};

export default Slide;
