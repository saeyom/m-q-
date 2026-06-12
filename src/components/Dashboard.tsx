/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { UserProgress, Question } from '../types';
import { QUESTIONS } from '../data/questions';
import {
  Trophy,
  Briefcase,
  Flame,
  Award,
  Sparkles,
  BookOpen,
  FolderOpen,
  Coins,
  ArrowRight,
  TrendingUp,
  RotateCcw,
  BookMarked
} from 'lucide-react';

interface DashboardProps {
  userName: string;
  progress: UserProgress;
  onSelectChapter: (chapter: '4.1' | '4.2' | '4.3' | 'mixed') => void;
  onOpenFormulas: () => void;
  onResetProgress: () => void;
}

export default function Dashboard({
  userName,
  progress,
  onSelectChapter,
  onOpenFormulas,
  onResetProgress
}: DashboardProps) {
  // Calculations
  const totalQuestions = QUESTIONS.length;
  const totalCompleted =
    progress.chapterProgress['4.1'].answeredCount +
    progress.chapterProgress['4.2'].answeredCount +
    progress.chapterProgress['4.3'].answeredCount;

  const percentage = Math.round((totalCompleted / totalQuestions) * 100);

  // Encouraging speech builder based on score
  const getMotivationalBanner = () => {
    if (totalCompleted === 0) {
      return 'محمد البطل، مستعد لوضع بصمة من ذهب اليوم؟ اختر محور المعركة الأول ودع ذكاءك يسجل الأرقام!';
    } else if (percentage < 30) {
      return 'بداية واعدة جداً يا محمد! خطوة تلو الأخرى تفصلك عن السيطرة التامة على القوائم المالية الأساسية والريادة!';
    } else if (percentage < 70) {
      return 'أداء استثنائي يا بطل! لقد استوعبت نسبة هامة من أدوات المحللين الماليين الكبار. واصل الصعود!';
    } else if (percentage < 100) {
      return 'أنت قاطرة بشرية من العزيمة يا محمد! تفصلك خطوات طفيفة عن اللقب والاستعداد الكامل لقمة التفوق!';
    } else {
      return 'لقد فعلتها يا محمد! هنيئاً للوطن والمستقبل بعقلية مالية فذة زاحرت كل الصعاب وتوجت في قمة التميز!';
    }
  };

  const menuItems = [
    {
      id: '4.1',
      titleAr: 'المرحلة الأولى: قائمة الدخل',
      titleEn: 'Chapter 4.1: The Income Statement',
      desc: 'دراسة هيكل المبيعات ومصروف الإهلاك والـ COGS وحساب مجمل الأرباح وصافي هوامش التشغيل الأساسية.',
      total: 25,
      type: '4.1' as const,
      color: 'from-sky-500/10 to-blue-600/10 border-sky-500/20 text-sky-400',
      progress: progress.chapterProgress['4.1'],
    },
    {
      id: '4.2',
      titleAr: 'المرحلة الثانية: الميزانية العمومية',
      titleEn: 'Chapter 4.2: The Balance Sheet',
      desc: 'استكشاف لقطة المركز المالي وأسرار معادلة الميزانية مع محاكاة السيولة السريعة ورأس المال العامل وتقييم المديونية.',
      total: 25,
      type: '4.2' as const,
      color: 'from-indigo-500/10 to-purple-600/10 border-indigo-500/20 text-indigo-400',
      progress: progress.chapterProgress['4.2'],
    },
    {
      id: '4.3',
      titleAr: 'المرحلة الثالثة: قائمة التدفقات النقدية',
      titleEn: 'Chapter 4.3: The Cash Flow Statement',
      desc: 'تتبع حركة السيولة النقدية والعمليات الفعلية عبر ثلاثة محاور أساسية بالتعديل وصيغ المقارنة بالطريقة غير المباشرة.',
      total: 25,
      type: '4.3' as const,
      color: 'from-emerald-500/10 to-teal-600/10 border-emerald-500/20 text-emerald-400',
      progress: progress.chapterProgress['4.3'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Background radial effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-100/40 blur-[130px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-100/30 blur-[130px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Navigation / Floating Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          {/* Quick buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={onOpenFormulas}
              className="bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-semibold text-blue-600 hover:text-blue-700 transition-all cursor-pointer flex items-center gap-2 shadow-sm"
              dir="rtl"
            >
              <Coins size={16} />
              <span>مكتبة القوانين المحاسبية</span>
            </button>

            <button
              onClick={onResetProgress}
              className="bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-red-500 transition-all cursor-pointer flex items-center gap-2 shadow-sm"
              title="إعادة تصفير نتائج الاختبارات والبدء من جديد"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* Title Address */}
          <div className="flex items-center gap-3 text-right" dir="rtl">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-700 p-3 rounded-2xl shadow-lg relative">
              <Trophy className="text-white animate-pulse" size={24} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl md:text-2xl font-black text-slate-900">
                  مستوى البطل: محمد العظيم
                </h2>
                <span className="text-[10px] font-bold bg-blue-50 border border-blue-200 text-blue-600 px-2.5 py-0.5 rounded-full select-none">
                  الريادي المالي الطموح
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">بوابة محمد المحاسبية للتميز والتفوق</p>
            </div>
          </div>
        </div>

        {/* Big Bento Stat Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Left: General XP Score Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-xl group-hover:scale-125 transition-transform" />
            <div className="flex justify-between items-center" dir="rtl">
              <span className="text-xs font-semibold text-slate-500">إجمالي نقاط طموح محمد (XP)</span>
              <div className="bg-amber-50 p-2 rounded-lg text-amber-600 border border-amber-100">
                <Sparkles size={16} />
              </div>
            </div>
            <div className="my-4 text-center w-full">
              <span className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {progress.totalExp}
              </span>
              <span className="text-xs text-slate-500 block mt-1 font-semibold">نقطة خبرة متراكمة</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between tracking-wide text-xs text-slate-500">
              <span className="flex items-center gap-1 font-semibold">
                <Flame className="text-orange-500" size={14} />
                <span>سلسلة أيام: {progress.currentStreak} بطل</span>
              </span>
              <span className="font-semibold">مستوى الماجستير</span>
            </div>
          </div>

          {/* Center: Beautiful Progress and Motivation Banner */}
          <div className="lg:col-span-3 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg shadow-blue-100/40 relative overflow-hidden text-white">
            <div className="absolute top-[-40px] left-[-40px] w-40 h-40 bg-white/5 rounded-full blur-2xl" />

            {/* Motivation statement */}
            <div className="text-right flex-1" dir="rtl">
              <div className="flex items-center gap-2 mb-2 text-blue-200">
                <Award size={18} />
                <span className="text-sm font-bold tracking-wider">رسالة اليوم التشجيعية</span>
              </div>
              <p className="text-white text-lg md:text-xl font-black leading-relaxed">
                {getMotivationalBanner()}
              </p>
              <p className="text-xs text-blue-100/90 mt-2 italic">
                "ثق بقدراتك يا محمد، فالقمة مهيأة فقط لمن يملك الجرأة ليسأل ويتعلم بثبات!"
              </p>
            </div>

            {/* Circular progress display */}
            <div className="relative flex flex-col items-center justify-center p-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl w-32 h-32 md:w-36 md:h-36 shrink-0 shadow-inner">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  strokeWidth="6"
                  stroke="rgba(255,255,255,0.15)"
                  fill="transparent"
                />
                {/* Progress Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  strokeWidth="6"
                  stroke="url(#progress-gradient)"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - percentage / 100)}`}
                  strokeLinecap="round"
                  fill="transparent"
                />
                <defs>
                  <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-white">{percentage}%</span>
                <span className="text-[10px] text-blue-100 font-bold">إنجاز كلي</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="flex justify-between items-center mb-6" dir="rtl">
          <div className="flex items-center gap-2">
            <BookMarked className="text-blue-600" size={20} />
            <h3 className="text-lg md:text-xl font-bold text-slate-900">اختر محور التحدي يا محمد:</h3>
          </div>
          <span className="text-xs text-slate-500 font-semibold">أجب واجتاز 75 سؤالاً محاسبياً</span>
        </div>

        {/* Chapters Grid Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => onSelectChapter(item.type)}
              className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm cursor-pointer hover:border-blue-500/50 hover:shadow-md hover:shadow-blue-50/50 transition-all select-none group text-right"
              dir="rtl"
            >
              <div>
                {/* Header of card */}
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600`}>
                    الكفاءة: {item.progress.completed ? ' مكتمل ' : ' جاري العمل '}
                  </span>
                  <div className={`p-2.5 rounded-xl bg-slate-50 border border-slate-100`}>
                    <FolderOpen size={20} className="text-blue-600 group-hover:animate-pulse" />
                  </div>
                </div>

                {/* Card Title & Desc */}
                <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {item.titleAr}
                </h4>
                <p className="text-xs font-mono text-slate-400 mb-3 block" dir="ltr">
                  {item.titleEn}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Progress bar info inside card */}
              <div className="border-t border-slate-100 pt-4 mt-auto">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-2">
                  <span className="font-semibold">تم التقدم: {item.progress.answeredCount} / {item.total} سؤال</span>
                  <span className="font-extrabold text-blue-600">الدرجة: {item.progress.score}</span>
                </div>
                {/* Progress bar background */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/40">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(item.progress.answeredCount / item.total) * 100}%` }}
                  />
                </div>

                {/* Action Indicator */}
                <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold justify-end mt-4 group-hover:translate-x-[-3px] transition-transform">
                  <span>ابدأ تحدي الفصل</span>
                  <ArrowRight size={14} className="transform rotate-180" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Master Comprehensive mixed Assessment card */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          onClick={() => onSelectChapter('mixed')}
          className="bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-950 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl cursor-pointer hover:border-emerald-500/30 transition-all text-right mt-6 overflow-hidden relative group"
          dir="rtl"
        >
          {/* Neon background effect */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform" />

          <div className="flex-1 relative z-10">
            <span className="inline-block text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
              مضمار الماجستير المزيج
            </span>
            <h4 className="text-xl md:text-2xl font-black text-white mb-2">الاختبار الشامل المزيج النهائي 🚀</h4>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              تحدَّ نفسك يا محمد بـ <span className="text-emerald-400 font-bold">25 سؤالاً عشوائياً</span> مأخوذة من جميع الفصول مجتمعة لتجربة بيئة الامتحان الحقيقية واختبار مستواك الشمولي قبل المحفل المهني الكبير!
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 group-hover:scale-105 transition-transform shrink-0 relative z-10">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-sm md:text-base px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg cursor-pointer border-0">
              <span>انطلق للتحدي الشامل</span>
              <span className="transform group-hover:translate-x-[-3px] transition-transform">←</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">يختبر سرعتك وتكاملك المعرفي</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
