/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, UserProgress } from './types';
import { QUESTIONS } from './data/questions';

import IntroScreen from './components/IntroScreen';
import Dashboard from './components/Dashboard';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import FormulaSheet from './components/FormulaSheet';

// Simple shuffle helper for mixed quizzes
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const LOCAL_STORAGE_KEY = 'mohammed_accounting_tracker_progress';

const initialProgress: UserProgress = {
  chapterProgress: {
    '4.1': { completed: false, score: 0, totalQuestions: 25, answeredCount: 0 },
    '4.2': { completed: false, score: 0, totalQuestions: 25, answeredCount: 0 },
    '4.3': { completed: false, score: 0, totalQuestions: 25, answeredCount: 0 },
  },
  totalExp: 0,
  currentStreak: 4, // Sweet baseline
  wrongAnswersList: [],
};

export default function App() {
  const [userName, setUserName] = React.useState<string>('محمد');
  const [step, setStep] = React.useState<'intro' | 'dashboard' | 'quiz' | 'result'>('intro');
  const [selectedChapter, setSelectedChapter] = React.useState<'4.1' | '4.2' | '4.3' | 'mixed'>('4.1');
  
  // Storage logic
  const [progress, setProgress] = React.useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading localStorage progress', e);
    }
    return initialProgress;
  });

  // Save changes locally
  React.useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Error saving localStorage progress', e);
    }
  }, [progress]);

  // Formula Sheet Drawer toggle
  const [isFormulaOpen, setIsFormulaOpen] = React.useState(false);

  // Core quiz state
  const [sessionQuestions, setSessionQuestions] = React.useState<Question[]>([]);
  const [sessionScore, setSessionScore] = React.useState(0);
  const [sessionAnswered, setSessionAnswered] = React.useState(0);
  const [sessionWrongAnswers, setSessionWrongAnswers] = React.useState<Array<{ questionId: string; selectedAnswer: string }>>([]);

  // Transition to quiz mode
  const handleSelectChapter = (chap: '4.1' | '4.2' | '4.3' | 'mixed') => {
    setSelectedChapter(chap);
    
    let filtered: Question[] = [];
    if (chap === 'mixed') {
      // 25 random questions from any chapter
      filtered = shuffleArray(QUESTIONS).slice(0, 25);
    } else {
      // 25 specific questions sorted by questNum
      filtered = QUESTIONS.filter(q => q.chapter === chap).sort((a, b) => a.questionNum - b.questionNum);
    }

    setSessionQuestions(filtered);
    setSessionScore(0);
    setSessionAnswered(0);
    setSessionWrongAnswers([]);
    setStep('quiz');
  };

  const handleStartApp = (nameStr: string) => {
    setUserName(nameStr);
    setStep('dashboard');
  };

  // Grading step
  const handleGradeQuiz = (
    finalScore: number,
    answeredCount: number,
    wrongList: Array<{ questionId: string; selectedAnswer: string }>
  ) => {
    setSessionScore(finalScore);
    setSessionAnswered(answeredCount);
    setSessionWrongAnswers(wrongList);

    // Update global progress state
    setProgress(prev => {
      const updated = { ...prev };
      
      // Compute XP points: +15 XP for every correct answer, +100 bonus milestone for completeness!
      const correctAdded = finalScore - (selectedChapter !== 'mixed' ? prev.chapterProgress[selectedChapter].score : 0);
      let expBonus = Math.max(0, correctAdded * 15);

      if (selectedChapter !== 'mixed') {
        const wasCompleted = prev.chapterProgress[selectedChapter].completed;
        const isNowCompleted = answeredCount === prev.chapterProgress[selectedChapter].totalQuestions;

        updated.chapterProgress[selectedChapter] = {
          completed: isNowCompleted || wasCompleted,
          score: Math.max(prev.chapterProgress[selectedChapter].score, finalScore),
          totalQuestions: prev.chapterProgress[selectedChapter].totalQuestions,
          answeredCount: Math.max(prev.chapterProgress[selectedChapter].answeredCount, answeredCount)
        };

        if (isNowCompleted && !wasCompleted) {
          expBonus += 150; // completeness bonus!
        }
      } else {
        // mixed comprehensive practice gives flat 100 extra XP as premium task
        expBonus += 100;
      }

      updated.totalExp = prev.totalExp + expBonus;
      updated.currentStreak = prev.currentStreak + 1; // streak keeps heating up!

      return updated;
    });

    setStep('result');
  };

  // Retry logic
  const handleRetryCurrentChapter = () => {
    handleSelectChapter(selectedChapter);
  };

  // Reset Progress entirely
  const handleResetProgress = () => {
    if (window.confirm('هل أنت متأكد يا محمد أنك تريد إعادة تصفير تقدمك بالكامل في الاختبار والبدء من جديد؟ الإنجازات المحقة ستُمحى.')) {
      setProgress(initialProgress);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 selection:bg-blue-600 selection:text-white">
      {/* Container holding layout with page change transitions */}
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <IntroScreen onStart={handleStartApp} />
          </motion.div>
        )}

        {step === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <Dashboard
              userName={userName}
              progress={progress}
              onSelectChapter={handleSelectChapter}
              onOpenFormulas={() => setIsFormulaOpen(true)}
              onResetProgress={handleResetProgress}
            />
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25 }}
          >
            <QuizScreen
              userName={userName}
              chapter={selectedChapter}
              questionsList={sessionQuestions}
              onFinishChapter={handleGradeQuiz}
              onBackToDashboard={() => setStep('dashboard')}
              onOpenFormulas={() => setIsFormulaOpen(true)}
            />
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.25 }}
          >
            <ResultScreen
              userName={userName}
              chapter={selectedChapter}
              score={sessionScore}
              totalQuestions={sessionAnswered}
              wrongAnswersList={sessionWrongAnswers}
              onBackToDashboard={() => setStep('dashboard')}
              onRetry={handleRetryCurrentChapter}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Global Utility Formula Lookup Drawer Component */}
      <FormulaSheet isOpen={isFormulaOpen} onClose={() => setIsFormulaOpen(false)} />
    </div>
  );
}
