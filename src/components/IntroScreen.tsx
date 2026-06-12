/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Trophy, Compass, ArrowLeft, Heart } from 'lucide-react';

interface IntroScreenProps {
  onStart: (name: string) => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [userName, setUserName] = React.useState('محمد');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 85 } },
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Background Decorative Rings */}
      <div className="absolute top-[-20%] left-[-20%] w-[60vw] h-[60vw] rounded-full bg-blue-100/40 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-1%] w-[55vw] h-[55vw] rounded-full bg-indigo-100/30 blur-[140px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl w-full bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl shadow-blue-100/30 relative z-10 text-center"
      >


        {/* Dynamic Greeting Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-3xl md:text-5xl font-black tracking-tight mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 bg-clip-text text-transparent leading-tight"
        >
          مرحباً بالبطل ذو الطموح العظيم، {userName}!
        </motion.h1>

        {/* Motivational Letter */}
        <motion.div
          variants={itemVariants}
          className="text-slate-600 space-y-4 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-8 text-right bg-slate-50 p-6 rounded-2xl border border-slate-200"
          dir="rtl"
        >
          <p className="font-extrabold text-xl text-blue-600 mb-2">
            عزيزي محمد، يا صانع المستقبل المالي اللامع.. ✨
          </p>
          <p>
            المحاسبة ليست مجرد أرقام تُسجل بحسابات جافة، بل هي <span className="text-slate-950 font-extrabold underline decoration-blue-500 decoration-2">لغة المال والقدرة على التحكم في مصائر كبرى الشركات والمشاريع الريادية</span>. إن إرادتك لفهم أسس التقارير والتحليلات المالية تعكس عقلية استثنائية وطموحاً لا تحده سماء.
          </p>
          <p>
            هذه المنصة صُممت خصيصاً لأجلك، لترافقك خطوة بخطوة في اختبار تفاعلي ممتع ومشوق يضم <span className="text-indigo-600 font-extrabold">75 سؤالاً من الطراز الذهبي</span> موزعاً بين قائمة الدخل، والميزانية، والتدفقات النقدية.
          </p>
          <p className="text-xs text-slate-500 italic border-r-2 border-slate-200 pr-3">
            "الأخطاء هنا هي مجرد فرصة للإتقان، وسند حركتك للأعلى. نحن فخورون بك وبكل دقيقة تقضيها لبناء غدك المشرق."
          </p>
        </motion.div>

        {/* User Name Input/Preset */}
        <motion.div variants={itemVariants} className="max-w-md mx-auto mb-8 bg-slate-50 p-5 rounded-2xl border border-slate-200">
          <label className="block text-right text-slate-700 font-bold text-sm mb-2" dir="rtl">
            تأكيد الاسم اللامع لإصدار شهادة التفوق:
          </label>
          <div className="relative">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="اكتب اسمك المفصل هنا..."
              className="w-full bg-white border border-slate-300 text-slate-800 rounded-xl px-4 py-3 text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold transition-all"
            />
          </div>
        </motion.div>

        {/* Visual Bento Feature list */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-right" dir="rtl">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex gap-3 items-start">
            <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600 mt-1">
              <BookOpen size={20} />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">3 فصول شاملة</h4>
              <p className="text-xs text-slate-500 mt-1">من أساسيات الميزانية إلى غوامض قوائم التدفقات النقدية.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex gap-3 items-start">
            <div className="bg-amber-50 p-2.5 rounded-lg text-amber-600 mt-1">
              <Compass size={20} />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">تلميحات ذكية</h4>
              <p className="text-xs text-slate-500 mt-1">بوابتك لرؤية المفاهيم باللغة العربية قبل الإجابة.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex gap-3 items-start">
            <div className="bg-emerald-50 p-2.5 rounded-lg text-emerald-400 mt-1">
              <Trophy size={20} />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">أوسمة ومستويات</h4>
              <p className="text-xs text-slate-500 mt-1">احصد النقاط والشهادات لتبرز تفوقك المالي الباهر.</p>
            </div>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => onStart(userName)}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg shadow-blue-100 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 group border-0"
          >
            <span>انطلق الآن بقوة العزيمة والطموح</span>
            <span className="transform group-hover:translate-x-[-4px] transition-transform">←</span>
          </button>
        </motion.div>

        {/* Footer */}
        <motion.p variants={itemVariants} className="text-xs text-slate-400 mt-8 flex items-center justify-center gap-1">
          <span>صُمم بكل طموح لدعم البطل محمد ليكون في ريادة التميز المالي</span>
          <Heart size={10} className="text-rose-500 fill-rose-500" />
        </motion.p>
      </motion.div>
    </div>
  );
}
