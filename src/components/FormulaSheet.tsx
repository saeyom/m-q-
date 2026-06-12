/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, HelpCircle, Sigma, X, Calculator, ArrowRightLeft } from 'lucide-react';

interface FormulaSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FormulaSheet({ isOpen, onClose }: FormulaSheetProps) {
  const formulas = [
    {
      titleAr: 'مجمل الربح',
      titleEn: 'Gross Profit',
      formula: 'Net Sales − Cost of Goods Sold (COGS)',
      descAr: 'المبيعات المتبقية بعد طرح التكاليف المباشرة لإنتاج أو شراء البضاعة المباعة.',
      category: '4.1',
    },
    {
      titleAr: 'الدخل التشغيلي (EBIT)',
      titleEn: 'Operating Income',
      formula: 'Gross Profit − Operating Expenses (SG&A)',
      descAr: 'الأرباح قبل الفوائد والضرائب الناتجة عن الأنشطة التشغيلية التشغيلية الأساسية.',
      category: '4.1',
    },
    {
      titleAr: 'معادلة الميزانية العمومية',
      titleEn: 'The Accounting Equation',
      formula: 'Assets = Liabilities + Shareholders\' Equity',
      descAr: 'المبدأ الذي تقوم عليه الميزانية العمومية؛ الأصول تساوي دائماً الالتزامات مضافاً إليها حقوق الملكية.',
      category: '4.2',
    },
    {
      titleAr: 'رأس المال العامل',
      titleEn: 'Working Capital',
      formula: 'Current Assets − Current Liabilities',
      descAr: 'يقيس السيولة قصيرة الأجل للشركة وقدرتها على تمويل عملياتها اليومية والتزاماتها المستحقة خلال سنة.',
      category: '4.2',
    },
    {
      titleAr: 'نسبة التداول',
      titleEn: 'Current Ratio',
      formula: 'Current Assets ÷ Current Liabilities',
      descAr: 'مؤشر سيولة يقيس مدى تغطية الأصول المتداولة سريعة الدوران للالتزامات المستحقة قريباً.',
      category: '4.2',
    },
    {
      titleAr: 'نسبة السيولة السريعة',
      titleEn: 'Quick Ratio (Acid-Test)',
      formula: '(Cash + Accounts Receivable) ÷ Current Liabilities',
      descAr: 'يقيس السيولة الفورية العالية كونه يستبعد المخزون الصعب والبطيء التحول لكاش.',
      category: '4.2',
    },
    {
      titleAr: 'نسبة الدين إلى حقوق الملكية',
      titleEn: 'Debt-to-Equity Ratio',
      formula: 'Total Liabilities ÷ Total Equity',
      descAr: 'كفاءة قياس الرافعة المالية ونسبة الاعتماد على الديون الخارجية مقابل أموال الملاك.',
      category: '4.2',
    },
    {
      titleAr: 'التدفق النقدي الحر',
      titleEn: 'Free Cash Flow (FCF)',
      formula: 'Operating Cash Flow − Capital Expenditures (CapEx)',
      descAr: 'النقدية الصافية المتبقية للتوزيع والمتاحة بحرية بعد سداد التزامات التشغيل وشراء الأصول الثابتة المادية.',
      category: '4.3',
    },
    {
      titleAr: 'التدفقات النقدية التشغيلية بفارق التسوية',
      titleEn: 'Cash Flow from Operations (CFO)',
      formula: 'Net Income + Depreciation/Amortization − Increase in Current Assets + Increase in Current Liabilities',
      descAr: 'تعديل صافي الدخل بموجب الطريقة غير المباشرة لإعادتها إلى أثر حركة نقدية تشغيلية فعلية.',
      category: '4.3',
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 z-50 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-white border-l border-slate-200 shadow-2xl z-50 overflow-y-auto p-6"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-150">
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 p-2 rounded-lg transition-colors cursor-pointer border-0"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-2 text-right" dir="rtl">
                <div className="bg-emerald-50 border border-emerald-100 p-2 rounded-lg text-emerald-600">
                  <Calculator size={22} />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold text-lg">منظار القوانين والمصطلحات الذهبي</h3>
                  <p className="text-xs text-slate-500">مرجع محمد الفوري في جيبه المحاسبي</p>
                </div>
              </div>
            </div>

            {/* Quick Helper Tips */}
            <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 mb-6 text-right" dir="rtl">
              <div className="flex items-start gap-3">
                <div className="text-blue-600 mt-1">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-blue-800">نصيحة ذهبية لمحمد البطل:</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed font-semibold">
                    تعتمد أسئلة التحليل على فهم العلاقة بين قائمة الدخل (الإيرادات والمصروفات) والميزانية (الأصول والالتزامات) وتدفق الكاش المادي الصافي. ارجع لهذه المعادلات كلما أشكل عليك حل مسألة حسابية!
                  </p>
                </div>
              </div>
            </div>

            {/* Formulas List */}
            <div className="space-y-4" dir="rtl">
              {formulas.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-50 hover:bg-slate-100/50 border border-slate-200 hover:border-blue-200 rounded-2xl p-4 transition-all"
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h5 className="text-slate-900 font-extrabold text-base">{item.titleAr}</h5>
                    <span className="text-[10px] font-semibold bg-white border border-slate-200 text-slate-500 px-2 py-0.5 rounded-full">
                      {item.category === '4.1' ? 'قائمة الدخل' : item.category === '4.2' ? 'الميزانية' : 'قائمة التدفقات'}
                    </span>
                  </div>
                  <div className="text-slate-800 font-mono text-xs select-all bg-white border border-slate-200 p-2.5 rounded-lg mb-2 text-left shadow-sm" dir="ltr">
                    {item.formula}
                  </div>
                  <p className="text-xs text-slate-500 text-right leading-relaxed font-medium">
                    {item.descAr} <span className="text-slate-400 font-normal italic">({item.titleEn})</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Closing text */}
            <div className="mt-8 text-center text-xs text-slate-400 font-semibold">
              بوابة محمد للتفوق والريادة المحاسبية © {new Date().getFullYear()}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
