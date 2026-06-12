/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import {
  ArrowLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Award,
  Sparkles,
  Bookmark,
  ChevronLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Calculator,
  Compass
} from 'lucide-react';

interface QuizScreenProps {
  userName: string;
  chapter: '4.1' | '4.2' | '4.3' | 'mixed';
  questionsList: Question[];
  onFinishChapter: (score: number, answeredCount: number, wrongAnswers: Array<{ questionId: string; selectedAnswer: string }>) => void;
  onBackToDashboard: () => void;
  onOpenFormulas: () => void;
}

export default function QuizScreen({
  userName,
  chapter,
  questionsList,
  onFinishChapter,
  onBackToDashboard,
  onOpenFormulas
}: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);
  const [showHint, setShowHint] = React.useState(false);

  // Score stats for this session
  const [score, setScore] = React.useState(0);
  const [wrongAnswers, setWrongAnswers] = React.useState<Array<{ questionId: string; selectedAnswer: string }>>([]);
  const [consecutiveCorrect, setConsecutiveCorrect] = React.useState(0);

  // Encourages phrases when correct/incorrect
  const correctEncouragements = [
    'مذهل يا محمد! إجابة دقيقة تدل على ذكائك ورقيك المالي! ⭐',
    'أحسنت يا محمد البطل! كل إجابة صحيحة هي خطوة عملاقة نحو قمة ريادة الأعمال!',
    'رائع وجريء كما نعهدك دائماً! استمر في اكتساح الاختبار! 🚀',
    'ذكاء فذ وتحليل مالي ممتاز! هذه الإجابة تدل على دقة بالغة يا محمد!',
    'ممتاز يا محمد! أنت تضع الآن أساسات صلبة للمستقبل المالي المرموق! 👑'
  ];

  const incorrectEncouragements = [
    'محاولة جيدة وشجاعة يا محمد! تذكر أن الفشل هو مجرد عتبة التعلم والفهم العميق!',
    'خطأ عابر لا يقلل من عزيمتك يا محمد البطل! اقرأ التوضيح أدناه لتكسب مهارة جديدة! 💎',
    'هذه فرصة ذهبية للتعلم يا محمد. المحاسبون العظماء يتعلمون من التفاصيل والتحليلات العميقة!',
    'المحاولة في حد ذاتها تميز وفخر كبير! تذكر هذا السؤال جيداً فهو سلاحك القادم!',
    'خطوة مباركة لمحب المعرفة وطالب العلياء. واصل المحاولة لترويض لغة الأرقام!'
  ];

  const randomEncouragement = React.useMemo(() => {
    return {
      correct: correctEncouragements[Math.floor(Math.random() * correctEncouragements.length)],
      incorrect: incorrectEncouragements[Math.floor(Math.random() * incorrectEncouragements.length)]
    };
  }, [currentIndex]); // recalculates only when moving to next question

  const currentQuestion = questionsList[currentIndex];

  const getChapterTitle = () => {
    if (chapter === '4.1') return 'قائمة الدخل • الفصل 4.1';
    if (chapter === '4.2') return 'الميزانية العمومية • الفصل 4.2';
    if (chapter === '4.3') return 'قائمة التدفقات النقدية • الفصل 4.3';
    return 'المضمار الشامل المزيج النهائي';
  };

  const currentCorrectAnswer = currentQuestion?.correctAnswer;

  const handleOptionClick = (option: 'A' | 'B' | 'C' | 'D') => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === currentCorrectAnswer) {
      setScore(prev => prev + 1);
      setConsecutiveCorrect(prev => prev + 1);
    } else {
      setConsecutiveCorrect(0);
      setWrongAnswers(prev => [...prev, { questionId: currentQuestion.id, selectedAnswer: option }]);
    }
  };

  const handleNext = () => {
    if (currentIndex < questionsList.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      // finish chapter
      onFinishChapter(score, questionsList.length, wrongAnswers);
    }
  };

  const progressPercentage = Math.round(((currentIndex + 1) / questionsList.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Background elements */}
      <div className="absolute top-[-20%] left-[-20%] w-[50vw] h-[50vw] rounded-full bg-blue-100/40 blur-[130px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[50vw] h-[50vw] rounded-full bg-indigo-100/30 blur-[130px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Navigation bar Header */}
        <div className="flex justify-between items-center mb-6 bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2 rounded-xl transition-all cursor-pointer border-0"
          >
            <ChevronLeft size={16} />
            <span>العودة للرئيسية</span>
          </button>

          <div className="text-right" dir="rtl">
            <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full select-none">
              {getChapterTitle()}
            </span>
            <h4 className="text-sm font-bold text-slate-800 mt-1">السؤال {currentIndex + 1} من {questionsList.length}</h4>
          </div>
        </div>

        {/* Progress bar info */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5" dir="rtl">
            <span className="font-semibold">معدل التقدم بالفصل: {progressPercentage}%</span>
            <span className="font-bold text-slate-700">عدد الإجابات الصحيحة: {score} بطل</span>
          </div>
          <div className="w-full h-2 bg-slate-150 border border-slate-200/40 rounded-full overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Floating Streak Multiplier banner */}
        {consecutiveCorrect >= 3 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center justify-between"
            dir="rtl"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-black animate-bounce text-base">
                🔥
              </span>
              <div>
                <h5 className="text-amber-800 font-bold text-sm">سلسلة انتصارات خارقة لمحمد!</h5>
                <p className="text-[11px] text-amber-700 font-semibold">لقد أجبت {consecutiveCorrect} أسئلة متتالية بشكل صحيح! مستواك عبقري!</p>
              </div>
            </div>
            <div className="bg-amber-100 text-amber-800 font-mono text-xs px-2.5 py-1 rounded-lg border border-amber-200 font-bold">
              مضاعف XP النشط
            </div>
          </motion.div>
        )}

        {/* MAIN QUESTION CARD */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl shadow-blue-100/30 relative mb-6">
          {/* Question Arabic concept banner */}
          <div className="flex flex-wrap justify-between items-center gap-2 mb-4 pb-4 border-b border-slate-100 text-right" dir="rtl">
            <div className="flex items-center gap-2">
              <Compass className="text-blue-600" size={16} />
              <span className="text-xs font-bold text-blue-600 tracking-wider">
                مفهوم السؤال: {currentQuestion.conceptArabic}
              </span>
            </div>

            <button
              onClick={onOpenFormulas}
              className="text-[10px] text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
            >
              <Calculator size={12} />
              <span>مراجعة القوانين</span>
            </button>
          </div>

          {/* Question Text in English */}
          <div className="mb-8">
            <h3 className="text-lg md:text-xl lg:text-2xl font-black text-slate-900 leading-relaxed text-left" dir="ltr">
              Q{currentIndex + 1}. {currentQuestion.questionText}
            </h3>
          </div>

          {/* Option elements list */}
          <div className="space-y-4 mb-6" dir="ltr">
            {(['A', 'B', 'C', 'D'] as const).map((opt) => {
              const optionText = currentQuestion.options[opt];
              const isSelected = selectedOption === opt;
              const isCorrectOpt = currentCorrectAnswer === opt;

              // Styling conditions
              let styleClass = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-350';

              if (isAnswered) {
                if (isCorrectOpt) {
                  styleClass = 'bg-emerald-50 border-emerald-400 text-emerald-800 shadow-sm shadow-emerald-50';
                } else if (isSelected) {
                  styleClass = 'bg-rose-50 border-rose-400 text-rose-800';
                } else {
                  styleClass = 'bg-slate-50 border-slate-100 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 md:p-5 rounded-2xl border text-sm md:text-base font-semibold transition-all duration-200 cursor-pointer flex items-start gap-3 justify-between ${styleClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 text-xs font-bold leading-none ${
                      isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {opt}
                    </span>
                    <span className="leading-relaxed mt-0.5">{optionText}</span>
                  </div>

                  {isAnswered && isCorrectOpt && (
                    <span className="text-emerald-700 shrink-0 font-extrabold text-xs bg-emerald-100 px-2.5 py-1 rounded-md">✓ الإجابة الصحيحة</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Smart Hint Button */}
          {!isAnswered && (
            <div className="text-right">
              <button
                onClick={() => setShowHint(prev => !prev)}
                className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3.5 py-2 rounded-xl border border-indigo-100/60 transition-colors cursor-pointer font-bold border-0"
                dir="rtl"
              >
                <Lightbulb size={14} className="text-indigo-600" />
                <span>أرشدني يا تلميح ذكي لمحمد...</span>
              </button>

              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-xs text-slate-600 leading-relaxed text-right overflow-hidden shadow-inner"
                    dir="rtl"
                  >
                    💡 <span className="font-bold text-slate-800">تلميح لمساعدة محمد البطل:</span> {currentQuestion.arabicExplanation.split(' ').slice(0, 10).join(' ')}... ركز على معادلة حساب {currentQuestion.conceptArabic}!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* DETAILED RESULTS & ENCOURAGEMENT CARD */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`mt-6 p-5 rounded-2xl border ${
                  selectedOption === currentCorrectAnswer
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-rose-50/70 border-rose-300'
                } text-right`}
                dir="rtl"
              >
                {/* Encouragement message addressing Mohammed */}
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5 shrink-0">
                    {selectedOption === currentCorrectAnswer ? '🏆' : '💡'}
                  </span>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {selectedOption === currentCorrectAnswer ? 'عمل رائع ومثالي!' : 'خطوة ممتازة نحو الصواب!'}
                    </h4>
                    <p className={`text-sm mt-1 mb-3 font-extrabold ${
                      selectedOption === currentCorrectAnswer ? 'text-emerald-700' : 'text-rose-700'
                    }`}>
                      {selectedOption === currentCorrectAnswer ? randomEncouragement.correct : randomEncouragement.incorrect}
                    </p>
                  </div>
                </div>

                {/* Explanation text */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                  <h5 className="font-bold text-slate-700 mb-1">التحليل العلمي المحاسبي للسؤال:</h5>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {currentQuestion.arabicExplanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Footer Navigation Inside Card */}
          {isAnswered && (
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleNext}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-sm px-6 py-4 rounded-xl transition-all cursor-pointer flex items-center gap-2 group shadow-md shadow-blue-100 border-0"
                dir="rtl"
              >
                <span>{currentIndex < questionsList.length - 1 ? 'السؤال التالي والمواصلة' : 'إنهاء الاختبار وحفظ النتائج'}</span>
                <ChevronRight size={16} className="transform rotate-180 group-hover:translate-x-[-3px] transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
