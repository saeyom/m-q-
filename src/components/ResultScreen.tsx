/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Trophy, RotateCcw, Share2, ClipboardCheck, ArrowRight, Printer, Star, HelpCircle } from 'lucide-react';
import { Question } from '../types';
import { QUESTIONS } from '../data/questions';

interface ResultScreenProps {
  userName: string;
  chapter: '4.1' | '4.2' | '4.3' | 'mixed';
  score: number;
  totalQuestions: number;
  wrongAnswersList: Array<{ questionId: string; selectedAnswer: string }>;
  onBackToDashboard: () => void;
  onRetry: () => void;
}

export default function ResultScreen({
  userName,
  chapter,
  score,
  totalQuestions,
  wrongAnswersList,
  onBackToDashboard,
  onRetry
}: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  // Encouragements
  const getBannerTitle = () => {
    if (percentage >= 90) return `برق التميز والعبقرية اللامعة! 🌟`;
    if (percentage >= 75) return `أداء رائع جداً ومستقبل واعد! ✨`;
    if (percentage >= 50) return `جهد رائع وتقدم ثابت نحو العلا! 🎯`;
    return `محاولة مباركة وفرصة ذهبية للتألق! 🌱`;
  };

  const getAchievementDesc = () => {
    if (percentage >= 90) {
      return `أثبتَّ يا محمد بعمل ملموس أن طموحك حقيقة صلبة! لقد قهرت هذا الفصل وأثبت للجميع دقة عقليتك وحكمتك المحاسبية. رياديو الغد يُصنعون من طينة التزامك الفذ!`;
    }
    if (percentage >= 75) {
      return `أداء فاخر يعكس قضاءك وقتاً ثميناً في المراجعة والدراسة. واصل ثقل قدراتك يا محمد فالقمة بانتظار بطل فذ بروحك المثيرة للإعجاب!`;
    }
    if (percentage >= 50) {
      return `أحسنت يا محمد! لقد تمكنت من السيطرة على معظم تفاصيل وصيغ الفصل. استمر في المراجعة ومحاورة المفاهيم لتتقن الباقي قريباً!`;
    }
    return `نحن فخورون بشجاعتك ومحاولتك يا محمد! فالمعرفة تكتسب بجرأة السؤال وملاحظة مكامن الصواب والخطأ. راجع النقاط وحاول فوراً لتحطم الأرقام!`;
  };

  // Printable Custom Certification view
  const [showCertificate, setShowCertificate] = React.useState(false);

  // Find detailed incorrect questions
  const detailedWrongQuestions = wrongAnswersList.map(item => {
    const q = QUESTIONS.find(elem => elem.id === item.questionId);
    return q ? { ...q, selectedAnswer: item.selectedAnswer } : null;
  }).filter(Boolean) as Array<Question & { selectedAnswer: string }>;

  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-20%] w-[50vw] h-[50vw] rounded-full bg-blue-100/40 blur-[130px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[50vw] h-[50vw] rounded-full bg-indigo-100/30 blur-[130px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* SCORE SUMMARY CARD */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl shadow-blue-100/30 relative mb-8 text-center" dir="rtl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-6">
            <Trophy size={14} className="animate-bounce" />
            <span>تم الانتهاء بنجاح وحفظ النتائج</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            اسم البطل: {userName}
          </h1>
          <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 bg-clip-text text-transparent mb-6">
            {getBannerTitle()}
          </h2>

          {/* Large circular metric */}
          <div className="relative flex flex-col items-center justify-center p-3 mx-auto bg-slate-50 border border-slate-200 rounded-full w-40 h-40 shadow-inner mb-6">
            <span className="text-4xl md:text-5xl font-black text-emerald-600">{percentage}%</span>
            <span className="text-xs text-slate-500 font-bold mt-1">الرصيد المحقق</span>
            <span className="text-[10px] text-slate-400 font-bold block mt-0.5">({score} من {totalQuestions} سؤال)</span>
          </div>

          <p className="text-slate-600 text-sm md:text-base max-w-2xl leading-relaxed mx-auto mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            {getAchievementDesc()}
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <button
              onClick={() => setShowCertificate(true)}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 group shadow-lg border-0"
            >
              <Award size={18} className="text-slate-950" />
              <span>عرض شهادة الإنجاز والتفوق لـ محمد 🎓</span>
            </button>

            <button
              onClick={onRetry}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-sm"
            >
              <RotateCcw size={16} />
              <span>إعادة تحدي الفصل</span>
            </button>

            <button
              onClick={onBackToDashboard}
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 border-0 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-md shadow-blue-100"
            >
              <span>العودة للوحة الفصول</span>
              <ArrowRight size={16} className="transform rotate-180" />
            </button>
          </div>
        </div>

        {/* STUDY NOTE / STRENGTHS AND WEAKNESSES CHIPS */}
        {detailedWrongQuestions.length > 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm relative mb-8" dir="rtl">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <ClipboardCheck className="text-indigo-600 animate-pulse" size={20} />
              <h3 className="text-lg font-bold text-slate-900">صيدلية المعرفة لـ محمد: مراجعة الأسئلة لتنمية الذكاء</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-6 font-semibold">
              تم رصد بعض الأسئلة التي تعثرت بها يا محمد البطل. قمنا بتلخيص الأسباب والتحليل المباشر لها هنا لتستوعبها وتتحول إلى مصدر قوة لك!
            </p>

            <div className="space-y-4">
              {detailedWrongQuestions.map((q, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-right">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">
                      السؤال {q.questionNum} • {q.conceptArabic}
                    </span>
                    <span className="text-[10px] text-rose-600 font-bold bg-rose-50 border border-rose-100 px-2.5 py-0.5 rounded-md">
                      إجابتك: {q.selectedAnswer}
                    </span>
                  </div>
                  <h4 className="text-slate-800 text-sm font-bold mb-2 text-left" dir="ltr">
                    {q.questionText}
                  </h4>
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-150 p-3 rounded-xl mt-3 text-xs leading-relaxed">
                    <p className="font-extrabold text-emerald-700">💡 الجواب الصحيح ({q.correctAnswer}): {q.options[q.correctAnswer]}</p>
                    <p className="text-slate-600 mt-1">{q.arabicExplanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100 border border-emerald-200 rounded-3xl p-8 text-center relative overflow-hidden" dir="rtl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-xl animate-pulse" />
            <span className="text-5xl text-amber-400 block mb-3">👑👑👑</span>
            <h3 className="text-xl font-bold text-emerald-800 mb-2">علامة مئوية مثالية لمحمد!</h3>
            <p className="text-sm text-emerald-700 max-w-md mx-auto leading-relaxed font-semibold">
              ذهل مالي وذكاء فريد! لم تخطئ في أي سؤال هذا الفصل! إنجاز محاسبي مذهل يسجل في صحيفة التاريخ المليء بالنجاحات لمحمد!
            </p>
          </div>
        )}

      </div>

      {/* DETAILED DRILLDOWN PRINTABLE CERTIFICATE VIEW */}
      <AnimatePresence>
        {showCertificate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 font-sans backdrop-blur-md overflow-y-auto select-none print:p-0 print:m-0 print:bg-white print:text-black">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-3xl w-full bg-slate-900 border-4 border-amber-500/40 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden text-center print:border-black print:rounded-none print:shadow-none print:bg-white print:text-black print:p-8"
              dir="rtl"
            >
              {/* Background watermark badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-amber-500/5 flex items-center justify-center text-slate-500 text-[100px] pointer-events-none select-none uppercase font-black print:hidden">
                ★
              </div>

              {/* Certificate content */}
              <div className="relative z-10 space-y-6">
                <div className="flex justify-center mb-2">
                  <div className="bg-amber-500/15 p-4 rounded-full border border-amber-500/30">
                    <Award size={48} className="text-amber-400" />
                  </div>
                </div>

                <span className="text-[11px] uppercase tracking-widest font-extrabold text-amber-400 block">
                  شهادة غلبت التميز بامتياز
                </span>

                <h2 className="text-3xl md:text-5xl font-black text-white mt-1">
                  وثيقة التفوق المالي والاستحقاق رياضي
                </h2>

                <p className="text-slate-400 text-sm italic max-w-lg mx-auto leading-relaxed">
                  "تُمنح هذه الشهادة المعتمدة من منصة طموح والريادة للرواد المحاسبيين الأبطال لمستقبل زاهر وتنمية وطنية مباركة"
                </p>

                <div className="my-8">
                  <span className="text-slate-500 text-xs block">تشهيداً واعترافاً بأن البطل الأسمى:</span>
                  <h3 className="text-2xl md:text-4xl font-extrabold text-white bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-200 bg-clip-text text-transparent my-2 py-1">
                    {userName}
                  </h3>
                  <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
                    قد اجتاز بنجاح وبكفاءة عالية محاور <span className="text-emerald-400 font-bold">{chapter === 'mixed' ? 'الاختلاف والتحدي الشامل' : 'الفصل المخصص'}</span> من سلسلة المحاسبة المالية المرموقة، وحصل على نسبة تدقيق متميزة وقدرها <span className="text-emerald-400 font-extrabold font-mono text-xl">{percentage}%</span>، مما يثبت عقلية فذة وقدرة غير مسبوقة للتعليم والابتكار المالي!
                  </p>
                </div>

                {/* Simulated signature blocks */}
                <div className="grid grid-cols-2 gap-8 max-w-md mx-auto border-t border-slate-800 pt-6 mt-8">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase tracking-wide">جهة التقييم الرقمي</span>
                    <span className="text-xs font-bold text-slate-300 block mt-1 font-mono">Accounting-Engine V4.1</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase tracking-wide">الداعم والرافق الأبدي لمحمد</span>
                    <span className="text-xs font-bold text-emerald-400 block mt-1">عائلة طموح والريادة</span>
                  </div>
                </div>

                {/* Footer and interactive print */}
                <div className="flex justify-center gap-4 mt-8 pt-4 border-t border-slate-800/60 print:hidden">
                  <button
                    onClick={printCertificate}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Printer size={14} />
                    <span>طباعة وثيقة التفوق</span>
                  </button>
                  <button
                    onClick={() => setShowCertificate(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>إغلاق الوثيقة والرجوع</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
