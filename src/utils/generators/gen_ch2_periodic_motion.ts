import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ২: পর্যায়বৃত্ত গতি (#6–#10) — প্রতিটি টাইপে ২টি উপ-সূত্র × ৫টি = ১০টি করে মোট ৫০টি ইউনিক MCQ
export const GEN_CH2_PERIODIC_MOTION: Record<number, SubFormulaGenerator[]> = {
  // #6: SHM সর্বোচ্চ গতিশক্তি ও মোট শক্তি (১০টি MCQ)
  6: [
    {
      formulaLabel: 'সূত্র ১: মোট শক্তি ও সর্বোচ্চ গতিশক্তি ($\\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'both-jnu17',
            q: 'সরল ছন্দিত স্পন্দনরত কণার **সর্বোচ্চ গতিশক্তি** কোনটি? [JnU A 17-18]',
            ans: '$\\dfrac{1}{2}kA^2$ ও $\\dfrac{1}{2}m\\omega^2 A^2$ উভয়ই',
            d: ['শুধু $\\dfrac{1}{2}kA^2$', 'শুধু $\\dfrac{1}{2}m\\omega^2 A^2$', '$kA$'],
            step: 'যেহেতু $k = m\\omega^2$, তাই $\\frac{1}{2}kA^2$ এবং $\\frac{1}{2}m\\omega^2 A^2$ উভয়ই সমতুল্য ও সঠিক',
          },
          {
            sig: 'amp-2x-jnu16',
            q: 'সরল ছন্দিত স্পন্দনরত কণার বিস্তার দ্বিগুণ ($2A$) করলে মোট যান্ত্রিক শক্তি কত গুণ হবে? [JnU A 16-17]',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', '$8$ গুণ', 'অর্ধেক'],
            step: '$E = \\frac{1}{2}kA^2 \\implies E \\propto A^2 \\implies 2^2 = 4$ গুণ',
          },
          {
            sig: 'amp-3x',
            q: 'একটি সরল ছন্দিত দোলকের বিস্তার তিনগুণ ($3A$) করলে সর্বোচ্চ গতিশক্তি কত গুণ হবে?',
            ans: '$9$ গুণ',
            d: ['$3$ গুণ', '$6$ গুণ', '$27$ গুণ'],
            step: '$E_{k(\\max)} \\propto A^2 \\implies 3^2 = 9$ গুণ',
          },
          {
            sig: 'num-kA2',
            q: '$k = 200\\,\\text{N m}^{-1}$ বল ধ্রুবক ও $A = 0.1\\,\\text{m}$ বিস্তারবিশিষ্ট স্পন্দনরত কণার মোট শক্তি কত?',
            ans: '$1\\,\\text{J}$',
            d: ['$10\\,\\text{J}$', '$2\\,\\text{J}$', '$0.5\\,\\text{J}$'],
            step: '$E = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}\\times 200 \\times (0.1)^2 = 100 \\times 0.01 = 1\\,\\text{J}$',
          },
          {
            sig: 'where-ek-max',
            q: 'সরল ছন্দিত স্পন্দনরত কণার কোন অবস্থানে গতিশক্তি সর্বোচ্চ এবং বিভবশক্তি শূন্য হয়?',
            ans: 'সাম্যাবস্থানে ($x = 0$)',
            d: ['বিস্তার অবস্থানে ($x = \\pm A$)', '$x = A/2$ অবস্থানে', '$x = A/\\sqrt{2}$ অবস্থানে'],
            step: 'সাম্যাবস্থানে ($x=0$) বেগ সর্বোচ্চ ও সরণ শূন্য হওয়ায় $E_k$ সর্বোচ্চ এবং $E_p = 0$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `6-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$E = E_{k(\\max)} = E_{p(\\max)} = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}m\\omega^2 A^2$',
            whyThisValue: '$k = m\\omega^2$ হওয়ায় উভয় রূপই অভিন্ন এবং $E \\propto A^2$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $x$ সরণে $E_k, E_p$ ও সমশক্তি অবস্থান',
      generate: (rng) => {
        const cases = [
          {
            sig: 'ek-eq-ep',
            q: 'সাম্যাবস্থান থেকে কত সরণে সরল ছন্দিত কণার গতিশক্তি ও বিভবশক্তি পরস্পর সমান ($E_k = E_p$) হয়?',
            ans: '$x = \\pm\\dfrac{A}{\\sqrt{2}}$',
            d: ['$x = \\pm\\dfrac{A}{2}$', '$x = \\pm\\dfrac{A}{4}$', '$x = \\pm A$'],
            step: '$\\frac{1}{2}kx^2 = \\frac{1}{2}E = \\frac{1}{4}kA^2 \\implies x = \\pm\\dfrac{A}{\\sqrt{2}}$',
          },
          {
            sig: 'half-amp-ep',
            q: 'বিস্তারের অর্ধেক সরণে ($x = A/2$) বিভবশক্তি মোট শক্তির কত অংশ?',
            ans: '$\\dfrac{1}{4}$ অংশ',
            d: ['$\\dfrac{1}{2}$ অংশ', '$\\dfrac{3}{4}$ অংশ', '$\\dfrac{1}{8}$ অংশ'],
            step: '$\\dfrac{E_p}{E} = \\dfrac{x^2}{A^2} = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$',
          },
          {
            sig: 'half-amp-ek',
            q: 'বিস্তারের অর্ধেক সরণে ($x = A/2$) গতিশক্তি মোট শক্তির কত অংশ?',
            ans: '$\\dfrac{3}{4}$ অংশ',
            d: ['$\\dfrac{1}{4}$ অংশ', '$\\dfrac{1}{2}$ অংশ', '$\\dfrac{3}{8}$ অংশ'],
            step: '$\\dfrac{E_k}{E} = 1 - \\dfrac{x^2}{A^2} = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$',
          },
          {
            sig: 'energy-freq',
            q: 'সরল ছন্দিত কণার কম্পাঙ্ক $f$ হলে এর গতিশক্তি বা বিভবশক্তির কম্পাঙ্ক কত হবে?',
            ans: '$2f$',
            d: ['$f$', '$f/2$', '$4f$'],
            step: 'একটি পূর্ণ দোলনে কণা সাম্যাবস্থান ও বিস্তার দুইবার অতিক্রম করে, তাই শক্তির কম্পাঙ্ক $2f$',
          },
          {
            sig: 'extreme-ep',
            q: 'বিস্তার অবস্থানে ($x = \\pm A$) সরল ছন্দিত কণার গতিশক্তি ও বিভবশক্তি যথাক্রমে কত?',
            ans: '$E_k = 0, \\; E_p = \\dfrac{1}{2}kA^2$',
            d: ['$E_k = \\dfrac{1}{2}kA^2, \\; E_p = 0$', '$E_k = E_p = \\dfrac{1}{4}kA^2$', 'উভয়ই শূন্য'],
            step: 'বিস্তার অবস্থানে বেগ $v = 0$ বলে $E_k = 0$ এবং সম্পূর্ণ শক্তি বিভবশক্তি রূপে থাকে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `6-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$E_p = \\dfrac{1}{2}kx^2, \\; E_k = \\dfrac{1}{2}k(A^2-x^2)$',
            whyThisValue: 'গতিশক্তি ও বিভবশক্তির যোগফল সর্বদা ধ্রুবক $E = \\frac{1}{2}kA^2$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #7: সরল দোলন গতির সমীকরণ থেকে f, A, v_max, a_max নির্ণয় (১০টি MCQ)
  7: [
    {
      formulaLabel: 'সূত্র ১: $y = A\\sin(\\omega t + \\delta)$ থেকে $A$ ও কম্পাঙ্ক $f$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'jnu18-freq',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির রৈখিক কম্পাঙ্ক ($f$) কত? [JnU A 18-19]',
            ans: '$\\dfrac{5}{\\pi}\\,\\text{Hz}$ (প্রায় $1.59\\,\\text{Hz}$)',
            d: ['$10\\,\\text{Hz}$', '$20\\,\\text{Hz}$', '$\\dfrac{10}{\\pi}\\,\\text{Hz}$'],
            step: '$\\omega = 10 \\implies f = \\dfrac{\\omega}{2\\pi} = \\dfrac{10}{2\\pi} = \\dfrac{5}{\\pi} \\approx 1.59\\,\\text{Hz}$',
          },
          {
            sig: 'jnu18-amp',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সরল দোলন গতির সর্বাধিক সরণ (বিস্তার) কত? [JnU A 18-19]',
            ans: '$20$ একক',
            d: ['$10$ একক', '$200$ একক', '$\\pi/6$ একক'],
            step: '$y = A\\sin(\\omega t + \\delta)$ তুলনা করে $y_{\\max} = A = 20$ একক',
          },
          {
            sig: 'eq-pi-freq',
            q: '$y = 5\\sin(8\\pi t + \\pi/3)$ সমীকরণে কণাটির কম্পাঙ্ক $f$ ও পর্যায়কাল $T$ যথাক্রমে কত?',
            ans: '$f = 4\\,\\text{Hz}, \\; T = 0.25\\,\\text{s}$',
            d: ['$f = 8\\,\\text{Hz}, \\; T = 0.125\\,\\text{s}$', '$f = 2\\,\\text{Hz}, \\; T = 0.5\\,\\text{s}$', '$f = 8\\pi\\,\\text{Hz}, \\; T = 4\\,\\text{s}$'],
            step: '$\\omega = 8\\pi \\implies f = \\dfrac{8\\pi}{2\\pi} = 4\\,\\text{Hz}$ এবং $T = \\dfrac{1}{4} = 0.25\\,\\text{s}$',
          },
          {
            sig: 'eq-20pi',
            q: '$x = 4\\cos(20\\pi t)$ সমীকরণে কণাটির কম্পাঙ্ক কত?',
            ans: '$10\\,\\text{Hz}$',
            d: ['$20\\,\\text{Hz}$', '$4\\,\\text{Hz}$', '$20\\pi\\,\\text{Hz}$'],
            step: '$\\omega = 20\\pi \\implies f = \\dfrac{20\\pi}{2\\pi} = 10\\,\\text{Hz}$',
          },
          {
            sig: 'eq-period',
            q: '$y = 12\\sin(4\\pi t - \\pi/4)$ সমীকরণের পর্যায়কাল ($T$) কত সেকেন্ড?',
            ans: '$0.5\\,\\text{s}$',
            d: ['$2\\,\\text{s}$', '$4\\,\\text{s}$', '$0.25\\,\\text{s}$'],
            step: '$\\omega = 4\\pi \\implies T = \\dfrac{2\\pi}{\\omega} = \\dfrac{2\\pi}{4\\pi} = 0.5\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `7-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$y = A\\sin(\\omega t + \\delta), \\; f = \\dfrac{\\omega}{2\\pi}, \\; T = \\dfrac{2\\pi}{\\omega}$',
            whyThisValue: '$t$-এর সহগ হলো কৌণিক কম্পাঙ্ক $\\omega$; একে $2\\pi$ দিয়ে ভাগ করে রৈখিক কম্পাঙ্ক $f$ বের করতে হয়।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: সর্বোচ্চ বেগ ($v_{\\max} = \\omega A$) ও সর্বোচ্চ ত্বরণ ($a_{\\max} = \\omega^2 A$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'jnu18-vmax',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির **সর্বোচ্চ গতিবেগ ($v_{\\max}$)** কত? [JnU A 18-19]',
            ans: '$200$ একক',
            d: ['$2000$ একক', '$20$ একক', '$100$ একক'],
            step: '$A = 20, \\; \\omega = 10 \\implies v_{\\max} = \\omega A = 10 \\times 20 = 200$ একক',
          },
          {
            sig: 'jnu18-amax',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির **সর্বোচ্চ ত্বরণ ($a_{\\max}$)** কত? [JnU A 18-19]',
            ans: '$2000$ একক',
            d: ['$200$ একক', '$400$ একক', '$1000$ একক'],
            step: '$a_{\\max} = \\omega^2 A = 10^2 \\times 20 = 2000$ একক',
          },
          {
            sig: 'vmax-2',
            q: '$y = 5\\sin(4t + \\pi/2)$ সমীকরণে সর্বোচ্চ বেগ ও সর্বোচ্চ ত্বরণ যথাক্রমে কত?',
            ans: '$20$ ও $80$ একক',
            d: ['$20$ ও $40$ একক', '$16$ ও $80$ একক', '$10$ ও $40$ একক'],
            step: '$v_{\\max} = 4\\times 5 = 20$ এবং $a_{\\max} = 4^2\\times 5 = 80$',
          },
          {
            sig: 'ratio-amax-vmax',
            q: 'কোনো সরল ছন্দিত কণার সর্বোচ্চ ত্বরণ $a_{\\max} = 60\\,\\text{m s}^{-2}$ এবং সর্বোচ্চ বেগ $v_{\\max} = 12\\,\\text{m s}^{-1}$ হলে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$5\\,\\text{rad s}^{-1}$',
            d: ['$720\\,\\text{rad s}^{-1}$', '$0.2\\,\\text{rad s}^{-1}$', '$10\\,\\text{rad s}^{-1}$'],
            step: '$\\omega = \\dfrac{a_{\\max}}{v_{\\max}} = \\dfrac{60}{12} = 5\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'vmax-pi',
            q: 'কোনো কণার বিস্তার $A = 0.5\\,\\text{m}$ এবং $\\omega = 6\\,\\text{rad s}^{-1}$ হলে এর সর্বোচ্চ ত্বরণ কত?',
            ans: '$18\\,\\text{m s}^{-2}$',
            d: ['$3\\,\\text{m s}^{-2}$', '$9\\,\\text{m s}^{-2}$', '$36\\,\\text{m s}^{-2}$'],
            step: '$a_{\\max} = \\omega^2 A = 6^2 \\times 0.5 = 36 \\times 0.5 = 18\\,\\text{m s}^{-2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `7-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A$',
            whyThisValue: 'আদি দশা $\\delta$ সর্বোচ্চ বেগ বা ত্বরণের মান বদলায় না।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #8: সেকেন্ড দোলক ও পর্যায়কালের সূত্র (১০টি MCQ)
  8: [
    {
      formulaLabel: 'সূত্র ১: সেকেন্ড দোলক ($T = 2\\,\\text{s}, L \\approx 0.993\\,\\text{m}$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'sec-len-jnu24',
            q: 'পৃথিবীতে ($g = 9.8\\,\\text{m s}^{-2}$) একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত? [JnU A 24-25 S2]',
            ans: '$0.993\\,\\text{m}$',
            d: ['$9.93\\,\\text{m}$', '$0.983\\,\\text{m}$', '$1.986\\,\\text{m}$'],
            step: '$T = 2\\,\\text{s} \\implies L = \\dfrac{g}{\\pi^2} = \\dfrac{9.8}{9.8696} \\approx 0.993\\,\\text{m}$',
          },
          {
            sig: 'sec-T',
            q: 'একটি সেকেন্ড দোলকের পূর্ণ দোলনকাল ($T$) এবং কম্পাঙ্ক ($f$) যথাক্রমে কত?',
            ans: '$T = 2\\,\\text{s}, \\; f = 0.5\\,\\text{Hz}$',
            d: ['$T = 1\\,\\text{s}, \\; f = 1\\,\\text{Hz}$', '$T = 2\\,\\text{s}, \\; f = 2\\,\\text{Hz}$', '$T = 0.5\\,\\text{s}, \\; f = 2\\,\\text{Hz}$'],
            step: 'সেকেন্ড দোলকের অর্ধদোলন $1\\,\\text{s}$, তাই পূর্ণ দোলনকাল $T = 2\\,\\text{s}$ ও $f = 1/2 = 0.5\\,\\text{Hz}$',
          },
          {
            sig: 'sec-g-pi2',
            q: 'কোনো স্থানে $g = \\pi^2\\,\\text{m s}^{-2}$ হলে সেখানে একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত?',
            ans: '$1\\,\\text{m}$',
            d: ['$2\\,\\text{m}$', '$0.5\\,\\text{m}$', '$\\pi\\,\\text{m}$'],
            step: '$L = \\dfrac{g}{\\pi^2} = \\dfrac{\\pi^2}{\\pi^2} = 1\\,\\text{m}$',
          },
          {
            sig: 'sec-moon',
            q: 'পৃথিবী থেকে একটি সেকেন্ড দোলককে চাঁদে ($g_m = g/6$) নিয়ে গেলে চাঁদেও সেকেন্ড দোলক রাখতে দৈর্ঘ্য কেমন করতে হবে?',
            ans: 'আদি দৈর্ঘ্যের $\\dfrac{1}{6}$ গুণ',
            d: ['আদি দৈর্ঘ্যের $6$ গুণ', 'অপরিবর্তিত', 'আদি দৈর্ঘ্যের $\\dfrac{1}{\\sqrt{6}}$ গুণ'],
            step: '$L = \\dfrac{g}{\\pi^2} \\implies L \\propto g$, তাই $g$ হলে $1/6$ গুণ, $L$-ও $1/6$ গুণ করতে হবে',
          },
          {
            sig: 'sec-length-4x',
            q: 'একটি সেকেন্ড দোলকের দৈর্ঘ্য $4$ গুণ করা হলে নতুন দোলনকাল কত হবে?',
            ans: '$4\\,\\text{s}$',
            d: ['$8\\,\\text{s}$', '$2\\,\\text{s}$', '$1\\,\\text{s}$'],
            step: '$T \\propto \\sqrt{L} \\implies T_2 = 2\\sqrt{4} = 2 \\times 2 = 4\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `8-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}, \\; \\text{সেকেন্ড দোলকে } T = 2\\,\\text{s} \\implies L = \\dfrac{g}{\\pi^2}$',
            whyThisValue: 'সেকেন্ড দোলকের পূর্ণ দোলনকাল $2\\,\\text{s}$ ($1\\,\\text{s}$ নয়!)।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $T = 2\\pi\\sqrt{L/g}$ — ভর-নিরপেক্ষতা ও অনুপাত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mass-jnu17',
            q: 'একটি সরল দোলকের ববের ভর দ্বিগুণ ($2m$) করা হলে এর পর্যায়কালের কী পরিবর্তন হবে? [JnU A 17-18]',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['$\\sqrt{2}$ গুণ হবে', 'দ্বিগুণ হবে', 'অর্ধেক হবে'],
            step: '$T = 2\\pi\\sqrt{L/g}$ সূত্রে ভর $m$ নেই, তাই পর্যায়কাল অপরিবর্তিত থাকে',
          },
          {
            sig: 'len-9x',
            q: 'একটি সরল দোলকের কার্যকর দৈর্ঘ্য $9$ গুণ করলে পর্যায়কাল কত গুণ হবে?',
            ans: '$3$ গুণ',
            d: ['$9$ গুণ', '$\\dfrac{1}{3}$ গুণ', '$81$ গুণ'],
            step: '$T \\propto \\sqrt{L} \\implies \\sqrt{9} = 3$ গুণ',
          },
          {
            sig: 'g-quarter',
            q: 'কোনো গ্রহে অভিকর্ষজ ত্বরণ পৃথিবীর $\\dfrac{1}{4}$ গুণ হলে সেখানে সরল দোলকের পর্যায়কাল পৃথিবীর কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$\\dfrac{1}{2}$ গুণ', '$4$ গুণ', 'অপরিবর্তিত'],
            step: '$T \\propto \\dfrac{1}{\\sqrt{g}} \\implies \\dfrac{T_2}{T_1} = \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'space-T',
            q: 'মহাকাশ স্টেশনে ওজনহীন অবস্থায় ($g = 0$) একটি সরল দোলকের পর্যায়কাল কত?',
            ans: 'অসীম ($\\infty$, দুলবে না)',
            d: ['$0\\,\\text{s}$', '$2\\,\\text{s}$', '$1\\,\\text{s}$'],
            step: '$g = 0$ হলে $T = 2\\pi\\sqrt{L/0} = \\infty$, অর্থাৎ দোলক দুলবে না',
          },
          {
            sig: 'summer-clock',
            q: 'গ্রীষ্মকালে ধাতব দণ্ডের দৈর্ঘ্য তাপীয় প্রসারণে সামান্য বেড়ে গেলে দোলক ঘড়ি কেমন চলবে?',
            ans: 'ধীরে চলবে (সময় হারাবে)',
            d: ['দ্রুত চলবে (সময় লাভ করবে)', 'সঠিক সময় দেবে', 'বন্ধ হয়ে যাবে'],
            step: '$L$ বাড়লে $T = 2\\pi\\sqrt{L/g}$ বাড়ে, অর্থাৎ প্রতিটি দোলনে বেশি সময় নেওয়ায় ঘড়ি ধীরে চলে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `8-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$',
            whyThisValue: 'সরল দোলকের পর্যায়কাল ববের ভরের ওপর নির্ভর করে না, কেবল $L$ ও $g$-এর ওপর নির্ভর করে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #9: সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ (১০টি MCQ)
  9: [
    {
      formulaLabel: 'সূত্র ১: আদর্শ ব্যবকলনীয় সমীকরণ শনাক্তকরণ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'diff-jnu15',
            q: 'নিচের কোনটি সরল ছন্দিত স্পন্দনের সঠিক ব্যবকলনীয় সমীকরণ? [JnU A 15-16]',
            ans: '$\\dfrac{d^2x}{dt^2} + \\omega^2 x = 0$',
            d: ['$\\dfrac{d^2x}{dy^2} + \\omega^2 x = 0$', '$\\dfrac{d^2x}{dt^2} + \\omega^2 t = 0$', '$\\dfrac{d^2x}{dt^2} - \\omega^2 x = 0$'],
            step: 'সময়ের সাপেক্ষে সরণের দ্বিতীয় অন্তরজের সাথে $+\\omega^2 x$ যোগফল শূন্য হয়',
          },
          {
            sig: 'diff-km',
            q: '$m$ ভর ও $k$ বল ধ্রুবকের কণার সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ কোনটি?',
            ans: '$m\\dfrac{d^2x}{dt^2} + kx = 0$',
            d: ['$m\\dfrac{d^2x}{dt^2} - kx = 0$', '$k\\dfrac{d^2x}{dt^2} + mx = 0$', '$m\\dfrac{dx}{dt} + kx = 0$'],
            step: '$F = ma = -kx \\implies m\\dfrac{d^2x}{dt^2} + kx = 0$',
          },
          {
            sig: 'acc-prop',
            q: 'সরল ছন্দিত স্পন্দনের ক্ষেত্রে ত্বরণ ($a$) ও সরণ ($x$)-এর সম্পর্ক কোনটি?',
            ans: '$a = -\\omega^2 x$',
            d: ['$a = +\\omega^2 x$', '$a = -\\omega x$', '$a = -\\omega^2 x^2$'],
            step: 'ত্বরণ সর্বদা সরণের সমানুপাতিক ও সাম্যাবস্থানমুখী ($-$ চিহ্ন)',
          },
          {
            sig: 'phase-x-a',
            q: 'সরল ছন্দিত স্পন্দনে সরণ ($x$) ও ত্বরণ ($a$)-এর মধ্যবর্তী দশা পার্থক্য কত?',
            ans: '$\\pi$ (বা $180^\\circ$)',
            d: ['$\\dfrac{\\pi}{2}$ ($90^\\circ$)', '$0^\\circ$', '$2\\pi$ ($360^\\circ$)'],
            step: '$a = -\\omega^2 x$ হওয়ায় ত্বরণ সর্বদা সরণের বিপরীত দশায় ($180^\\circ$) থাকে',
          },
          {
            sig: 'phase-x-v',
            q: 'সরল ছন্দিত স্পন্দনে সরণ ($x$) ও বেগ ($v$)-এর মধ্যবর্তী দশা পার্থক্য কত?',
            ans: '$\\dfrac{\\pi}{2}$ (বা $90^\\circ$)',
            d: ['$\\pi$ ($180^\\circ$)', '$0^\\circ$', '$\\dfrac{\\pi}{4}$ ($45^\\circ$)'],
            step: '$x = A\\sin\\omega t$ এবং $v = \\omega A\\cos\\omega t = \\omega A\\sin(\\omega t + \\pi/2)$, তাই পার্থক্য $\\pi/2$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `9-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\dfrac{d^2x}{dt^2} + \\omega^2 x = 0, \\quad a = -\\omega^2 x$',
            whyThisValue: 'হরে $dt^2$, দ্বিতীয় পদে $+\\omega^2 x$ এবং ত্বরণ-সরণের দশা পার্থক্য $\\pi$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $p\\frac{d^2x}{dt^2} + qx = 0$ থেকে $\\omega, T, f$ নির্ণয়',
      generate: (rng) => {
        const cases = [
          {
            sig: 'coeff-4-16',
            q: '$4\\dfrac{d^2x}{dt^2} + 16x = 0$ সমীকরণে কণাটির কৌণিক কম্পাঙ্ক ($\\omega$) কত?',
            ans: '$2\\,\\text{rad s}^{-1}$',
            d: ['$4\\,\\text{rad s}^{-1}$', '$16\\,\\text{rad s}^{-1}$', '$8\\,\\text{rad s}^{-1}$'],
            step: '$4$ দিয়ে ভাগ করলে $\\frac{d^2x}{dt^2} + 4x = 0 \\implies \\omega = \\sqrt{4} = 2\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-1-36',
            q: '$\\dfrac{d^2x}{dt^2} + 36x = 0$ সমীকরণে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$6\\,\\text{rad s}^{-1}$',
            d: ['$36\\,\\text{rad s}^{-1}$', '$18\\,\\text{rad s}^{-1}$', '$3\\,\\text{rad s}^{-1}$'],
            step: '$\\omega^2 = 36 \\implies \\omega = 6\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-2-50',
            q: '$2\\dfrac{d^2x}{dt^2} + 50x = 0$ হলে কণাটির কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$5\\,\\text{rad s}^{-1}$',
            d: ['$25\\,\\text{rad s}^{-1}$', '$10\\,\\text{rad s}^{-1}$', '$50\\,\\text{rad s}^{-1}$'],
            step: '$\\omega = \\sqrt{\\dfrac{50}{2}} = \\sqrt{25} = 5\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-pi2',
            q: '$\\dfrac{d^2x}{dt^2} + 16\\pi^2 x = 0$ হলে কণাটির রৈখিক কম্পাঙ্ক ($f$) কত?',
            ans: '$2\\,\\text{Hz}$',
            d: ['$4\\,\\text{Hz}$', '$16\\,\\text{Hz}$', '$8\\,\\text{Hz}$'],
            step: '$\\omega = \\sqrt{16\\pi^2} = 4\\pi \\implies f = \\dfrac{4\\pi}{2\\pi} = 2\\,\\text{Hz}$',
          },
          {
            sig: 'coeff-period',
            q: '$\\dfrac{d^2x}{dt^2} + 4\\pi^2 x = 0$ সমীকরণে কণাটির পর্যায়কাল ($T$) কত?',
            ans: '$1\\,\\text{s}$',
            d: ['$2\\,\\text{s}$', '$0.5\\,\\text{s}$', '$4\\,\\text{s}$'],
            step: '$\\omega = 2\\pi \\implies T = \\dfrac{2\\pi}{2\\pi} = 1\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `9-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$p\\dfrac{d^2x}{dt^2} + qx = 0 \\implies \\omega = \\sqrt{\\dfrac{q}{p}}$',
            whyThisValue: 'প্রথমে $p$ দিয়ে ভাগ করে আদর্শ রূপে এনে তারপর বর্গমূল নিতে হয়।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #10: স্প্রিং-ভর সিস্টেম ও শ্রেণি/সমান্তরাল সমবায় (১০টি MCQ)
  10: [
    {
      formulaLabel: 'সূত্র ১: স্প্রিং-এর পর্যায়কাল ($T = 2\\pi\\sqrt{m/k}$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'spr-moon',
            q: 'একটি স্প্রিং-ভর সিস্টেমকে পৃথিবী থেকে চাঁদে নিয়ে গেলে এর পর্যায়কাল ($T$)-এর কী পরিবর্তন হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['$\\sqrt{6}$ গুণ হবে', '$6$ গুণ হবে', '$1/\\sqrt{6}$ গুণ হবে'],
            step: 'স্প্রিং-এর $T = 2\\pi\\sqrt{m/k}$ সূত্রে $g$ নেই, তাই চাঁদেও $T$ অপরিবর্তিত থাকে',
          },
          {
            sig: 'spr-m4x',
            q: 'স্প্রিং-এ ঝোলানো বস্তুর ভর $4$ গুণ ($4m$) করলে পর্যায়কাল কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', 'অপরিবর্তিত', 'অর্ধেক'],
            step: '$T = 2\\pi\\sqrt{m/k} \\implies T \\propto \\sqrt{m} \\implies \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'spr-k4x',
            q: 'একই ভরের জন্য স্প্রিং ধ্রুবক $4$ গুণ ($4k$) করা হলে পর্যায়কাল কত গুণ হবে?',
            ans: 'অর্ধেক ($T/2$)',
            d: ['দ্বিগুণ ($2T$)', 'এক-চতুর্থাংশ ($T/4$)', 'অপরিবর্তিত'],
            step: '$T \\propto \\dfrac{1}{\\sqrt{k}} \\implies \\dfrac{1}{\\sqrt{4}} = \\dfrac{1}{2}$ গুণ',
          },
          {
            sig: 'spr-unit',
            q: 'স্প্রিং ধ্রুবক ($k$)-এর মাত্রা সমীকরণ কোনটি?',
            ans: '$[MT^{-2}]$',
            d: ['$[MLT^{-2}]$', '$[ML^{-1}T^{-2}]$', '$[MT^{-1}]$'],
            step: '$k = F/x \\implies [k] = [MLT^{-2}]/[L] = [MT^{-2}]$ (পৃষ্ঠটানের মাত্রার সমান!)',
          },
          {
            sig: 'spr-num',
            q: '$k = 100\\,\\text{N m}^{-1}$ স্প্রিং-এ $1\\,\\text{kg}$ ভর ঝোলালে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$10\\,\\text{rad s}^{-1}$',
            d: ['$100\\,\\text{rad s}^{-1}$', '$5\\,\\text{rad s}^{-1}$', '$1\\,\\text{rad s}^{-1}$'],
            step: '$\\omega = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{100}{1}} = 10\\,\\text{rad s}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `10-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$T = 2\\pi\\sqrt{\\dfrac{m}{k}}, \\quad \\omega = \\sqrt{\\dfrac{k}{m}}$',
            whyThisValue: 'স্প্রিং-এর পর্যায়কাল $g$-নিরপেক্ষ কিন্তু ভরের বর্গমূলের সমানুপাতিক।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: স্প্রিং সমবায় ও স্প্রিং কাটার শর্টকাট ($k_{\\text{part}} = nk$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'spr-parallel',
            q: '$k_1 = 20\\,\\text{N m}^{-1}$ ও $k_2 = 30\\,\\text{N m}^{-1}$ দুটি স্প্রিং **সমান্তরাল** সমবায়ে যুক্ত করলে তুল্য স্প্রিং ধ্রুবক কত?',
            ans: '$50\\,\\text{N m}^{-1}$',
            d: ['$12\\,\\text{N m}^{-1}$', '$25\\,\\text{N m}^{-1}$', '$10\\,\\text{N m}^{-1}$'],
            step: 'সমান্তরালে $k_p = k_1 + k_2 = 20 + 30 = 50\\,\\text{N m}^{-1}$',
          },
          {
            sig: 'spr-series',
            q: '$k_1 = 60\\,\\text{N m}^{-1}$ ও $k_2 = 30\\,\\text{N m}^{-1}$ দুটি স্প্রিং **শ্রেণি** সমবায়ে যুক্ত করলে তুল্য স্প্রিং ধ্রুবক কত?',
            ans: '$20\\,\\text{N m}^{-1}$',
            d: ['$90\\,\\text{N m}^{-1}$', '$45\\,\\text{N m}^{-1}$', '$30\\,\\text{N m}^{-1}$'],
            step: 'শ্রেণিতে $k_s = \\dfrac{k_1 k_2}{k_1 + k_2} = \\dfrac{60\\times 30}{60+30} = 20\\,\\text{N m}^{-1}$',
          },
          {
            sig: 'spr-cut2',
            q: '$k$ বল ধ্রুবকের একটি স্প্রিংকে সমান **২ ভাগে** কাটলে প্রতিটি অংশের বল ধ্রুবক কত হবে?',
            ans: '$2k$',
            d: ['$k/2$', '$k$', '$4k$'],
            step: 'স্প্রিং $n$ সমান ভাগে কাটলে প্রতিটি অংশের ধ্রুবক $nk \\implies 2k$',
          },
          {
            sig: 'spr-cut4',
            q: '$k$ ধ্রুবকের একটি স্প্রিংকে সমান **৪ টুকরো** করলে প্রতিটি টুকরোর বল ধ্রুবক কত হবে?',
            ans: '$4k$',
            d: ['$k/4$', '$2k$', '$16k$'],
            step: '$k_{\\text{part}} = nk = 4k$ (দৈর্ঘ্য কমলে স্প্রিং শক্ত হয়!)',
          },
          {
            sig: 'spr-series-same',
            q: '$k$ ধ্রুবকের দুটি অভিন্ন স্প্রিং শ্রেণি সমবায়ে যুক্ত করলে তুল্য বল ধ্রুবক কত হবে?',
            ans: '$\\dfrac{k}{2}$',
            d: ['$2k$', '$k$', '$4k$'],
            step: '$\\dfrac{1}{k_s} = \\dfrac{1}{k} + \\dfrac{1}{k} = \\dfrac{2}{k} \\implies k_s = \\dfrac{k}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `10-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: 'সমান্তরাল: $k_p = k_1+k_2$, শ্রেণি: $\\dfrac{1}{k_s} = \\dfrac{1}{k_1}+\\dfrac{1}{k_2}$, কাটা অংশ: $nk$',
            whyThisValue: 'স্প্রিং সমবায় রোধের সূত্রের ঠিক বিপরীত (ধারকের মতো)।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],
};
