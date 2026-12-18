import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ৩: আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব (#11–#15) — প্রতিটি টাইপে ২টি উপ-সূত্র × ৫টি = ১০টি করে মোট ৫০টি ইউনিক MCQ
export const GEN_CH3_IDEAL_GAS: Record<number, SubFormulaGenerator[]> = {
  // #11: গ্যাসের সূত্রাবলি (চাপের সূত্র ও বয়েলের সূত্র + কেলভিন রূপান্তর) (১০টি MCQ)
  11: [
    {
      formulaLabel: 'সূত্র ১: চাপের সূত্র ($P_1/T_1 = P_2/T_2$) ও কেলভিন রূপান্তর',
      generate: (rng) => {
        const cases = [
          {
            sig: 'gl-jnu25',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $4.5\\times 10^5\\,\\text{Pa}$। তাপমাত্রা বাড়িয়ে $127^\\circ\\text{C}$ করলে চাপ কত হবে? [JnU A 25-26]',
            ans: '$6\\times 10^5\\,\\text{Pa}$',
            d: ['$2.1\\times 10^6\\,\\text{Pa}$', '$3.38\\times 10^5\\,\\text{Pa}$', '$9\\times 10^5\\,\\text{Pa}$'],
            step: '$T_1=300\\,\\text{K}, T_2=400\\,\\text{K} \\implies P_2 = 4.5\\times 10^5 \\times \\frac{400}{300} = 6\\times 10^5\\,\\text{Pa}$',
          },
          {
            sig: 'gl-double',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের চাপ $P$ হলে কত তাপমাত্রায় এর চাপ দ্বিগুণ ($2P$) হবে?',
            ans: '$327^\\circ\\text{C}$ ($600\\,\\text{K}$)',
            d: ['$54^\\circ\\text{C}$', '$127^\\circ\\text{C}$', '$600^\\circ\\text{C}$'],
            step: '$T_1 = 300\\,\\text{K} \\implies T_2 = 2\\times 300 = 600\\,\\text{K} = 600 - 273 = 327^\\circ\\text{C}$',
          },
          {
            sig: 'gl-0-to-273',
            q: 'স্থির আয়তনে $0^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $2\\,\\text{atm}$। তাপমাত্রা $273^\\circ\\text{C}$ করলে চাপ কত হবে?',
            ans: '$4\\,\\text{atm}$',
            d: ['$2\\,\\text{atm}$', '$1\\,\\text{atm}$', '$6\\,\\text{atm}$'],
            step: '$T_1 = 273\\,\\text{K}, T_2 = 546\\,\\text{K} \\implies P_2 = 2 \\times \\frac{546}{273} = 4\\,\\text{atm}$',
          },
          {
            sig: 'gl-300-450',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $2\\times 10^5\\,\\text{Pa}$। তাপমাত্রা $177^\\circ\\text{C}$ করলে চাপ কত হবে?',
            ans: '$3\\times 10^5\\,\\text{Pa}$',
            d: ['$1.3\\times 10^6\\,\\text{Pa}$', '$4\\times 10^5\\,\\text{Pa}$', '$1.5\\times 10^5\\,\\text{Pa}$'],
            step: '$T_1 = 300\\,\\text{K}, T_2 = 450\\,\\text{K} \\implies P_2 = 2\\times 10^5 \\times \\frac{450}{300} = 3\\times 10^5\\,\\text{Pa}$',
          },
          {
            sig: 'kelvin-trap',
            q: 'স্থির আয়তনে $127^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $8\\,\\text{atm}$ হলে $27^\\circ\\text{C}$ তাপমাত্রায় চাপ কত হবে?',
            ans: '$6\\,\\text{atm}$',
            d: ['$1.7\\,\\text{atm}$', '$4\\,\\text{atm}$', '$10.7\\,\\text{atm}$'],
            step: '$T_1 = 400\\,\\text{K}, T_2 = 300\\,\\text{K} \\implies P_2 = 8 \\times \\frac{300}{400} = 6\\,\\text{atm}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `11-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}, \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273$',
            whyThisValue: 'সেলসিয়াস সরাসরি বসানো যাবে না—অবশ্যই $+273$ যোগ করে কেলভিনে নিতে হবে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: বয়েলের সূত্র ($PV = K$) ও আদর্শ গ্যাস',
      generate: (rng) => {
        const cases = [
          {
            sig: 'boyle-jnu16',
            q: 'স্থির তাপমাত্রায় নির্দিষ্ট ভরের আদর্শ গ্যাসের জন্য বয়েলের সূত্র কোনটি? [JnU A 16-17]',
            ans: '$PV = K$ (ধ্রুবক)',
            d: ['$P/V = K$', '$V/T = K$', '$P/T = K$'],
            step: 'স্থির তাপমাত্রায় $P \\propto 1/V \\implies PV = K$',
          },
          {
            sig: 'boyle-num',
            q: 'স্থির তাপমাত্রায় $3\\,\\text{atm}$ চাপে গ্যাসের আয়তন $4\\,\\text{L}$। চাপ দ্বিগুণ ($6\\,\\text{atm}$) করলে আয়তন কত হবে?',
            ans: '$2\\,\\text{L}$',
            d: ['$8\\,\\text{L}$', '$1\\,\\text{L}$', '$6\\,\\text{L}$'],
            step: '$P_1V_1 = P_2V_2 \\implies 3\\times 4 = 6\\times V_2 \\implies V_2 = 2\\,\\text{L}$',
          },
          {
            sig: 'boyle-graph',
            q: 'বয়েলের সূত্রে স্থির তাপমাত্রায় $P$ বনাম $V$ লেখচিত্রের আকৃতি কেমন হয়?',
            ans: 'আয়তাকার অধিবৃত্ত (Rectangular hyperbola)',
            d: ['মূলবিন্দুগামী সরলরেখা', 'বৃত্ত', 'অক্ষের সমান্তরাল সরলরেখা'],
            step: '$PV = K$ সমীকরণের $P$ বনাম $V$ লেখচিত্র আয়তাকার অধিবৃত্ত (সমোষ্ণ রেখা)',
          },
          {
            sig: 'charles-zero',
            q: 'চালর্সের সূত্রানুসারে পরম শূন্য তাপমাত্রা ($0\\,\\text{K}$)-এর মান সেলসিয়াস স্কেলে কত?',
            ans: '$-273.15^\\circ\\text{C}$',
            d: ['$0^\\circ\\text{C}$', '$273.15^\\circ\\text{C}$', '$-100^\\circ\\text{C}$'],
            step: '$0\\,\\text{K} = -273.15^\\circ\\text{C}$ তাপমাত্রায় তাত্ত্বিকভাবে আদর্শ গ্যাসের আয়তন শূন্য হয়',
          },
          {
            sig: 'r-value',
            q: 'সর্বজনীন গ্যাস ধ্রুবক $R$-এর SI এককে মান কত?',
            ans: '$8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$',
            d: ['$0.0821\\,\\text{J mol}^{-1}\\text{K}^{-1}$', '$1.38\\times 10^{-23}\\,\\text{J mol}^{-1}\\text{K}^{-1}$', '$6.02\\times 10^{23}\\,\\text{J mol}^{-1}\\text{K}^{-1}$'],
            step: 'SI এককে $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$ (লিটার-অ্যাটমস্ফিয়ার এককে $0.0821$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `11-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$PV = K \\;(\\text{স্থির } T), \\quad PV = nRT$',
            whyThisValue: 'স্থির তাপমাত্রায় চাপ ও আয়তন ব্যস্তানুপাতিক।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #12: মূল গড় বর্গ বেগ (c_rms) ও তাপমাত্রার সম্পর্ক (১০টি MCQ)
  12: [
    {
      formulaLabel: 'সূত্র ১: $c_{\\text{rms}} = \\sqrt{3RT/M} = \\sqrt{3P/\\rho}$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'crms-jnu25',
            q: 'পরম তাপমাত্রা $T$ ও মোলার ভর $M$-এর সাপেক্ষে গ্যাসের মূল গড় বর্গ বেগ ($c_{\\text{rms}}$)-এর সমীকরণ কোনটি? [JnU A 25-26]',
            ans: '$\\sqrt{\\dfrac{3RT}{M}}$',
            d: ['$\\sqrt{\\dfrac{3RT}{2M}}$', '$\\sqrt{\\dfrac{3RT}{4M}}$', '$\\dfrac{3}{2}RT$'],
            step: 'মোলার ভর $M$-এর সাপেক্ষে $c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$',
          },
          {
            sig: 'crms-rho',
            q: 'চাপ $P$ এবং ঘনত্ব $\\rho$-এর মাধ্যমে আদর্শ গ্যাসের $c_{\\text{rms}}$ কোনটি?',
            ans: '$\\sqrt{\\dfrac{3P}{\\rho}}$',
            d: ['$\\sqrt{\\dfrac{2P}{\\rho}}$', '$\\dfrac{3P}{\\rho}$', '$\\sqrt{\\dfrac{P}{3\\rho}}$'],
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies c_{\\text{rms}} = \\sqrt{\\dfrac{3P}{\\rho}}$',
          },
          {
            sig: 'crms-vs-ke',
            q: '$\\dfrac{3}{2}RT$ রাশিটি ১ মোল আদর্শ গ্যাসের কী নির্দেশ করে?',
            ans: 'মোট গড় গতিশক্তি',
            d: ['মূল গড় বর্গ বেগ ($c_{\\text{rms}}$)', 'গড় মুক্ত পথ', 'গ্যাসের চাপ'],
            step: '১ মোল আদর্শ গ্যাসের গড় রৈখিক গতিশক্তি $E_k = \\dfrac{3}{2}RT$ (বেগ নয়!)',
          },
          {
            sig: 'crms-molar',
            q: 'একই তাপমাত্রায় $\\text{H}_2$ ($M=2$) ও $\\text{O}_2$ ($M=32$) গ্যাসের $c_{\\text{rms}}$-এর অনুপাত কত?',
            ans: '$4 : 1$',
            d: ['$1 : 4$', '$16 : 1$', '$2 : 1$'],
            step: '$c_{\\text{rms}} \\propto \\dfrac{1}{\\sqrt{M}} \\implies \\dfrac{c_{\\text{H}_2}}{c_{\\text{O}_2}} = \\sqrt{\\dfrac{32}{2}} = \\sqrt{16} = 4:1$',
          },
          {
            sig: 'crms-kbt',
            q: 'বোল্টজম্যান ধ্রুবক $k_B$ ও একটি অণুর ভর $m$-এর মাধ্যমে $c_{\\text{rms}}$ কত?',
            ans: '$\\sqrt{\\dfrac{3k_B T}{m}}$',
            d: ['$\\sqrt{\\dfrac{2k_B T}{m}}$', '$\\dfrac{3}{2}k_B T$', '$\\sqrt{\\dfrac{k_B T}{3m}}$'],
            step: '$\\frac{R}{M} = \\frac{k_B}{m} \\implies c_{\\text{rms}} = \\sqrt{\\dfrac{3k_B T}{m}}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `12-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3P}{\\rho}}$',
            whyThisValue: 'হরে শুধু $M$ এবং পুরোটার ওপর বর্গমূল থাকে; $\\frac{3}{2}RT$ হলো গতিশক্তি।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: তাপমাত্রা পরিবর্তনে $c_{\\text{rms}} \\propto \\sqrt{T}$ (কেলভিন ফাঁদ)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'crms-2x-0c',
            q: 'স্বাভাবিক তাপমাত্রা ($0^\\circ\\text{C}$) থেকে কত তাপমাত্রায় উন্নীত করলে গ্যাসের $c_{\\text{rms}}$ **দ্বিগুণ** হবে?',
            ans: '$819^\\circ\\text{C}$ ($1092\\,\\text{K}$)',
            d: ['$546^\\circ\\text{C}$', '$273^\\circ\\text{C}$', '$1092^\\circ\\text{C}$'],
            step: '$T_1 = 273\\,\\text{K} \\implies T_2 = 4\\times 273 = 1092\\,\\text{K} = 1092 - 273 = 819^\\circ\\text{C}$',
          },
          {
            sig: 'crms-2x-27c',
            q: '$27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের $c_{\\text{rms}}$ দ্বিগুণ করতে হলে তাপমাত্রা কত করতে হবে?',
            ans: '$927^\\circ\\text{C}$ ($1200\\,\\text{K}$)',
            d: ['$54^\\circ\\text{C}$', '$327^\\circ\\text{C}$', '$1200^\\circ\\text{C}$'],
            step: '$T_1 = 300\\,\\text{K} \\implies T_2 = 4\\times 300 = 1200\\,\\text{K} = 927^\\circ\\text{C}$',
          },
          {
            sig: 'crms-T-4x',
            q: 'কোনো গ্যাসের পরম তাপমাত্রা $4$ গুণ করা হলে এর মূল গড় বর্গ বেগ কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', '$16$ গুণ', 'অর্ধেক'],
            step: '$c_{\\text{rms}} \\propto \\sqrt{T} \\implies \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'crms-T-9x',
            q: 'কোনো গ্যাসের পরম তাপমাত্রা $9$ গুণ বাড়লে $c_{\\text{rms}}$ কত গুণ হবে?',
            ans: '$3$ গুণ',
            d: ['$9$ গুণ', '$81$ গুণ', '$4.5$ গুণ'],
            step: '$c_{\\text{rms}} \\propto \\sqrt{T} \\implies \\sqrt{9} = 3$ গুণ',
          },
          {
            sig: 'crms-ratio-100-400',
            q: '$100\\,\\text{K}$ এবং $400\\,\\text{K}$ তাপমাত্রায় একই গ্যাসের $c_{\\text{rms}}$-এর অনুপাত কত?',
            ans: '$1 : 2$',
            d: ['$1 : 4$', '$2 : 1$', '$4 : 1$'],
            step: '$\\dfrac{c_1}{c_2} = \\sqrt{\\dfrac{100}{400}} = \\dfrac{1}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `12-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\dfrac{c_2}{c_1} = \\sqrt{\\dfrac{T_2}{T_1}} \\implies T_2 = n^2 T_1$',
            whyThisValue: 'বেগ $n$ গুণ করতে পরম তাপমাত্রা (কেলভিন) $n^2$ গুণ করতে হয়।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #13: আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপের সমীকরণ (১০টি MCQ)
  13: [
    {
      formulaLabel: 'সূত্র ১: $P = \\frac{1}{3}\\rho c^2$ ও সহগ-ঘাত যাচাই',
      generate: (rng) => {
        const cases = [
          {
            sig: 'p-jnu24',
            q: 'ঘনত্ব $\\rho$ ও মূল গড় বর্গ বেগ $c$-এর মাধ্যমে আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপের সমীকরণ কোনটি? [JnU A 24-25 S1]',
            ans: '$P = \\dfrac{1}{3}\\rho c^2$',
            d: ['$P = \\dfrac{1}{2}\\rho c^2$', '$P = \\dfrac{1}{3}\\rho c^3$', '$P = \\dfrac{2}{3}\\rho c^2$'],
            step: 'গ্যাসের গতিতত্ত্ব অনুসারে চাপের মৌলিক সমীকরণ $P = \\dfrac{1}{3}\\rho c^2$',
          },
          {
            sig: 'p-mNV',
            q: '$V$ আয়তনে $m$ ভরের $N$টি অণু $c$ মূল গড় বর্গ বেগে গতিশীল হলে প্রযুক্ত চাপ কত?',
            ans: '$P = \\dfrac{1}{3}\\dfrac{mN}{V}c^2$',
            d: ['$P = \\dfrac{1}{2}\\dfrac{mN}{V}c^2$', '$P = \\dfrac{1}{3}\\dfrac{mN}{V}c$', '$P = \\dfrac{2}{3}\\dfrac{mN}{V}c^2$'],
            step: 'ঘনত্ব $\\rho = \\dfrac{mN}{V}$ বসালে $P = \\dfrac{1}{3}\\dfrac{mN}{V}c^2$',
          },
          {
            sig: 'p-num-1',
            q: 'কোনো গ্যাসের ঘনত্ব $\\rho = 1.5\\,\\text{kg m}^{-3}$ এবং $c_{\\text{rms}} = 400\\,\\text{m s}^{-1}$ হলে গ্যাসটির চাপ কত?',
            ans: '$8\\times 10^4\\,\\text{Pa}$',
            d: ['$1.2\\times 10^5\\,\\text{Pa}$', '$2.4\\times 10^5\\,\\text{Pa}$', '$4\\times 10^4\\,\\text{Pa}$'],
            step: '$P = \\dfrac{1}{3}\\times 1.5 \\times (400)^2 = 0.5 \\times 160000 = 8\\times 10^4\\,\\text{Pa}$',
          },
          {
            sig: 'p-c-double',
            q: 'স্থির ঘনত্বে গ্যাস অণুগুলোর মূল গড় বর্গ বেগ দ্বিগুণ ($2c$) হলে প্রযুক্ত চাপ কত গুণ হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', '$8$ গুণ', 'অর্ধেক'],
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies P \\propto c^2 \\implies 2^2 = 4$ গুণ',
          },
          {
            sig: 'p-rho-double',
            q: 'স্থির তাপমাত্রায় (স্থির $c$) গ্যাসের ঘনত্ব দ্বিগুণ করা হলে চাপ কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', 'অর্ধেক', 'অপরিবর্তিত'],
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies$ স্থির $c$-এ $P \\propto \\rho$, তাই চাপ $2$ গুণ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `13-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$P = \\dfrac{1}{3}\\rho c^2 = \\dfrac{1}{3}\\dfrac{mN}{V}c^2$',
            whyThisValue: 'ত্রিমাত্রিক গতির কারণে সহগ $\\frac{1}{3}$ এবং বেগের ঘাত $c^2$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: চাপ ও একক আয়তনের গতিশক্তি ($P = \\frac{2}{3}E_v$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'p-ev-rel',
            q: 'একক আয়তনে আদর্শ গ্যাসের গতিশক্তি $E_v$ হলে গ্যাসের চাপ $P$-এর সাথে এর সম্পর্ক কোনটি?',
            ans: '$P = \\dfrac{2}{3}E_v$',
            d: ['$P = \\dfrac{1}{3}E_v$', '$P = \\dfrac{3}{2}E_v$', '$P = \\dfrac{1}{2}E_v$'],
            step: '$E_v = \\frac{1}{2}\\rho c^2$ এবং $P = \\frac{1}{3}\\rho c^2 = \\dfrac{2}{3}\\left(\\frac{1}{2}\\rho c^2\\right) = \\dfrac{2}{3}E_v$',
          },
          {
            sig: 'p-ev-num',
            q: 'একক আয়তনে কোনো আদর্শ গ্যাসের গতিশক্তি $300\\,\\text{J m}^{-3}$ হলে গ্যাসটির চাপ কত?',
            ans: '$200\\,\\text{Pa}$',
            d: ['$450\\,\\text{Pa}$', '$100\\,\\text{Pa}$', '$150\\,\\text{Pa}$'],
            step: '$P = \\dfrac{2}{3}E_v = \\dfrac{2}{3}\\times 300 = 200\\,\\text{Pa}$',
          },
          {
            sig: 'ev-from-p',
            q: 'কোনো আদর্শ গ্যাসের চাপ $10^5\\,\\text{Pa}$ হলে এর প্রতি একক আয়তনে গতিশক্তি কত?',
            ans: '$1.5\\times 10^5\\,\\text{J m}^{-3}$',
            d: ['$6.67\\times 10^4\\,\\text{J m}^{-3}$', '$3\\times 10^5\\,\\text{J m}^{-3}$', '$0.5\\times 10^5\\,\\text{J m}^{-3}$'],
            step: '$E_v = \\dfrac{3}{2}P = 1.5 \\times 10^5\\,\\text{J m}^{-3}$',
          },
          {
            sig: 'dof-mono',
            q: 'এক-পারমাণবিক আদর্শ গ্যাসের (যেমন $\\text{He}, \\text{Ne}$) স্বাধীনতার মাত্রা ($f$) কত?',
            ans: '$3$',
            d: ['$5$', '$6$', '$2$'],
            step: 'এক-পারমাণবিক গ্যাসের শুধু ৩টি রৈখিক গতির মাত্রা থাকে ($f = 3$; দ্বি-পারমাণবিক $5$)',
          },
          {
            sig: 'dof-diatomic',
            q: 'সাধারণ তাপমাত্রায় দ্বি-পারমাণবিক গ্যাসের ($\\text{O}_2, \\text{N}_2$) স্বাধীনতার মাত্রা এবং প্রতি অণুর গড় শক্তি কত?',
            ans: '$f = 5, \\; E = \\dfrac{5}{2}k_B T$',
            d: ['$f = 3, \\; E = \\dfrac{3}{2}k_B T$', '$f = 6, \\; E = 3k_B T$', '$f = 2, \\; E = k_B T$'],
            step: 'দ্বি-পারমাণবিক গ্যাসে ৩টি রৈখিক + ২টি ঘূর্ণন = ৫টি স্বাধীনতার মাত্রা, শক্তি $\\frac{5}{2}k_B T$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `13-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$P = \\dfrac{2}{3}E_v, \\quad E = \\dfrac{f}{2}k_B T$',
            whyThisValue: 'গ্যাসের চাপ একক আয়তনের গতিশক্তির দুই-তৃতীয়াংশ।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #14: গড় মুক্ত পথ (λ) ও ঘনত্ব/চাপের সম্পর্ক (১০টি MCQ)
  14: [
    {
      formulaLabel: 'সূত্র ১: গড় মুক্ত পথের সাথে ঘনত্ব ($\\rho$) ও ব্যাসের ($d$) সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mfp-jnu16',
            q: 'গ্যাস অণুর গড় মুক্ত পথ ($\\lambda$) গ্যাসের **ঘনত্বের ($\\rho$)** সাথে কীভাবে সম্পর্কিত? [JnU A 16-17]',
            ans: 'ব্যস্তানুপাতিক ($\\lambda \\propto 1/\\rho$)',
            d: ['বর্গের ব্যস্তানুপাতিক ($\\lambda \\propto 1/\\rho^2$)', 'সমানুপাতিক ($\\lambda \\propto \\rho$)', 'বর্গের সমানুপাতিক'],
            step: '$\\lambda = \\dfrac{m}{\\sqrt{2}\\pi d^2 \\rho} \\implies \\lambda \\propto \\dfrac{1}{\\rho}$ (বর্গ নয়!)',
          },
          {
            sig: 'mfp-diam',
            q: 'গ্যাস অণুর গড় মুক্ত পথ ($\\lambda$) অণুর **ব্যাসের ($d$)** সাথে কীভাবে সম্পর্কিত?',
            ans: 'বর্গের ব্যস্তানুপাতিক ($\\lambda \\propto 1/d^2$)',
            d: ['ব্যস্তানুপাতিক ($\\lambda \\propto 1/d$)', 'সমানুপাতিক ($\\lambda \\propto d$)', 'বর্গের সমানুপাতিক'],
            step: 'সূত্রে হরে $d^2$ থাকায় $\\lambda \\propto \\dfrac{1}{d^2}$',
          },
          {
            sig: 'mfp-maxwell',
            q: 'ম্যাক্সওয়েলের সূত্রানুসারে গড় মুক্ত পথের সঠিক সমীকরণ কোনটি?',
            ans: '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$',
            d: ['$\\lambda = \\dfrac{1}{\\pi d^2 n}$', '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d n}$', '$\\lambda = \\dfrac{\\sqrt{2}}{\\pi d^2 n}$'],
            step: 'সব অণু গতিশীল ধরে ম্যাক্সওয়েলের সূত্রে হরে $\\sqrt{2}$ আসে: $\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$',
          },
          {
            sig: 'mfp-rho-2x',
            q: 'কোনো গ্যাসের ঘনত্ব দ্বিগুণ ($2\\rho$) করা হলে অণুগুলোর গড় মুক্ত পথ কত গুণ হবে?',
            ans: 'অর্ধেক ($\\lambda/2$)',
            d: ['এক-চতুর্থাংশ ($\\lambda/4$)', 'দ্বিগুণ ($2\\lambda$)', 'অপরিবর্তিত'],
            step: '$\\lambda \\propto \\dfrac{1}{\\rho}$, তাই ঘনত্ব দ্বিগুণ হলে গড় মুক্ত পথ অর্ধেক হয়',
          },
          {
            sig: 'mfp-d-2x',
            q: 'একই ঘনত্বে অণুর ব্যাস দ্বিগুণ ($2d$) হলে গড় মুক্ত পথ কত গুণ হবে?',
            ans: 'এক-চতুর্থাংশ ($\\lambda/4$)',
            d: ['অর্ধেক ($\\lambda/2$)', 'চারগুণ ($4\\lambda$)', 'দ্বিগুণ ($2\\lambda$)'],
            step: '$\\lambda \\propto \\dfrac{1}{d^2} \\implies \\dfrac{1}{2^2} = \\dfrac{1}{4}$ গুণ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `14-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n} = \\dfrac{m}{\\sqrt{2}\\pi d^2 \\rho}$',
            whyThisValue: 'গড় মুক্ত পথ ঘনত্বের ব্যস্তানুপাতিক এবং ব্যাসের বর্গের ব্যস্তানুপাতিক।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: চাপ ($P$) ও তাপমাত্রার ($T$) সাথে $\\lambda$-এর সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mfp-p',
            q: 'স্থির তাপমাত্রায় গ্যাসের চাপ ($P$) বাড়ালে গড় মুক্ত পথ ($\\lambda$)-এর কী পরিবর্তন হবে?',
            ans: 'হ্রাস পাবে ($\\lambda \\propto 1/P$)',
            d: ['বৃদ্ধি পাবে', 'অপরিবর্তিত থাকবে', 'বর্গের সমানুপাতে বাড়বে'],
            step: 'স্থির তাপমাত্রায় $\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P} \\implies \\lambda \\propto \\dfrac{1}{P}$',
          },
          {
            sig: 'mfp-t',
            q: 'স্থির চাপে গ্যাসের পরম তাপমাত্রা ($T$) দ্বিগুণ করলে গড় মুক্ত পথ ($\\lambda$) কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['অর্ধেক', '$4$ গুণ', '$\\sqrt{2}$ গুণ'],
            step: 'স্থির চাপে $\\lambda \\propto T$, তাই পরম তাপমাত্রা দ্বিগুণ করলে $\\lambda$ দ্বিগুণ হয়',
          },
          {
            sig: 'mfp-clausius',
            q: 'ক্লসিয়াসের (Clausius) গড় মুক্ত পথের সমীকরণ কোনটি (একটি অণু গতিশীল ও বাকিগুলো স্থির ধরে)?',
            ans: '$\\lambda = \\dfrac{1}{\\pi d^2 n}$',
            d: ['$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$', '$\\lambda = \\dfrac{3}{4\\pi d^2 n}$', '$\\lambda = \\dfrac{1}{2\\pi d^2 n}$'],
            step: 'ক্লসিয়াসের সূত্রে $\\sqrt{2}$ থাকে না, বোল্টজম্যানে $\\frac{3}{4}$ এবং ম্যাক্সওয়েলে $\\frac{1}{\\sqrt{2}}$ থাকে',
          },
          {
            sig: 'mfp-def',
            q: 'পরপর দুটি সংঘর্ষের মধ্যবর্তী গড় দূরত্বকে কী বলে?',
            ans: 'গড় মুক্ত পথ ($\\lambda$)',
            d: ['তরঙ্গদৈর্ঘ্য', 'বিস্তার', 'দশা পার্থক্য'],
            step: 'দুটি ক্রমিক সংঘর্ষের মধ্যবর্তী গড় অতিক্রান্ত দূরত্বই গড় মুক্ত পথ',
          },
          {
            sig: 'mfp-const-v',
            q: 'আবদ্ধ পাত্রে (স্থির আয়তন ও স্থির $n$) গ্যাসের তাপমাত্রা বাড়ালে গড় মুক্ত পথের কী হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['বৃদ্ধি পাবে', 'হ্রাস পাবে', 'শূন্য হবে'],
            step: 'স্থির আয়তনে $n = N/V$ ধ্রুবক থাকায় $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$ অপরিবর্তিত থাকে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `14-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P} \\implies \\lambda \\propto \\dfrac{T}{P}$',
            whyThisValue: 'স্থির চাপে $\\lambda \\propto T$, স্থির তাপমাত্রায় $\\lambda \\propto 1/P$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #15: আর্দ্রতামিতি ও পরিমাপক যন্ত্র (১০টি MCQ)
  15: [
    {
      formulaLabel: 'সূত্র ১: হাইগ্রোমিটার বনাম হাইড্রোমিটার ও আর্দ্রতা পরিমাপ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'hygro-jnu24',
            q: 'বায়ুতে জলীয় বাষ্পের পরিমাণ বা আর্দ্রতা পরিমাপক যন্ত্রের নাম কী? [JnU A 24-25 S2]',
            ans: 'হাইগ্রোমিটার (Hygrometer)',
            d: ['হাইড্রোমিটার (Hydrometer)', 'ব্যারোমিটার (Barometer)', 'ম্যানোমিটার (Manometer)'],
            step: 'বায়ুর আর্দ্রতা মাপার যন্ত্র হলো হাইগ্রোমিটার (আর হাইড্রোমিটার দিয়ে তরলের আপেক্ষিক গুরুত্ব মাপা হয়)',
          },
          {
            sig: 'hydro-trap',
            q: 'তরলের আপেক্ষিক গুরুত্ব বা ঘনত্ব পরিমাপক যন্ত্র কোনটি?',
            ans: 'হাইড্রোমিটার (Hydrometer)',
            d: ['হাইগ্রোমিটার (Hygrometer)', 'পাইরোমিটার', 'অ্যানিমোমিটার'],
            step: 'হাইড্রোমিটার (Hydro = তরল/পানি) তরলের ঘনত্ব/আপেক্ষিক গুরুত্ব মাপে',
          },
          {
            sig: 'bulb-small-diff',
            q: 'শুষ্ক ও সিক্ত বাল্ব হাইগ্রোমিটারে দুই থার্মোমিটারের পাঠের পার্থক্য খুব **কম** হলে কী বোঝায়?',
            ans: 'বায়ুর আপেক্ষিক আর্দ্রতা খুব বেশি (বৃষ্টি/ভ্যাপসা আবহাওয়া)',
            d: ['বায়ু খুব শুষ্ক', 'আপেক্ষিক আর্দ্রতা শূন্য', 'আবহাওয়া সম্পূর্ণ পরিষ্কার থাকবে'],
            step: 'পার্থক্য কম মানে বাষ্পীভবন কম হচ্ছে $\\implies$ বায়ু জলীয় বাষ্পে প্রায় সম্পৃক্ত (উচ্চ আর্দ্রতা)',
          },
          {
            sig: 'bulb-zero-diff',
            q: 'শুষ্ক ও সিক্ত বাল্বের তাপমাত্রা সমান ($\\theta_1 = \\theta_2$) হলে আপেক্ষিক আর্দ্রতা কত?',
            ans: '$100\\%$',
            d: ['$0\\%$', '$50\\%$', '$75\\%$'],
            step: '$\\theta_1 = \\theta_2$ হলে বায়ু সম্পূর্ণ সম্পৃক্ত, তাই আপেক্ষিক আর্দ্রতা $100\\%$',
          },
          {
            sig: 'baro-sudden',
            q: 'ব্যারোমিটারের পারদ স্তম্ভের উচ্চতা হঠাৎ দ্রুত নেমে গেলে কী পূর্বাভাস পাওয়া যায়?',
            ans: 'ঝড়ের সম্ভাবনা',
            d: ['শুষ্ক ও রৌদ্রোজ্জ্বল আবহাওয়া', 'তীব্র শীত', 'কোনো পরিবর্তন নয়'],
            step: 'বায়ুচাপ হঠাৎ কমে গেলে নিম্নচাপ ও ঝড়ের পূর্বাভাস পাওয়া যায়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `15-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: 'হাইগ্রোমিটার = আর্দ্রতা, হাইড্রোমিটার = তরলের ঘনত্ব',
            whyThisValue: 'হাইগ্রো (আর্দ্রতা) বনাম হাইড্রো (তরল) পার্থক্য জবিতে অত্যন্ত গুরুত্বপূর্ণ।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: আপেক্ষিক আর্দ্রতা ($R = \\frac{f}{F}\\times 100\\%$) ও শিশিরাঙ্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rh-num-1',
            q: 'কোনো দিন শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ $f = 12\\,\\text{mm Hg}$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $F = 20\\,\\text{mm Hg}$ হলে আপেক্ষিক আর্দ্রতা কত?',
            ans: '$60\\%$',
            d: ['$40\\%$', '$80\\%$', '$166\\%$'],
            step: '$R = \\dfrac{f}{F}\\times 100\\% = \\dfrac{12}{20}\\times 100\\% = 60\\%$',
          },
          {
            sig: 'rh-num-2',
            q: '$f = 15\\,\\text{mm Hg}$ এবং $F = 25\\,\\text{mm Hg}$ হলে ওই দিনের আপেক্ষিক আর্দ্রতা কত?',
            ans: '$60\\%$',
            d: ['$75\\%$', '$50\\%$', '$40\\%$'],
            step: '$R = \\dfrac{15}{25}\\times 100\\% = 60\\%$',
          },
          {
            sig: 'rh-num-3',
            q: 'কোনো স্থানের আপেক্ষিক আর্দ্রতা $50\\%$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $18\\,\\text{mm Hg}$ হলে শিশিরাঙ্কে বাষ্পচাপ ($f$) কত?',
            ans: '$9\\,\\text{mm Hg}$',
            d: ['$36\\,\\text{mm Hg}$', '$12\\,\\text{mm Hg}$', '$6\\,\\text{mm Hg}$'],
            step: '$f = R\\times F = 0.5 \\times 18 = 9\\,\\text{mm Hg}$',
          },
          {
            sig: 'dew-point-def',
            q: 'যে তাপমাত্রায় কোনো নির্দিষ্ট আয়তনের বায়ু এর ভেতরের জলীয় বাষ্প দ্বারা সম্পৃক্ত হয় তাকে কী বলে?',
            ans: 'শিশিরাঙ্ক (Dew Point)',
            d: ['সংকট তাপমাত্রা', 'ত্রৈধ বিন্দু', 'পরম শূন্য তাপমাত্রা'],
            step: 'যে তাপমাত্রায় বায়ু সম্পৃক্ত হয়ে শিশির জমতে শুরু করে তাই শিশিরাঙ্ক',
          },
          {
            sig: 'rh-temp-rise',
            q: 'বায়ুতে জলীয় বাষ্পের পরিমাণ ($f$) স্থির রেখে তাপমাত্রা বাড়ালে আপেক্ষিক আর্দ্রতা ($R$)-এর কী হবে?',
            ans: 'হ্রাস পাবে',
            d: ['বৃদ্ধি পাবে', 'অপরিবর্তিত থাকবে', '$100\\%$ হবে'],
            step: 'তাপমাত্রা বাড়লে হরের $F$ বাড়ে, তাই $R = \\frac{f}{F}\\times 100\\%$ কমে যায়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `15-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$R = \\dfrac{f}{F}\\times 100\\%$',
            whyThisValue: '$f$ শিশিরাঙ্কে এবং $F$ বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],
};
