/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from '../types';

export const QUESTIONS: Question[] = [
  // ================= CHAPTER 4.1: THE INCOME STATEMENT =================
  {
    id: '4.1_q1',
    chapter: '4.1',
    questionNum: 1,
    questionText: 'Which of the following best describes the income statement?',
    options: {
      A: 'A snapshot of assets and liabilities at a point in time',
      B: 'A record of cash inflows and outflows during a period',
      C: 'A summary of revenues and expenses over a period of time',
      D: 'A statement showing changes in stockholders\' equity'
    },
    correctAnswer: 'C',
    conceptArabic: 'تعريف قائمة الدخل (Income Statement)',
    arabicExplanation: 'قائمة الدخل هي تقرير مالي يعرض ملخصاً للإيرادات والمصروفات خلال فترة زمنية محددة لمعرفة مدى ربحية الشركة (صافي الربح أو الخسارة).'
  },
  {
    id: '4.1_q2',
    chapter: '4.1',
    questionNum: 2,
    questionText: 'Gross profit is calculated as:',
    options: {
      A: 'Net Sales − Operating Expenses',
      B: 'Net Sales − Cost of Goods Sold',
      C: 'Operating Income − Interest Expense',
      D: 'Revenue − All Expenses'
    },
    correctAnswer: 'B',
    conceptArabic: 'حساب مجمل الربح (Gross Profit)',
    arabicExplanation: 'يُحسب مجمل الربح بطرح تكلفة البضاعة المباعة (COGS) من صافي المبيعات (Net Sales).'
  },
  {
    id: '4.1_q3',
    chapter: '4.1',
    questionNum: 3,
    questionText: 'Which of the following is classified as an operating expense?',
    options: {
      A: 'Interest paid on a bank loan',
      B: 'Dividends paid to shareholders',
      C: 'Salaries and wages of employees',
      D: 'Gain on sale of equipment'
    },
    correctAnswer: 'C',
    conceptArabic: 'المصروفات التشغيلية (Operating Expenses)',
    arabicExplanation: 'رواتب وأجور الموظفين هي جزء أساسي من العمليات اليومية للشركة ولذلك تُصنف كمصروفات تشغيلية (SG&A).'
  },
  {
    id: '4.1_q4',
    chapter: '4.1',
    questionNum: 4,
    questionText: 'A company reports net sales of $500,000 and cost of goods sold of $320,000. What is the gross profit?',
    options: {
      A: '$820,000',
      B: '$320,000',
      C: '$500,000',
      D: '$180,000'
    },
    correctAnswer: 'D',
    conceptArabic: 'تطبيق عملي: حساب مجمل الربح',
    arabicExplanation: 'صافي المبيعات ($500,000) - تكلفة البضاعة المباعة ($320,000) = مجمل الربح ويكون بقيمة $180,000.'
  },
  {
    id: '4.1_q5',
    chapter: '4.1',
    questionNum: 5,
    questionText: 'Under accrual accounting, revenue is recognized when:',
    options: {
      A: 'Cash is received from the customer',
      B: 'The invoice is sent to the customer',
      C: 'The performance obligation is satisfied',
      D: 'The order is placed by the customer'
    },
    correctAnswer: 'C',
    conceptArabic: 'أساس الاستحقاق والاعتراف بالإيراد (Accrual Accounting)',
    arabicExplanation: 'بموجب أساس الاستحقاق، يتم الاعتراف بالإيرادات عندما يتم الوفاء بالتزامات الأداء (تقديم الخدمة أو نقل البضائع)، بغض النظر عن وقت استلام النقد.'
  },
  {
    id: '4.1_q6',
    chapter: '4.1',
    questionNum: 6,
    questionText: 'Which line on the income statement represents profit after subtracting all operating costs but before interest and taxes?',
    options: {
      A: 'Gross Profit',
      B: 'Net Income',
      C: 'Operating Income (EBIT)',
      D: 'Earnings Before Depreciation'
    },
    correctAnswer: 'C',
    conceptArabic: 'الربح التشغيلي قبل الفوائد والضرائب (EBIT)',
    arabicExplanation: 'الدخل التشغيلي (Operating Income) أو الأرباح قبل الفوائد والضرائب (EBIT) يمثل الأرباح الناتجة عن الأنشطة التشغيلية الأساسية للشركة.'
  },
  {
    id: '4.1_q7',
    chapter: '4.1',
    questionNum: 7,
    questionText: 'Depreciation expense appears on the income statement because:',
    options: {
      A: 'It represents a cash payment to vendors',
      B: 'It allocates the cost of an asset over its useful life',
      C: 'It increases the book value of long-term assets',
      D: 'It is required only for tax purposes'
    },
    correctAnswer: 'B',
    conceptArabic: 'مفهوم مصروف الإهلاك (Depreciation Expense)',
    arabicExplanation: 'الإهلاك لا يمثل خروج نقدية، بل هو عملية حسابية تهدف لتوزيع تكلفة الأصول الثابتة على مدار عمرها الإنتاجي تقديراً لاستهلاكها.'
  },
  {
    id: '4.1_q8',
    chapter: '4.1',
    questionNum: 8,
    questionText: 'A single-step income statement differs from a multi-step income statement in that it:',
    options: {
      A: 'Separates operating and non-operating items',
      B: 'Lists all revenues together and all expenses together in one section',
      C: 'Includes a detailed schedule of cost of goods sold',
      D: 'Reports comprehensive income only'
    },
    correctAnswer: 'B',
    conceptArabic: 'قوائم الدخل ذات الخطوة الواحدة مقابل المتعددة الخطوات',
    arabicExplanation: 'قائمة الدخل ذات الخطوة الواحدة (Single-step) تقوم بتجميع وإدراج كافة الإيرادات معاً وكافة المصروفات معاً في قسم واحد دون تفصيل تشغيلي فرعي.'
  },
  {
    id: '4.1_q9',
    chapter: '4.1',
    questionNum: 9,
    questionText: 'Which of the following would be classified as a non-operating item on the income statement?',
    options: {
      A: 'Cost of goods sold',
      B: 'Selling and administrative expenses',
      C: 'Interest income earned on investments',
      D: 'Research and development costs'
    },
    correctAnswer: 'C',
    conceptArabic: 'البنود غير التشغيلية (Non-operating items)',
    arabicExplanation: 'إيرادات الفوائد الناتجة عن الاستثمارات لا تعد جزءاً من النشاط التمويلي أو التشغيلي الإنتاجي الأساسي للشركة، ولذلك تصنف كبند غير تشغيلي.'
  },
  {
    id: '4.1_q10',
    chapter: '4.1',
    questionNum: 10,
    questionText: 'Earnings Before Interest and Taxes (EBIT) is also referred to as:',
    options: {
      A: 'Gross Profit',
      B: 'Net Income',
      C: 'Operating Income',
      D: 'Contribution Margin'
    },
    correctAnswer: 'C',
    conceptArabic: 'مصطلح الدخل التشغيلي (EBIT)',
    arabicExplanation: 'الدخل التشغيلي (Operating Income) يعبر تماماً وبشكل مترادف عن الأرباح قبل الفوائد والضرائب (EBIT).'
  },
  {
    id: '4.1_q11',
    chapter: '4.1',
    questionNum: 11,
    questionText: 'If a company has net sales of $800,000, COGS of $500,000, and operating expenses of $150,000, what is its operating income?',
    options: {
      A: '$300,000',
      B: '$150,000',
      C: '$500,000',
      D: '$650,000'
    },
    correctAnswer: 'B',
    conceptArabic: 'حساب الدخل التشغيلي',
    arabicExplanation: 'نبدأ بصافي المبيعات ($800k) ونطرح COGS ($500k) لنحصل على مجمل الربح ($300k)، ثم نطرح المصروفات التشغيلية ($150k) فيتبقى الربح التشغيلي وهو $150,000.'
  },
  {
    id: '4.1_q12',
    chapter: '4.1',
    questionNum: 12,
    questionText: 'The matching principle requires that:',
    options: {
      A: 'Revenues are recorded only when cash is received',
      B: 'Expenses are recognized in the same period as the revenues they helped generate',
      C: 'Assets and liabilities must always be equal',
      D: 'All gains and losses are deferred until realized'
    },
    correctAnswer: 'B',
    conceptArabic: 'مبدأ المقابلة (Matching Principle)',
    arabicExplanation: 'ينص مبدأ المقابلة على ضرورة الاعتراف بالمصروفات في نفس الفترة المالية التي تم الاعتراف بها بالإيرادات المرتبطة بها والناتجة عنها.'
  },
  {
    id: '4.1_q13',
    chapter: '4.1',
    questionNum: 13,
    questionText: 'Which of the following is TRUE about a multi-step income statement?',
    options: {
      A: 'It combines all revenues and expenses into one section',
      B: 'It does not report net income',
      C: 'It separately reports gross profit and operating income',
      D: 'It is only used by non-profit organizations'
    },
    correctAnswer: 'C',
    conceptArabic: 'مزايا قائمة الدخل المتعددة الخطوات',
    arabicExplanation: 'القائمة متعددة الخطوات تتميز بتقديم مستويات ربح متعددة بشكل منفصل ومنظم مثل مجمل الربح (Gross Profit) ثم الدخل التشغيلي (Operating Income) وأخيراً صافي الدخل.'
  },
  {
    id: '4.1_q14',
    chapter: '4.1',
    questionNum: 14,
    questionText: 'A company earned $60,000 in service revenue and incurred $15,000 in expenses. What is the net income?',
    options: {
      A: '$75,000',
      B: '$15,000',
      C: '$60,000',
      D: '$45,000'
    },
    correctAnswer: 'D',
    conceptArabic: 'معادلة صافي الدخل الأساسية',
    arabicExplanation: 'صافي الدخل = إجمالي الإيرادات ($60,000) - إجمالي المصروفات ($15,000) = $45,000.'
  },
  {
    id: '4.1_q15',
    chapter: '4.1',
    questionNum: 15,
    questionText: 'Which of the following items would reduce net income but NOT appear as an operating expense?',
    options: {
      A: 'Rent expense',
      B: 'Advertising expense',
      C: 'Income tax expense',
      D: 'Wages expense'
    },
    correctAnswer: 'C',
    conceptArabic: 'مصروف ضريبة الدخل (Income Tax Expense)',
    arabicExplanation: 'ضريبة الدخل تقلل بالطبع من صافي الدخل النهائي، ولكنها تظهر بعد الدخل التشغيلي ولا تعتبر بنداً تشغيلياً مستقلاً من مصروفات التشغيل الأساسية.'
  },
  {
    id: '4.1_q16',
    chapter: '4.1',
    questionNum: 16,
    questionText: 'Discontinued operations are reported on the income statement:',
    options: {
      A: 'As part of continuing operations',
      B: 'Before gross profit',
      C: 'Separately, net of taxes, after income from continuing operations',
      D: 'As a prior-period adjustment'
    },
    correctAnswer: 'C',
    conceptArabic: 'العمليات غير المستمرة (Discontinued Operations)',
    arabicExplanation: 'يتم عرض نتائج الأنشطة والعمليات التي تقرر إيقافها أو التخلص منها بشكل منفصل وصافٍ من الضرائب في جزء خاص يلي الدخل من العمليات المستمرة.'
  },
  {
    id: '4.1_q17',
    chapter: '4.1',
    questionNum: 17,
    questionText: 'If beginning inventory is $40,000, purchases are $120,000, and ending inventory is $30,000, what is cost of goods sold?',
    options: {
      A: '$130,000',
      B: '$110,000',
      C: '$150,000',
      D: '$90,000'
    },
    correctAnswer: 'A',
    conceptArabic: 'حساب تكلفة البضاعة المباعة (COGS)',
    arabicExplanation: 'المعادلة: مخزون أول المدة ($40k) + المشتريات ($120k) - مخزون آخر المدة ($30k) = تكلفة البضاعة المباعة وتساوي بقيمة $130,000.'
  },
  {
    id: '4.1_q18',
    chapter: '4.1',
    questionNum: 18,
    questionText: 'Which of the following correctly states the relationship between gross profit margin and COGS?',
    options: {
      A: 'Higher COGS leads to a higher gross profit margin',
      B: 'Lower COGS leads to a higher gross profit margin',
      C: 'COGS has no effect on gross profit margin',
      D: 'Gross profit margin is calculated before deducting COGS'
    },
    correctAnswer: 'B',
    conceptArabic: 'العلاقة بين هامش الربح وتكلفة المبيعات',
    arabicExplanation: 'كلما انخفضت تكلفة البضاعة المباعة (COGS) بالنسبة للمبيعات، كلما اتسع الفارق وارتفع هامش مجمل الربح (Gross Profit Margin).'
  },
  {
    id: '4.1_q19',
    chapter: '4.1',
    questionNum: 19,
    questionText: 'Extraordinary items (under older GAAP) were presented on the income statement:',
    options: {
      A: 'Within operating expenses',
      B: 'Before income from continuing operations',
      C: 'After income from continuing operations, net of tax',
      D: 'As a component of other comprehensive income'
    },
    correctAnswer: 'C',
    conceptArabic: 'البنود غير العادية (Extraordinary Items)',
    arabicExplanation: 'في معايير GAAP القديمة، كانت تُعرض البنود غير العادية وغير المتكررة بشكل منفصل، بعد الضرائب، بعد قسم الدخل من العمليات المستمرة.'
  },
  {
    id: '4.1_q20',
    chapter: '4.1',
    questionNum: 20,
    questionText: 'A company\'s income statement shows interest expense of $10,000 and income tax expense of $25,000. These are examples of:',
    options: {
      A: 'Operating expenses',
      B: 'Non-operating/below-the-line expenses',
      C: 'Cost of goods sold components',
      D: 'Contra revenue items'
    },
    correctAnswer: 'B',
    conceptArabic: 'مصاريف الفوائد والضرائب',
    arabicExplanation: 'مصروفات الفوائد ومصروفات الضرائب لا تُدرج ضمن النفقات التشغيلية المباشرة للشركة بل تُعتبر نفقات تمويلية وضريبية غير تشغيلية (Below-the-line).'
  },
  {
    id: '4.1_q21',
    chapter: '4.1',
    questionNum: 21,
    questionText: 'Which financial statement is most useful for evaluating a company\'s profitability over a given period?',
    options: {
      A: 'Balance sheet',
      B: 'Statement of cash flows',
      C: 'Income statement',
      D: 'Statement of retained earnings'
    },
    correctAnswer: 'C',
    conceptArabic: 'أهمية قائمة الدخل للربحية',
    arabicExplanation: 'قائمة الدخل هي التقرير الأساسي المستخدم من قبل المستثمرين والإدارات لتقييم مستويات ربحية الشركة وكفاءتها التشغيلية وقياس العوائد.'
  },
  {
    id: '4.1_q22',
    chapter: '4.1',
    questionNum: 22,
    questionText: 'Selling expenses differ from administrative expenses in that selling expenses:',
    options: {
      A: 'Include executive salaries',
      B: 'Are directly related to the sale of goods or services',
      C: 'Are non-cash items only',
      D: 'Are recorded only at year-end'
    },
    correctAnswer: 'B',
    conceptArabic: 'مصروفات البيع مقابل المصروفات الإدارية',
    arabicExplanation: 'مصروفات البيع (Selling expenses) هي التي تتعلق وتنشأ بشكل مباشر عن تسويق وتوزيع وبيع المنتجات أو الخدمات (مثل العمولات ومصاريف الشحن)، بخلاف الإدارية.'
  },
  {
    id: '4.1_q23',
    chapter: '4.1',
    questionNum: 23,
    questionText: 'A company has a net profit margin of 10% and total revenues of $2,000,000. What is its net income?',
    options: {
      A: '$20,000',
      B: '$200,000',
      C: '$2,000,000',
      D: '$100,000'
    },
    correctAnswer: 'B',
    conceptArabic: 'حساب صافي الدخل من هامش الربح',
    arabicExplanation: 'صافي الربح = إجمالي الإيرادات ($2,000,000) × نسبة هامش صافي الربح (10٪) = $200,000.'
  },
  {
    id: '4.1_q24',
    chapter: '4.1',
    questionNum: 24,
    questionText: 'Which of the following would be reported as \'Other Comprehensive Income\'?',
    options: {
      A: 'Net income from operations',
      B: 'Unrealized gains on available-for-sale securities',
      C: 'Dividend income received',
      D: 'Gain on sale of inventory'
    },
    correctAnswer: 'B',
    conceptArabic: 'الدخل الشامل الآخر (Other Comprehensive Income - OCI)',
    arabicExplanation: 'أرباح أو خسائر الاستثمارات في أوراق مالية متاحة للبيع غير المحققة (Unrealized) تُعالج ضمن بنود الدخل الشامل الآخر (OCI) ولا تظهر مباشرة بقائمة الدخل التقليدية.'
  },
  {
    id: '4.1_q25',
    chapter: '4.1',
    questionNum: 25,
    questionText: 'Under IFRS, the income statement may alternatively be called the:',
    options: {
      A: 'Statement of Financial Position',
      B: 'Cash Flow Statement',
      C: 'Statement of Profit or Loss and Other Comprehensive Income',
      D: 'Statement of Retained Earnings'
    },
    correctAnswer: 'C',
    conceptArabic: 'مسميات قائمة الدخل في المعايير الدولية (IFRS)',
    arabicExplanation: 'بموجب معايير الإبلاغ المالي الدولية IFRS، يُشار إلى قائمة الدخل بـ "قائمة الأرباح أو الخسائر والدخل الشامل الآخر" لإظهار النطاق الشامل.'
  },

  // ================= CHAPTER 4.2: THE BALANCE SHEET =================
  {
    id: '4.2_q1',
    chapter: '4.2',
    questionNum: 1,
    questionText: 'The fundamental accounting equation is:',
    options: {
      A: 'Assets = Liabilities + Revenues',
      B: 'Assets = Liabilities + Shareholders\' Equity',
      C: 'Assets − Liabilities = Revenue',
      D: 'Equity = Assets + Liabilities'
    },
    correctAnswer: 'B',
    conceptArabic: 'معادلة الميزانية الأساسية (Accounting Equation)',
    arabicExplanation: 'المعادلة الأساسية للمحاسبة والميزانية تنص دائماً على أن: الأصول تساوى الالتزامات مضافاً إليها حقوق الملكية.'
  },
  {
    id: '4.2_q2',
    chapter: '4.2',
    questionNum: 2,
    questionText: 'Which of the following is a current asset?',
    options: {
      A: 'Patent',
      B: 'Equipment',
      C: 'Accounts Receivable',
      D: 'Long-term Investment'
    },
    correctAnswer: 'C',
    conceptArabic: 'الأصول المتداولة (Current Assets)',
    arabicExplanation: 'الذمم المدينة (Accounts Receivable) تمثل ديوناً على العملاء يتوقع تحصيلها إلى كاش في فترة أقل من سنة، لذا تعتبر أصولاً متداولة.'
  },
  {
    id: '4.2_q3',
    chapter: '4.2',
    questionNum: 3,
    questionText: 'Intangible assets are distinguished from tangible assets in that they:',
    options: {
      A: 'Are always expensed immediately',
      B: 'Lack physical substance',
      C: 'Are never amortized',
      D: 'Do not appear on the balance sheet'
    },
    correctAnswer: 'B',
    conceptArabic: 'الأصول غير الملموسة (Intangible Assets)',
    arabicExplanation: 'تتميز الأصول غير الملموسة (مثل براءات الاختراع والعلامات التجارية) بأنها أصول غير نقدية ليس لها كيان أو وجود مادي محسوس.'
  },
  {
    id: '4.2_q4',
    chapter: '4.2',
    questionNum: 4,
    questionText: 'Which of the following is classified as a long-term liability?',
    options: {
      A: 'Accounts payable',
      B: 'Salaries payable',
      C: 'Bonds payable (due in 5 years)',
      D: 'Unearned revenue (due within 90 days)'
    },
    correctAnswer: 'C',
    conceptArabic: 'الالتزامات طويلة الأجل (Long-term Liabilities)',
    arabicExplanation: 'استحقاق السندات بعد 5 سنوات يتجاوز بوضوح عتبة السنة الواحدة، مما يجعل هذه السندات المستحقة التزاماً طويل الأجل.'
  },
  {
    id: '4.2_q5',
    chapter: '4.2',
    questionNum: 5,
    questionText: 'Shareholders\' equity includes which of the following?',
    options: {
      A: 'Common stock, retained earnings, and additional paid-in capital',
      B: 'Notes payable, bonds payable, and deferred tax liabilities',
      C: 'Accounts receivable, inventory, and prepaid expenses',
      D: 'Cash, equipment, and accounts payable'
    },
    correctAnswer: 'A',
    conceptArabic: 'مكونات حقوق المساهمين (Shareholders\' Equity)',
    arabicExplanation: 'تتكون حقوق الملكية بصورة رئيسية من الأسهم العادية (Common stock)، والأرباح المبقاة (Retained earnings) ورأس المال الإضافي المدفوع.'
  },
  {
    id: '4.2_q6',
    chapter: '4.2',
    questionNum: 6,
    questionText: 'A company has total assets of $750,000 and total liabilities of $480,000. What is shareholders\' equity?',
    options: {
      A: '$1,230,000',
      B: '$270,000',
      C: '$480,000',
      D: '$750,000'
    },
    correctAnswer: 'B',
    conceptArabic: 'تطبيق معادلة الميزانية',
    arabicExplanation: 'حقوق الملكية = الأصول ($750k) - الالتزامات ($480k) = $270,000.'
  },
  {
    id: '4.2_q7',
    chapter: '4.2',
    questionNum: 7,
    questionText: 'Accumulated depreciation on the balance sheet is classified as:',
    options: {
      A: 'An expense',
      B: 'A liability',
      C: 'A contra-asset',
      D: 'An equity account'
    },
    correctAnswer: 'C',
    conceptArabic: 'مجمع الإهلاك كأصل مقابل (Contra-asset)',
    arabicExplanation: 'يُصنف مجمع الإهلاك (Accumulated depreciation) كأصل مقابل (أصل سلبي)، حيث يظهر مطروحاً من تكلفة الأصول الثابتة لتبيان صافي القيمة الدفترية.'
  },
  {
    id: '4.2_q8',
    chapter: '4.2',
    questionNum: 8,
    questionText: 'Which of the following correctly describes the order of liquidity on a balance sheet?',
    options: {
      A: 'Fixed assets listed before current assets',
      B: 'Most liquid assets listed first among current assets',
      C: 'Liabilities listed before assets',
      D: 'Equity listed before liabilities'
    },
    correctAnswer: 'B',
    conceptArabic: 'ترتيب السيولة (Order of Liquidity)',
    arabicExplanation: 'تُعرض الأصول المتداولة في الميزانية بحسب درجة سيولتها وسهولة تحويلها لكاش، فالكاش يظهر أولاً ثم الاستثمارات قصيرة الأجل ثم الذمم المدينة ثم المخزون.'
  },
  {
    id: '4.2_q9',
    chapter: '4.2',
    questionNum: 9,
    questionText: 'Goodwill arises when:',
    options: {
      A: 'A company generates internal brand value',
      B: 'A company purchases another for more than the fair value of its net identifiable assets',
      C: 'A company revalues its fixed assets upward',
      D: 'Inventory is written down below cost'
    },
    correctAnswer: 'B',
    conceptArabic: 'نشوء الشهرة (Goodwill)',
    arabicExplanation: 'تنشأ الشهرة وتُسجل كأصل فقط عندما يتم الاستحواذ وشراء شركة أخرى ودفع مبلغ يفوق القيمة العادلة لصافي أصولها القابلة للتحديد.'
  },
  {
    id: '4.2_q10',
    chapter: '4.2',
    questionNum: 10,
    questionText: 'Working capital is defined as:',
    options: {
      A: 'Total Assets − Total Liabilities',
      B: 'Current Assets ÷ Current Liabilities',
      C: 'Current Assets − Current Liabilities',
      D: 'Net Income + Depreciation'
    },
    correctAnswer: 'C',
    conceptArabic: 'رأس المال العامل (Working Capital)',
    arabicExplanation: 'يُعرف رأس المال العامل بمقدار الفارق الفائض بين الأصول المتداولة والالتزامات المتداولة (Current Assets - Current Liabilities) لمقايسة القدرة التشغيلية المباشرة.'
  },
  {
    id: '4.2_q11',
    chapter: '4.2',
    questionNum: 11,
    questionText: 'If current assets are $200,000 and current liabilities are $80,000, what is the current ratio?',
    options: {
      A: '0.4',
      B: '2.5',
      C: '1.5',
      D: '$120,000'
    },
    correctAnswer: 'B',
    conceptArabic: 'نسبة التداول (Current Ratio)',
    arabicExplanation: 'نسبة التداول = الأصول المتداولة ($200k) ÷ الالتزامات المتداولة ($80k) = 2.5 مرة.'
  },
  {
    id: '4.2_q12',
    chapter: '4.2',
    questionNum: 12,
    questionText: 'Treasury stock is shown on the balance sheet as:',
    options: {
      A: 'An asset, at cost',
      B: 'A liability, at market value',
      C: 'A reduction of shareholders\' equity',
      D: 'An increase in retained earnings'
    },
    correctAnswer: 'C',
    conceptArabic: 'أسهم الخزينة (Treasury Stock)',
    arabicExplanation: 'أسهم الخزينة هي أسهم الشركة التي قامت بإعادة شرائها من السوق، وتُعرض كحساب مطروح (تقليل أو خصم) لحقوق الملكية بالكامل.'
  },
  {
    id: '4.2_q13',
    chapter: '4.2',
    questionNum: 13,
    questionText: 'Which of the following would cause total assets to increase without affecting liabilities?',
    options: {
      A: 'Borrowing money from the bank',
      B: 'Issuing common stock for cash',
      C: 'Paying off accounts payable',
      D: 'Recording depreciation expense'
    },
    correctAnswer: 'B',
    conceptArabic: 'أثر المعاملات على معادلة الميزانية',
    arabicExplanation: 'إصدار أسهم مقابل كاش يؤدي إلى زيادة الأصول (كاش) وزيادة حقوق الملكية (أسهم عادية) بمقدار متساوٍ، دون تغيير في إجمالي الالتزامات.'
  },
  {
    id: '4.2_q14',
    chapter: '4.2',
    questionNum: 14,
    questionText: 'Deferred revenue is classified on the balance sheet as:',
    options: {
      A: 'An asset, because cash has been received',
      B: 'A liability, because the performance obligation has not been met',
      C: 'Equity, because it represents future earnings',
      D: 'A contra-liability'
    },
    correctAnswer: 'B',
    conceptArabic: 'الإيرادات المؤجلة (Deferred/Unearned Revenue)',
    arabicExplanation: 'الإيرادات المقبوضة مقدماً تُعتبر التزاماً (Liability) لأن الشركة لم تقم بعد بخدمة العميل أو بتسليمه السلعة ولم توفِ بالتزام الأداء.'
  },
  {
    id: '4.2_q15',
    chapter: '4.2',
    questionNum: 15,
    questionText: 'Which of the following is NOT included in property, plant, and equipment (PP&E)?',
    options: {
      A: 'Land',
      B: 'Buildings',
      C: 'Machinery',
      D: 'Inventory'
    },
    correctAnswer: 'D',
    conceptArabic: 'الأصول الثابتة المادية (PP&E)',
    arabicExplanation: 'المخزون (Inventory) يُصنف كأصل متداول لأنه يُقتنى بغرض البيع السريع خلال الدورة التشغيلية، ولا يدخل بفئة الأصول الثابتة والآلات والمباني.'
  },
  {
    id: '4.2_q16',
    chapter: '4.2',
    questionNum: 16,
    questionText: 'A company\'s balance sheet shows cash of $50,000, accounts receivable of $80,000, inventory of $120,000, and current liabilities of $100,000. What is the quick ratio?',
    options: {
      A: '2.5',
      B: '1.3',
      C: '0.5',
      D: '1.5'
    },
    correctAnswer: 'B',
    conceptArabic: 'نسبة السيولة السريعة (Quick Ratio)',
    arabicExplanation: 'تستبعد السريع المخزون لعدم سرعة تحويله لنقد. النسبة = (النقد $50k + الذمم المدينة $80k) ÷ الالتزامات المتداولة ($100k) = 1.3 مره.'
  },
  {
    id: '4.2_q17',
    chapter: '4.2',
    questionNum: 17,
    questionText: 'Retained earnings represent:',
    options: {
      A: 'Cash set aside by management for future use',
      B: 'Cumulative net income less cumulative dividends declared',
      C: 'The par value of shares issued to investors',
      D: 'The market value of outstanding shares'
    },
    correctAnswer: 'B',
    conceptArabic: 'الأرباح المحتجزة / المبقاة (Retained Earnings)',
    arabicExplanation: 'تمثل الأرباح المحتجزة التراكم التاريخي لصافي الدخل السنوي للشركة بعد طرح توزيعات الأرباح المدفوعة للمساهمين.'
  },
  {
    id: '4.2_q18',
    chapter: '4.2',
    questionNum: 18,
    questionText: 'Under US GAAP, the balance sheet presents assets in the following order:',
    options: {
      A: 'Non-current assets first, then current assets',
      B: 'Current assets first, then non-current assets',
      C: 'Assets ordered alphabetically',
      D: 'Assets ordered by dollar value, largest first'
    },
    correctAnswer: 'B',
    conceptArabic: 'ترتيب عرض الميزانية تحت المعايير الأمريكية',
    arabicExplanation: 'بموجب معايير US GAAP، تُرتب الأصول دائماً بدءاً بالأنشط والأكثر سيولة (الأصول المتداولة) ثم الأصول ممتدة الأجل (غير المتداولة)، عكس بعض الممارسات تحت IFRS.'
  },
  {
    id: '4.2_q19',
    chapter: '4.2',
    questionNum: 19,
    questionText: 'Which of the following transactions does NOT affect total shareholders\' equity?',
    options: {
      A: 'Issuing new common stock',
      B: 'Declaring a stock dividend',
      C: 'Paying a cash dividend',
      D: 'Reporting net income for the year'
    },
    correctAnswer: 'B',
    conceptArabic: 'أثر توزيعات الأسهم العينية على المساهمين',
    arabicExplanation: 'إعلان توزيعات لأسهم مجانية (Stock dividend) هي مجرد إعادة تصنيف محاسبي يتم فيها نقل من الأرباح المبقاة لحساب رأس المال ومساهمات الشركاء دون التأثير على إجمالي حقوق الملكية.'
  },
  {
    id: '4.2_q20',
    chapter: '4.2',
    questionNum: 20,
    questionText: 'A note receivable due in 18 months would be classified as:',
    options: {
      A: 'Current asset',
      B: 'Long-term (non-current) asset',
      C: 'Current liability',
      D: 'Long-term liability'
    },
    correctAnswer: 'B',
    conceptArabic: 'تصنيف أوراق القبض',
    arabicExplanation: 'بما أن فترة الاستحقاق تتجاوز السنة الواحدة (18 شهراً)، تصنف ورقة القبض كأصل غير متداول طويل الأجل.'
  },
  {
    id: '4.2_q21',
    chapter: '4.2',
    questionNum: 21,
    questionText: 'The debt-to-equity ratio is calculated as:',
    options: {
      A: 'Total Assets ÷ Total Equity',
      B: 'Total Liabilities ÷ Total Equity',
      C: 'Total Liabilities ÷ Total Assets',
      D: 'Net Income ÷ Total Equity'
    },
    correctAnswer: 'B',
    conceptArabic: 'نسبة الدين إلى الملكية (Debt-to-Equity Ratio)',
    arabicExplanation: 'تُقاس هذه النسبة لتقييم الرافعة المالية للشركة ومخاطر المديونية بقسمة إجمالي التزاماتها الدائنة على إجمالي حقوق المساهمين.'
  },
  {
    id: '4.2_q22',
    chapter: '4.2',
    questionNum: 22,
    questionText: 'Which of the following best describes par value of common stock?',
    options: {
      A: 'The current market price of the stock',
      B: 'A nominal legal value assigned to each share when issued',
      C: 'The book value per share of equity',
      D: 'The dividend yield of the stock'
    },
    correctAnswer: 'B',
    conceptArabic: 'القيمة الاسمية للسهم (Par Value)',
    arabicExplanation: 'القيمة الاسمية هي قيمة رمزية وقانونية محددة ومخصصة لكل سهم في وثيقة تأسيس الشركة وتظهر منفصلة عن السعر السوقي الفعلي.'
  },
  {
    id: '4.2_q23',
    chapter: '4.2',
    questionNum: 23,
    questionText: 'Land is unique among fixed assets because:',
    options: {
      A: 'It is recorded at market value each year',
      B: 'It is not depreciated',
      C: 'It is classified as a current asset',
      D: 'It is always recorded as an intangible asset'
    },
    correctAnswer: 'B',
    conceptArabic: 'خصوصية أصل الأراضي',
    arabicExplanation: 'تُعد الأراضي متميزة بطبيعتها في المحاسبة والميزانيات، حيث يفترض أن لها عمراً إنتاجياً غير محدود وغير خاضع للإهمال والانتهاء، لذا لا يتم إهلاكها.'
  },
  {
    id: '4.2_q24',
    chapter: '4.2',
    questionNum: 24,
    questionText: 'A contingent liability should be recorded on the balance sheet when:',
    options: {
      A: 'It is possible but not probable',
      B: 'It is probable and can be reasonably estimated',
      C: 'It is only disclosed in the footnotes regardless of probability',
      D: 'The amount is immaterial'
    },
    correctAnswer: 'B',
    conceptArabic: 'الالتزامات الطارئة (Contingent Liabilities)',
    arabicExplanation: 'يُسجل الالتزام الطارئ في الميزانية فقط عندما يكون حدوثه مرجحاً ومؤكداً بدرجة كبيرة (Probable) ومبلغه المالي قابلاً للتقدير بدرجة موثوقة.'
  },
  {
    id: '4.2_q25',
    chapter: '4.2',
    questionNum: 25,
    questionText: 'Which of the following statements about the balance sheet is TRUE?',
    options: {
      A: 'It reports revenues and expenses for a specific period',
      B: 'It reflects the financial position of a company at a specific point in time',
      C: 'It shows cash inflows and outflows from operating activities',
      D: 'It is prepared only at the end of the fiscal year'
    },
    correctAnswer: 'B',
    conceptArabic: 'طبيعة الميزانية العمومية',
    arabicExplanation: 'الميزانية هي لقطة لحظية تعبر عن هيكل التمويل والموقف المالي للشركة وأصولها والتزاماتها في يوم محدد ولقطة زمنية واحدة.'
  },

  // ================= CHAPTER 4.3: THE CASH FLOW STATEMENT =================
  {
    id: '4.3_q1',
    chapter: '4.3',
    questionNum: 1,
    questionText: 'The statement of cash flows is divided into which three sections?',
    options: {
      A: 'Revenue, Expenses, and Net Income',
      B: 'Operating, Investing, and Financing Activities',
      C: 'Current, Non-Current, and Equity Activities',
      D: 'Assets, Liabilities, and Equity'
    },
    correctAnswer: 'B',
    conceptArabic: 'أقسام قائمة التدفقات النقدية (Cash Flow Statement)',
    arabicExplanation: 'تنقسم الأنشطة النقدية الثلاث في القائمة إلى: أنشطة التشغيل (Operating)، أنشطة الاستثمار (Investing)، والأنشطة التمويلية (Financing).'
  },
  {
    id: '4.3_q2',
    chapter: '4.3',
    questionNum: 2,
    questionText: 'Under the indirect method, the cash flow from operations begins with:',
    options: {
      A: 'Total revenues',
      B: 'Net income',
      C: 'Gross profit',
      D: 'Cash received from customers'
    },
    correctAnswer: 'B',
    conceptArabic: 'الطريقة غير المباشرة للتدفقات النقدية (Indirect Method)',
    arabicExplanation: 'تنطلق الطريقة غير المباشرة من صافي الدخل (Net income) لتقوم بعد ذلك بإجراء تسويات التعديل للبنود غير النقدية والتغير في رأس المال العامل.'
  },
  {
    id: '4.3_q3',
    chapter: '4.3',
    questionNum: 3,
    questionText: 'Which of the following is an example of a cash flow from investing activities?',
    options: {
      A: 'Payment of dividends to shareholders',
      B: 'Proceeds from issuing bonds',
      C: 'Purchase of equipment for $50,000',
      D: 'Repayment of a bank loan'
    },
    correctAnswer: 'C',
    conceptArabic: 'أنشطة الاستثمار (Investing Activities)',
    arabicExplanation: 'شراء أو بيع الأصول غير المتداولة طويلة الأجل كشراء العقارات أو المعدات والآلات هو المثال النموذجي للتدفق النقدي الاستثماري.'
  },
  {
    id: '4.3_q4',
    chapter: '4.3',
    questionNum: 4,
    questionText: 'A decrease in accounts receivable is treated as what type of adjustment under the indirect method?',
    options: {
      A: 'A subtraction from net income',
      B: 'An addition to net income',
      C: 'A financing inflow',
      D: 'An investing outflow'
    },
    correctAnswer: 'B',
    conceptArabic: 'تسويات الذمم المدينة بقائمة التدفقات',
    arabicExplanation: 'انخفاض الذمم المدينة يعني تحصيل ديون نقدية من العملاء، ولذلك يُضاف النقص في الذمم المدينة مجدداً لصافي الدخل ليعبر عن التدفق الإيجابي.'
  },
  {
    id: '4.3_q5',
    chapter: '4.3',
    questionNum: 5,
    questionText: 'Depreciation is added back to net income in the operating section of the cash flow statement because:',
    options: {
      A: 'It is a cash expense that reduces profit',
      B: 'It is a non-cash charge that reduced net income but did not use cash',
      C: 'It generates additional cash flow for the company',
      D: 'It is classified as a financing activity'
    },
    correctAnswer: 'B',
    conceptArabic: 'إعادة مصروف الإهلاك للصافي الدخل',
    arabicExplanation: 'مصروف الإهلاك قلل صافي الدخل الدفتري المحسوب أساس الاستحقاق، وبما أنه لم يكن مصروف حركة كاش فعلية، يتم إضافته وإعادته للحصول على الموقف الفعلي التشغيلي للنقد.'
  },
  {
    id: '4.3_q6',
    chapter: '4.3',
    questionNum: 6,
    questionText: 'Which of the following would appear as a financing activity on the cash flow statement?',
    options: {
      A: 'Purchase of a patent',
      B: 'Collection of accounts receivable',
      C: 'Issuance of common stock',
      D: 'Payment for inventory'
    },
    correctAnswer: 'C',
    conceptArabic: 'أنشطة التمويل (Financing Activities)',
    arabicExplanation: 'إصدار أسهم للشركة بغرض تمويل رأس المال المباشر هو تدفق نقدي وارد يتبع الأنشطة التمويلية وملاك الشركة.'
  },
  {
    id: '4.3_q7',
    chapter: '4.3',
    questionNum: 7,
    questionText: 'Under the direct method of presenting operating cash flows, which item would be shown?',
    options: {
      A: 'Depreciation expense',
      B: 'Changes in working capital',
      C: 'Cash received from customers',
      D: 'Net income'
    },
    correctAnswer: 'C',
    conceptArabic: 'الطريقة المباشرة (Direct Method)',
    arabicExplanation: 'تُظهر الطريقة المباشرة المدفوعات والتحصيلات النقدية المباشرة بكل وضوح وتفصيل مثل النقدية المستلمة وحركة الكاش الفعلية من العملاء.'
  },
  {
    id: '4.3_q8',
    chapter: '4.3',
    questionNum: 8,
    questionText: 'Free cash flow is calculated as:',
    options: {
      A: 'Net Income + Depreciation',
      B: 'Operating Cash Flow − Capital Expenditures',
      C: 'Net Income − Dividends',
      D: 'Total Revenue − Total Expenses'
    },
    correctAnswer: 'B',
    conceptArabic: 'حساب التدفق النقدي الحر (Free Cash Flow)',
    arabicExplanation: 'يُقاس التدفق النقدي الحر بطرح النفقات الرأسمالية والمعدات (Capital Expenditures) من صافي التدفق النقدي من الأنشطة التشغيلية (Operating Cash Flow).'
  },
  {
    id: '4.3_q9',
    chapter: '4.3',
    questionNum: 9,
    questionText: 'An increase in accounts payable is treated as what type of adjustment in the indirect method?',
    options: {
      A: 'A subtraction from net income',
      B: 'An addition to net income',
      C: 'A financing outflow',
      D: 'An investing inflow'
    },
    correctAnswer: 'B',
    conceptArabic: 'التغير في حساب الموردين / الذمم الدائنة',
    arabicExplanation: 'زيادة الذمم الدائنة تعني الاحتفاظ بالنقد دون سداده للموردين رغم تسجيل المصروف الاستحقاق، وتُضاف الزيادة لصافي الدخل للتعبير عن النقد المحفوظ والمتاح.'
  },
  {
    id: '4.3_q10',
    chapter: '4.3',
    questionNum: 10,
    questionText: 'A company reports net income of $100,000, depreciation of $20,000, and an increase in accounts receivable of $15,000. What is cash flow from operations (indirect method)?',
    options: {
      A: '$135,000',
      B: '$85,000',
      C: '$105,000',
      D: '$115,000'
    },
    correctAnswer: 'C',
    conceptArabic: 'مثال لحساب النقدية التشغيلية بفترة التعديل',
    arabicExplanation: 'المعادلة: صافي الدخل ($100k) + استهلاك غير نقدى ($20k) - زيادة الذمم (لأنها استخدام نقدي $15k) = $105,000.'
  },
  {
    id: '4.3_q11',
    chapter: '4.3',
    questionNum: 11,
    questionText: 'Payment of cash dividends is reported under which section of the cash flow statement?',
    options: {
      A: 'Operating activities',
      B: 'Investing activities',
      C: 'Financing activities',
      D: 'Supplemental disclosures only'
    },
    correctAnswer: 'C',
    conceptArabic: 'تصنيف توزيعات الأرباح النقدية',
    arabicExplanation: 'دفع توزيعات الأرباح النقدية لمساهمي الشركة يتبع قرارات تمويل وتوزيع رأس المال الخاص، لذا يُدرج ضمن الأنشطة التمويلية كتدفق نقدي خارج.'
  },
  {
    id: '4.3_q12',
    chapter: '4.3',
    questionNum: 12,
    questionText: 'Which of the following is NOT a non-cash item added back to net income under the indirect method?',
    options: {
      A: 'Depreciation',
      B: 'Amortization of intangibles',
      C: 'Increase in prepaid expenses',
      D: 'Depletion of natural resources'
    },
    correctAnswer: 'C',
    conceptArabic: 'بنود التعديل غير النقدية ورأس المال العامل',
    arabicExplanation: 'زيادة النفقات المدفوعة مقدماً هي تعديل بند رأس مال عامل تشغيلي يطرح من صافي الدخل، وليست استرداداً حسابياً لبند نعتبره غير نقدى كليا كخط الاستهلاك أو الإطفاء.'
  },
  {
    id: '4.3_q13',
    chapter: '4.3',
    questionNum: 13,
    questionText: 'The repayment of the principal portion of a long-term loan is classified as:',
    options: {
      A: 'An operating outflow',
      B: 'An investing outflow',
      C: 'A financing outflow',
      D: 'A non-cash transaction'
    },
    correctAnswer: 'C',
    conceptArabic: 'سداد جزئية المديونيات الدائنة',
    arabicExplanation: 'سداد أصل الدين طويل الأجل للبنوك يقلل من تمويل الدين وبالتالي يخرج النقد تحت بند أنشطة التمويل المستقلة التابع للالتزامات.'
  },
  {
    id: '4.3_q14',
    chapter: '4.3',
    questionNum: 14,
    questionText: 'A company purchases land for $200,000 by issuing a note payable directly to the seller. How should this be reported?',
    options: {
      A: 'As an investing outflow and financing inflow',
      B: 'As a non-cash investing and financing activity in supplemental disclosures',
      C: 'As an operating outflow',
      D: 'It does not need to be reported'
    },
    correctAnswer: 'B',
    conceptArabic: 'المعاملات غير النقدية الهامة (Non-cash transactions)',
    arabicExplanation: 'التبادل غير المباشر بطلب مديونية دون تحريك كاش لتملك أراضٍ لا يُسجل كخط كاش بالقائمة لعدم دفع نقد فعلي، بل يُفصح عنه بشكل مستقل في الإيضاحات المتممة للقوائم.'
  },
  {
    id: '4.3_q15',
    chapter: '4.3',
    questionNum: 15,
    questionText: 'Which method of presenting operating cash flows is preferred by FASB but less commonly used?',
    options: {
      A: 'Indirect method',
      B: 'Direct method',
      C: 'Hybrid method',
      D: 'Modified cash basis method'
    },
    correctAnswer: 'B',
    conceptArabic: 'تفضيلات مجلس معايير المحاسبة (FASB)',
    arabicExplanation: 'يفضل مجلس FASB الطريقة المباشرة (Direct Method) لتفصيلها وحجم الفائدة فيها للتحليل، ولكن تختار الأغلبية الساحقة من الشركات الطريقة غير المباشرة لسهولة التحضير والدمج.'
  },
  {
    id: '4.3_q16',
    chapter: '4.3',
    questionNum: 16,
    questionText: 'An increase in inventory would be shown under the indirect method as:',
    options: {
      A: 'An addition to net income',
      B: 'A subtraction from net income',
      C: 'An investing inflow',
      D: 'A financing outflow'
    },
    correctAnswer: 'B',
    conceptArabic: 'نقص وزيادة المخزون في الميزانية',
    arabicExplanation: 'زيادة بضاعة المخزون تعني استخدام النقد للشراء ورص مخزن إضافي، ولذلك تُمثل خروج وتخصيص نقد يُطرح من صافي الدخل.'
  },
  {
    id: '4.3_q17',
    chapter: '4.3',
    questionNum: 17,
    questionText: 'Interest received on investments is classified under US GAAP as:',
    options: {
      A: 'Financing activities',
      B: 'Investing activities',
      C: 'Operating activities',
      D: 'Non-cash activities'
    },
    correctAnswer: 'C',
    conceptArabic: 'عوائد الفوائد المقبوضة بمعايير US GAAP',
    arabicExplanation: 'تحت مظلة المبادئ الأمريكية المقبولة عموماً GAAP، تدرج الفوائد المحصلة والمقبوضة ضمن نطاق الأنشطة التشغيلية (بينما تتيح المعايير الدولية خيارات أوسع).'
  },
  {
    id: '4.3_q18',
    chapter: '4.3',
    questionNum: 18,
    questionText: 'Which of the following would be a clue that a company may be manipulating its cash flow from operations?',
    options: {
      A: 'Consistently growing revenues',
      B: 'Repeated large increases in accounts payable',
      C: 'Stable capital expenditure levels',
      D: 'Consistent dividend payments'
    },
    correctAnswer: 'B',
    conceptArabic: 'تحليل جودة التقارير المالية وملاحظة التلاعب بالكاش',
    arabicExplanation: 'الزيادة الكبيرة المتكررة في حساب الموردين والذمم الدائنة (Accounts Payable) تدل على أن الإدارة من المحتمل أن تؤخر المدفوعات المستحقة عليها عمداً لتجميل كاش التشغيل بشكل مؤقت.'
  },
  {
    id: '4.3_q19',
    chapter: '4.3',
    questionNum: 19,
    questionText: 'A gain on the sale of equipment of $30,000 is shown in the cash flow statement under the indirect method as:',
    options: {
      A: 'An addition to net income in operating activities',
      B: 'A subtraction from net income in operating activities and proceeds included in investing activities',
      C: 'A financing inflow',
      D: 'It is not reported on the cash flow statement'
    },
    correctAnswer: 'B',
    conceptArabic: 'معالجة الأرباح الرأسمالية من بيع المعدات',
    arabicExplanation: 'يتم طرح الربح من قسم التشغيل منعاً للتكرار الدفتري، وتصنيف ثمن البيع وتحصيل النقد الكامل من البيع ليكون ظاهراً في بند أنشطة الاستثمار للاستفادة الكاملة.'
  },
  {
    id: '4.3_q20',
    chapter: '4.3',
    questionNum: 20,
    questionText: 'Under IFRS, the payment of dividends may be classified as:',
    options: {
      A: 'Only a financing activity',
      B: 'Only an operating activity',
      C: 'Either an operating or financing activity',
      D: 'An investing activity'
    },
    correctAnswer: 'C',
    conceptArabic: 'مرونة تصنيفات IFRS النقدية',
    arabicExplanation: 'تمنح المعايير الدولية IFRS مرونة أكبر وتتيح للشركات إمكانية تصنيف الأرباح الموزعة إما كنشاط تشغيلي أو نشاط تمويلي شريطة تحقيق الثبات التام.'
  },
  {
    id: '4.3_q21',
    chapter: '4.3',
    questionNum: 21,
    questionText: 'Which of the following best explains why a profitable company could still run out of cash?',
    options: {
      A: 'Revenue recognition is too conservative',
      B: 'Accrual-basis profits do not reflect actual cash received or paid',
      C: 'The company is over-depreciating its assets',
      D: 'The company has too many long-term liabilities'
    },
    correctAnswer: 'B',
    conceptArabic: 'الفجوة بين الأرباح والسيولة النقدية',
    arabicExplanation: 'الأرباح المحسوبة بالاستحقاق الدفتري تعبر عن المبيعات والصفقات، ولا تفترض توافر النقد الفوري لتغطية التكاليف التشغيلية الوشيكة في اللحظة الزمنية الحالية.'
  },
  {
    id: '4.3_q22',
    chapter: '4.3',
    questionNum: 22,
    questionText: 'Capital expenditures (CapEx) appear on the cash flow statement under:',
    options: {
      A: 'Operating activities',
      B: 'Investing activities',
      C: 'Financing activities',
      D: 'Supplemental disclosures'
    },
    correctAnswer: 'B',
    conceptArabic: 'النفقات الرأسمالية (CapEx) للنمو والتطوير',
    arabicExplanation: 'نفقات رأس المال لشراء وتدشين المصانع والآلات (CapEx) تُمثل استثماراً للمستقبل، لذا تُعرض في قسم أنشطة الاستثمار كتدفق خارج.'
  },
  {
    id: '4.3_q23',
    chapter: '4.3',
    questionNum: 23,
    questionText: 'A decrease in prepaid expenses under the indirect method is:',
    options: {
      A: 'Subtracted from net income',
      B: 'Added to net income',
      C: 'Classified as an investing activity',
      D: 'Reported in the supplemental disclosures'
    },
    correctAnswer: 'B',
    conceptArabic: 'النقص في النفقات المدفوعة مقدماً',
    arabicExplanation: 'انخفاض المصروفات المدفوعة مقدماً يعني استهلاك جزء من الأصل دون إنفاق كاش جديد بهذه الفترة، ولذا نقوم بإرجاع هذا الخصم وإضافته مجدداً لصافي الدخل.'
  },
  {
    id: '4.3_q24',
    chapter: '4.3',
    questionNum: 24,
    questionText: 'When a company buys back its own shares (treasury stock), this transaction is classified as:',
    options: {
      A: 'An operating outflow',
      B: 'An investing outflow',
      C: 'A financing outflow',
      D: 'A non-cash adjustment'
    },
    correctAnswer: 'C',
    conceptArabic: 'شراء كاش لأسهم الخزينة',
    arabicExplanation: 'استخدام الموارد لشراء أسهم الخزينة والتأثير برأس مال الأسهم يدفع التدفق كقنوات خارج التدفقات لتمويل الملاك والمستثمرين.'
  },
  {
    id: '4.3_q25',
    chapter: '4.3',
    questionNum: 25,
    questionText: 'Which statement about the statement of cash flows is TRUE?',
    options: {
      A: 'It is prepared using only the accrual basis',
      B: 'It bridges the gap between net income and actual cash position',
      C: 'It reports assets and liabilities at period end',
      D: 'It replaces the need for the income statement'
    },
    correctAnswer: 'B',
    conceptArabic: 'العلاقة التوفيقية لقائمة التدفقات النقدية',
    arabicExplanation: 'تتمثل الأهمية القصوى لقائمة التدفقات النقدية في ربط الفارق والتوافق التام والتسوية والتقريب بين صافي الدخل والموقف الفعلي الحقيقي للنقد.'
  }
];
