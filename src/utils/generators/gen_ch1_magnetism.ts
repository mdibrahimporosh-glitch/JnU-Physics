import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ১: চৌম্বক ক্রিয়া ও চৌম্বকত্ব (#1–#5) — প্রতিটি টাইপে ২টি উপ-সূত্র × ৫টি = ১০টি করে মোট ৫০টি ইউনিক MCQ
export const GEN_CH1_MAGNETISM: Record<number, SubFormulaGenerator[]> = {
  // #1: গতিশীল ও স্থির আধানের উপর চৌম্বক বল (১০টি MCQ)
  1: [
    {
      formulaLabel: 'সূত্র ১: চৌম্বক বলের ভেক্টর রূপ ও শূন্য-বল শর্ত ($F_m = 0$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'vec-jnu17',
            q: 'চৌম্বকক্ষেত্রে $\\vec{v}$ বেগে গতিশীল $q$ আধানের ওপর প্রযুক্ত **চৌম্বক বলের** সঠিক সমীকরণ কোনটি? [JnU A 17-18]',
            ans: '$\\vec{F} = q(\\vec{v} \\times \\vec{B})$',
            d: ['$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$', '$\\vec{F} = q(\\vec{B} \\times \\vec{v})$', '$\\vec{F} = q(\\vec{v} \\cdot \\vec{B})$'],
            step: 'শুধু চৌম্বক বল চাইলে $\\vec{F}_m = q(\\vec{v} \\times \\vec{B})$ ($q(\\vec{E}+\\vec{v}\\times\\vec{B})$ হলো মোট লরেন্টজ বল)',
          },
          {
            sig: 'parallel-jnu25',
            q: 'একটি আধান $q$ চৌম্বকক্ষেত্র $\\vec{B}$-এর **সমান্তরালে** $v$ বেগে গতিশীল হলে এর ওপর চৌম্বক বল কত? [JnU A 25-26]',
            ans: '$0$',
            d: ['$qvB$', '$\\dfrac{qv}{B}$', '$qB$'],
            step: 'সমান্তরাল মানে $\\theta = 0^\\circ \\implies F = qvB\\sin 0^\\circ = 0$',
          },
          {
            sig: 'static-jnu15',
            q: 'সুষম চৌম্বকক্ষেত্র $\\vec{B}$-এ একটি **স্থির** আধান $q$ রাখলে এর ওপর ক্রিয়াশীল চৌম্বক বল কত? [JnU A 15-16]',
            ans: '$0$',
            d: ['$qB$', '$qE$', '$\\infty$'],
            step: 'স্থির আধানের বেগ $v = 0 \\implies F_m = q(0)B\\sin\\theta = 0$',
          },
          {
            sig: 'antiparallel',
            q: 'একটি ইলেকট্রন চৌম্বকক্ষেত্রের ঠিক বিপরীত দিকে ($180^\\circ$ কোণে) $10^6\\,\\text{m s}^{-1}$ বেগে প্রবেশ করলে চৌম্বক বল কত হবে?',
            ans: '$0\\,\\text{N}$',
            d: ['$1.6\\times 10^{-13}\\,\\text{N}$', 'সর্বোচ্চ হবে', '$-qvB$'],
            step: '$\\theta = 180^\\circ \\implies \\sin 180^\\circ = 0 \\implies F_m = 0\\,\\text{N}$',
          },
          {
            sig: 'lorentz-total',
            q: 'একই স্থানে তড়িৎক্ষেত্র $\\vec{E}$ ও চৌম্বকক্ষেত্র $\\vec{B}$ উভয়ই থাকলে গতিশীল $q$ আধানের ওপর **মোট লরেন্টজ বল** কত?',
            ans: '$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$',
            d: ['$\\vec{F} = q(\\vec{v} \\times \\vec{B})$', '$\\vec{F} = q(\\vec{E} + \\vec{v} \\cdot \\vec{B})$', '$\\vec{F} = q\\vec{E}$'],
            step: 'মোট লরেন্টজ বল = তড়িৎ বল ($q\\vec{E}$) + চৌম্বক বল ($q\\vec{v}\\times\\vec{B}$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `1-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\vec{F}_m = q(\\vec{v}\\times\\vec{B}), \\; F_m = qvB\\sin\\theta$',
            whyThisValue: 'চৌম্বক বল কেবল গতিশীল আধানে এবং ক্ষেত্রের সাথে অশূন্য $\\sin\\theta$ কোণে কাজ করে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $F_m = qvB\\sin\\theta$ গাণিতিক প্রয়োগ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'num-90',
            q: '$2\\,\\text{C}$ আধান $5\\,\\text{m s}^{-1}$ বেগে $4\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে লম্বভাবে ($90^\\circ$) প্রবেশ করলে চৌম্বক বল কত?',
            ans: '$40\\,\\text{N}$',
            d: ['$20\\,\\text{N}$', '$0\\,\\text{N}$', '$10\\,\\text{N}$'],
            step: '$F = qvB\\sin 90^\\circ = 2 \\times 5 \\times 4 \\times 1 = 40\\,\\text{N}$',
          },
          {
            sig: 'num-30',
            q: '$4\\,\\text{C}$ আধান $10\\,\\text{m s}^{-1}$ বেগে $2\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে $30^\\circ$ কোণে চললে এর ওপর চৌম্বক বল কত?',
            ans: '$40\\,\\text{N}$',
            d: ['$80\\,\\text{N}$', '$20\\,\\text{N}$', '$40\\sqrt{3}\\,\\text{N}$'],
            step: '$F = qvB\\sin 30^\\circ = 4 \\times 10 \\times 2 \\times \\frac{1}{2} = 40\\,\\text{N}$',
          },
          {
            sig: 'max-angle',
            q: 'চৌম্বকক্ষেত্রের সাথে কত কোণে গতিশীল হলে আধানের ওপর প্রযুক্ত চৌম্বক বল **সর্বোচ্চ** হয়?',
            ans: '$90^\\circ$',
            d: ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'],
            step: '$\\sin\\theta$-এর সর্বোচ্চ মান $1$ হয় যখন $\\theta = 90^\\circ$',
          },
          {
            sig: 'work-done',
            q: 'সুষম চৌম্বকক্ষেত্রে লম্বভাবে গতিশীল আধানের ওপর চৌম্বক বল দ্বারা কৃতকাজ কত?',
            ans: '$0$ (শূন্য)',
            d: ['$qvB$', '$\\frac{1}{2}mv^2$', '$qVB$'],
            step: 'চৌম্বক বল $\\vec{F}_m$ সর্বদা বেগ $\\vec{v}$-এর লম্ব ($90^\\circ$), তাই কাজ $W = Fv\\cos 90^\\circ = 0$',
          },
          {
            sig: 'num-half',
            q: 'কোনো চার্জের ওপর সর্বোচ্চ চৌম্বক বল $60\\,\\text{N}$ হলে ক্ষেত্রের সাথে $30^\\circ$ কোণে গতিশীল অবস্থায় বল কত হবে?',
            ans: '$30\\,\\text{N}$',
            d: ['$60\\,\\text{N}$', '$30\\sqrt{3}\\,\\text{N}$', '$15\\,\\text{N}$'],
            step: '$F = F_{\\max}\\sin 30^\\circ = 60 \\times \\frac{1}{2} = 30\\,\\text{N}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `1-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$F_m = qvB\\sin\\theta$',
            whyThisValue: '$\\sin 90^\\circ = 1$ হলে বল সর্বোচ্চ এবং $\\sin 30^\\circ = 1/2$ হলে সর্বোচ্চ বলের অর্ধেক।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #2: হিস্টেরেসিস লুপ ও চৌম্বক প্রবণতা (১০টি MCQ)
  2: [
    {
      formulaLabel: 'সূত্র ১: হিস্টেরেসিস লুপ, Retentivity ও Coercivity',
      generate: (rng) => {
        const cases = [
          {
            sig: 'hyst-def',
            q: 'চৌম্বক ক্ষেত্রের তীব্রতা ($H$)-এর তুলনায় চৌম্বক আবেশ ($B$) বা চুম্বকায়ন মাত্রার পিছিয়ে পড়ার ঘটনাকে কী বলে? [JnU A 24-25 S1]',
            ans: 'হিস্টেরেসিস (Hysteresis)',
            d: ['স্বকীয় আবেশ', 'চৌম্বক প্রবণতা', 'কুরি ধর্ম'],
            step: 'ফেরোচৌম্বক পদার্থে $H$-এর পরিবর্তনের তুলনায় $B$ পিছিয়ে পড়াই হিস্টেরেসিস',
          },
          {
            sig: 'hyst-area',
            q: 'হিস্টেরেসিস লুপের ($B$–$H$ চক্রের) **ক্ষেত্রফল** কী নির্দেশ করে?',
            ans: 'প্রতি চক্রে প্রতি একক আয়তনে তাপশক্তি অপচয়',
            d: ['মোট চৌম্বক ফ্লাক্স', 'চৌম্বক প্রবণতার মান', 'আবিষ্ট তড়িচ্চালক বল'],
            step: 'বদ্ধ $B$–$H$ লুপের ক্ষেত্রফল = প্রতি একক আয়তনে চুম্বকায়ন চক্রে অপচিত তাপশক্তি',
          },
          {
            sig: 'retentivity',
            q: 'চুম্বকায়ন ক্ষেত্র $H = 0$ করার পরেও ফেরোচৌম্বক পদার্থে যে অবশিষ্ট চুম্বকত্ব থেকে যায় তাকে কী বলে?',
            ans: 'ধারণক্ষমতা (Retentivity)',
            d: ['নিগ্রহ বল (Coercivity)', 'চৌম্বক প্রবণতা', 'আপেক্ষিক ভেদ্যতা'],
            step: '$H = 0$ অবস্থায় অবশিষ্ট চুম্বকত্ব ($+B_r$) হলো ধারণক্ষমতা বা Retentivity',
          },
          {
            sig: 'coercivity',
            q: 'অবশিষ্ট চুম্বকত্ব সম্পূর্ণ শূন্য করতে বিপরীত দিকে যে চৌম্বক তীব্রতা ($-H_c$) প্রয়োগ করতে হয় তাকে কী বলে?',
            ans: 'নিগ্রহ বল (Coercivity)',
            d: ['ধারণক্ষমতা (Retentivity)', 'সম্পৃক্ত চুম্বকত্ব', 'লরেন্টজ বল'],
            step: 'অবশিষ্ট চুম্বকত্ব শূন্য করতে প্রয়োজনীয় বিপরীত $H$-কে নিগ্রহ বল বা Coercivity বলে',
          },
          {
            sig: 'hyst-ferro-only',
            q: 'নিচের কোন শ্রেণির চৌম্বক পদার্থে হিস্টেরেসিস লুপ গঠিত হয়?',
            ans: 'শুধু ফেরোচৌম্বক পদার্থে',
            d: ['শুধু ডায়াচৌম্বক পদার্থে', 'শুধু প্যারাচৌম্বক পদার্থে', 'সকল পদার্থে'],
            step: 'ডোমেইন কাঠামো থাকার কারণে কেবল ফেরোচৌম্বক পদার্থই হিস্টেরেসিস প্রদর্শন করে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `2-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$B$–$H$ লুপ: $+B_r$ (Retentivity), $-H_c$ (Coercivity), ক্ষেত্রফল $\\propto$ শক্তি অপচয়',
            whyThisValue: 'হিস্টেরেসিস ফেরোচৌম্বক পদার্থের মূল বৈশিষ্ট্য।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: চৌম্বক প্রবণতা ($\\chi$) ও নরম লোহা বনাম ইস্পাত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'soft-iron-jnu15',
            q: 'নিচের কোন ফেরোচৌম্বক পদার্থটির **চৌম্বক প্রবণতা ($\\chi$)** সবচেয়ে বেশি? [JnU A 15-16]',
            ans: 'নরম লোহা',
            d: ['শক্ত লোহা (ইস্পাত)', 'নিকেল', 'কোবাল্ট'],
            step: 'নরম লোহার চৌম্বক প্রবণতা ($\\chi$) ও আপেক্ষিক ভেদ্যতা সর্বাধিক',
          },
          {
            sig: 'transformer-core',
            q: 'ট্রান্সফরমারের কোর ও তড়িৎচুম্বক তৈরিতে নরম লোহা ব্যবহার করা হয় কেন?',
            ans: 'চৌম্বক প্রবণতা বেশি ও হিস্টেরেসিস লুপ সরু (কম শক্তি অপচয়)',
            d: ['নিগ্রহ বল খুব বেশি বলে', 'স্থায়ী চুম্বকত্ব ধরে রাখে বলে', 'চৌম্বক প্রবণতা ঋণাত্মক বলে'],
            step: 'নরম লোহার লুপ সরু হওয়ায় প্রতি চক্রে তাপশক্তি অপচয় ন্যূনতম হয়',
          },
          {
            sig: 'permanent-magnet',
            q: 'স্থায়ী চুম্বক (Permanent Magnet) তৈরির জন্য কোন উপাদানটি সবচেয়ে উপযুক্ত?',
            ans: 'ইস্পাত (বেশি নিগ্রহ বল $H_c$)',
            d: ['নরম লোহা (কম $H_c$)', 'তামা (ডায়াচৌম্বক)', 'অ্যালুমিনিয়াম (প্যারাচৌম্বক)'],
            step: 'স্থায়ী চুম্বকের জন্য উচ্চ ধারণক্ষমতা ও উচ্চ নিগ্রহ বল ($H_c$) দরকার—যা ইস্পাতে আছে',
          },
          {
            sig: 'dia-chi',
            q: 'ডায়াচৌম্বক পদার্থের (যেমন বিসমাথ, তামা, পানি) চৌম্বক প্রবণতা ($\\chi$)-এর মান কেমন?',
            ans: 'ক্ষুদ্র ও ঋণাত্মক ($\\chi < 0$)',
            d: ['ক্ষুদ্র ও ধনাত্মক', 'অতি উচ্চ ও ধনাত্মক', 'শূন্য ($0$)'],
            step: 'ডায়াচৌম্বক পদার্থ চৌম্বকক্ষেত্র দ্বারা ক্ষীণভাবে বিকর্ষিত হয়, তাই $\\chi < 0$',
          },
          {
            sig: 'chi-unit',
            q: 'চৌম্বক প্রবণতা ($\\chi = I/H$)-এর SI একক কোনটি?',
            ans: 'এককহীন (কোনো একক নেই)',
            d: ['$\\text{T}$', '$\\text{A m}^{-1}$', '$\\text{Wb}$'],
            step: '$I$ ও $H$ উভয়ের একক $\\text{A m}^{-1}$ হওয়ায় $\\chi$ এককহীন ও মাত্রাহীন',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `2-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\chi = \\dfrac{I}{H}, \\; \\mu_r = 1 + \\chi$',
            whyThisValue: 'নরম লোহায় $\\chi$ সর্বাধিক ও লুপ সরু; ইস্পাতে $H_c$ বেশি।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #3: ভূ-চৌম্বকত্বের উপাদান — অনুভূমিক (B cos δ) ও উলম্ব (B sin δ) উভয় ভ্যারিয়েশন (১০টি MCQ)
  3: [
    {
      formulaLabel: 'সূত্র ১: উলম্ব ($V = B\\sin\\delta$) ও অনুভূমিক ($H = B\\cos\\delta$) উপাংশ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'v-jnu17',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 50\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 30^\\circ$ হলে **উলম্ব উপাংশ ($V$)** কত? [JnU A 17-18]',
            ans: '$25\\,\\mu\\text{T}$',
            d: ['$43.3\\,\\mu\\text{T}$', '$50\\,\\mu\\text{T}$', '$100\\,\\mu\\text{T}$'],
            step: '$V = B\\sin 30^\\circ = 50 \\times \\frac{1}{2} = 25\\,\\mu\\text{T}$ (ফাঁদ: $B\\cos 30^\\circ = 43.3\\,\\mu\\text{T}$ হলো অনুভূমিক উপাংশ!)',
          },
          {
            sig: 'h-cos60',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 60\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে **অনুভূমিক উপাংশ ($H$)** কত?',
            ans: '$30\\,\\mu\\text{T}$',
            d: ['$51.96\\,\\mu\\text{T}$', '$60\\,\\mu\\text{T}$', '$120\\,\\mu\\text{T}$'],
            step: '$H = B\\cos 60^\\circ = 60 \\times \\frac{1}{2} = 30\\,\\mu\\text{T}$',
          },
          {
            sig: 'h-cos30',
            q: 'কোনো স্থানের মোট ভূ-চৌম্বকক্ষেত্র $B = 40\\,\\mu\\text{T}$ ও বিনতি কোণ $\\delta = 30^\\circ$ হলে **অনুভূমিক উপাংশ ($H$)** কত?',
            ans: '$20\\sqrt{3}\\,\\mu\\text{T}$',
            d: ['$20\\,\\mu\\text{T}$', '$40\\,\\mu\\text{T}$', '$10\\sqrt{3}\\,\\mu\\text{T}$'],
            step: '$H = B\\cos 30^\\circ = 40 \\times \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\,\\mu\\text{T}$',
          },
          {
            sig: 'v-sin60',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 80\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে **উলম্ব উপাংশ ($V$)** কত?',
            ans: '$40\\sqrt{3}\\,\\mu\\text{T}$',
            d: ['$40\\,\\mu\\text{T}$', '$20\\sqrt{3}\\,\\mu\\text{T}$', '$80\\,\\mu\\text{T}$'],
            step: '$V = B\\sin 60^\\circ = 80 \\times \\frac{\\sqrt{3}}{2} = 40\\sqrt{3}\\,\\mu\\text{T}$',
          },
          {
            sig: 'find-B-from-H',
            q: 'কোনো স্থানে ভূ-চৌম্বকক্ষেত্রের অনুভূমিক উপাংশ $H = 20\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে মোট ক্ষেত্র $B$ কত?',
            ans: '$40\\,\\mu\\text{T}$',
            d: ['$10\\,\\mu\\text{T}$', '$20\\sqrt{3}\\,\\mu\\text{T}$', '$80\\,\\mu\\text{T}$'],
            step: '$H = B\\cos 60^\\circ \\implies 20 = B\\times\\frac{1}{2} \\implies B = 40\\,\\mu\\text{T}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `3-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$H = B\\cos\\delta, \\quad V = B\\sin\\delta$',
            whyThisValue: 'অনুভূমিকে $\\cos\\delta$ এবং উলম্বে $\\sin\\delta$ বসাতে হয়।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $\\tan\\delta = V/H$, $B = \\sqrt{H^2+V^2}$ ও মেরু-বিষুব শর্ত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'v-eq-h',
            q: 'কোনো স্থানে ভূ-চৌম্বকক্ষেত্রের অনুভূমিক ($H$) ও উলম্ব ($V$) উপাংশ পরস্পর সমান হলে বিনতি কোণ $\\delta$ কত?',
            ans: '$45^\\circ$',
            d: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            step: '$\\tan\\delta = \\dfrac{V}{H} = 1 \\implies \\delta = 45^\\circ$',
          },
          {
            sig: 'pole-dip',
            q: 'পৃথিবীর চৌম্বক মেরুতে বিনতি কোণ ($\\delta$)-এর মান কত?',
            ans: '$90^\\circ$',
            d: ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'],
            step: 'চৌম্বক মেরুতে ক্ষেত্ররেখা খাড়া (উলম্ব), তাই $H = 0$ এবং $\\delta = 90^\\circ$',
          },
          {
            sig: 'equator-dip',
            q: 'চৌম্বক বিষুবরেখায় বিনতি কোণ ($\\delta$) এবং উলম্ব উপাংশ ($V$)-এর মান কত?',
            ans: '$\\delta = 0^\\circ, \\; V = 0$',
            d: ['$\\delta = 90^\\circ, \\; H = 0$', '$\\delta = 45^\\circ, \\; V = H$', '$\\delta = 0^\\circ, \\; H = 0$'],
            step: 'বিষুবরেখায় ক্ষেত্ররেখা সম্পূর্ণ অনুভূমিক, তাই $\\delta = 0^\\circ$ এবং $V = B\\sin 0^\\circ = 0$',
          },
          {
            sig: 'pythag-345',
            q: 'কোনো স্থানে $H = 30\\,\\mu\\text{T}$ এবং $V = 40\\,\\mu\\text{T}$ হলে ওই স্থানের মোট ভূ-চৌম্বকক্ষেত্র $B$ কত?',
            ans: '$50\\,\\mu\\text{T}$',
            d: ['$70\\,\\mu\\text{T}$', '$10\\,\\mu\\text{T}$', '$35\\,\\mu\\text{T}$'],
            step: '$B = \\sqrt{H^2 + V^2} = \\sqrt{30^2 + 40^2} = \\sqrt{2500} = 50\\,\\mu\\text{T}$',
          },
          {
            sig: 'v-sqrt3-h',
            q: 'কোনো স্থানে $V = \\sqrt{3}\\,H$ হলে ওই স্থানের বিনতি কোণ $\\delta$ কত?',
            ans: '$60^\\circ$',
            d: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            step: '$\\tan\\delta = \\dfrac{V}{H} = \\sqrt{3} \\implies \\delta = 60^\\circ$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `3-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$B = \\sqrt{H^2+V^2}, \\; \\tan\\delta = \\dfrac{V}{H}$',
            whyThisValue: 'মেরুতে $\\delta=90^\\circ$, বিষুবে $\\delta=0^\\circ$ এবং $V=H$ হলে $\\delta=45^\\circ$।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #4: স্বকীয় আবেশ গুণাঙ্ক ও চৌম্বক রাশির একক রূপান্তর (১০টি MCQ)
  4: [
    {
      formulaLabel: 'সূত্র ১: হেনরি ($1\\,\\text{H}$) রূপান্তর',
      generate: (rng) => {
        const cases = [
          {
            sig: 'henry-jnu16',
            q: 'স্বকীয় আবেশ গুণাঙ্কের একক $1\\,\\text{Henry (H)}$ নিচের কোনটির সমান? [JnU A 16-17]',
            ans: '$1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$',
            d: ['$1\\,\\text{V}\\cdot\\text{A}^{-1}\\cdot\\text{s}^{-1}$', '$1\\,\\text{V}\\cdot\\text{A}\\cdot\\text{s}^{-1}$', '$1\\,\\text{V}^{-1}\\cdot\\text{s}\\cdot\\text{A}$'],
            step: '$\\varepsilon = L\\frac{dI}{dt} \\implies L = \\frac{\\varepsilon\\,dt}{dI} \\implies 1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$',
          },
          {
            sig: 'henry-ohm',
            q: 'নিচের কোনটি $1\\,\\text{Henry (H)}$-এর সমতুল্য একক?',
            ans: '$1\\,\\Omega\\cdot\\text{s}$',
            d: ['$1\\,\\Omega\\cdot\\text{s}^{-1}$', '$1\\,\\Omega^{-1}\\cdot\\text{s}$', '$1\\,\\text{W}\\cdot\\text{s}$'],
            step: '$1\\,\\text{H} = (\\text{V}/\\text{A})\\cdot\\text{s} = 1\\,\\Omega\\cdot\\text{s}$',
          },
          {
            sig: 'henry-wb',
            q: '$\\Phi = LI$ সূত্রানুসারে $1\\,\\text{Henry (H)}$ নিচের কোনটির সমান?',
            ans: '$1\\,\\text{Wb}\\cdot\\text{A}^{-1}$',
            d: ['$1\\,\\text{Wb}\\cdot\\text{A}$', '$1\\,\\text{Wb}\\cdot\\text{m}^{-2}$', '$1\\,\\text{Wb}\\cdot\\text{s}^{-1}$'],
            step: '$L = \\Phi/I \\implies 1\\,\\text{H} = 1\\,\\text{Wb}\\cdot\\text{A}^{-1}$',
          },
          {
            sig: 'ind-emf-calc',
            q: '$2\\,\\text{H}$ স্বকীয় আবেশ গুণাঙ্কের কুণ্ডলীতে প্রবাহের পরিবর্তনের হার $5\\,\\text{A s}^{-1}$ হলে আবিষ্ট তড়িচ্চালক বল কত?',
            ans: '$10\\,\\text{V}$',
            d: ['$2.5\\,\\text{V}$', '$0.4\\,\\text{V}$', '$20\\,\\text{V}$'],
            step: '$\\varepsilon = L\\dfrac{dI}{dt} = 2 \\times 5 = 10\\,\\text{V}$',
          },
          {
            sig: 'ind-energy',
            q: '$4\\,\\text{H}$ আবেশকের মধ্য দিয়ে $2\\,\\text{A}$ প্রবাহ চললে সঞ্চিত চৌম্বক শক্তি ($U = \\frac{1}{2}LI^2$) কত?',
            ans: '$8\\,\\text{J}$',
            d: ['$16\\,\\text{J}$', '$4\\,\\text{J}$', '$2\\,\\text{J}$'],
            step: '$U = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2} \\times 4 \\times 2^2 = 8\\,\\text{J}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `4-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\varepsilon = L\\dfrac{dI}{dt} \\implies 1\\,\\text{H} = \\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1} = \\Omega\\cdot\\text{s} = \\text{Wb}\\cdot\\text{A}^{-1}$',
            whyThisValue: 'সময়ের একক $\\text{s}$ লবে থাকায় ঘাত ধনাত্মক ($+1$) থাকে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: টেসলা ($\\text{T}$), ওয়েবার ($\\text{Wb}$) ও গাউস ($\\text{G}$) একক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'tesla-unit',
            q: 'চৌম্বক ক্ষেত্রের একক $1\\,\\text{Tesla (T)}$ নিচের কোনটির সমান?',
            ans: '$1\\,\\text{N A}^{-1}\\text{m}^{-1}$',
            d: ['$1\\,\\text{N A m}^{-1}$', '$1\\,\\text{N A}^{-1}\\text{m}$', '$1\\,\\text{Wb m}^2$'],
            step: '$F = IlB \\implies B = \\frac{F}{Il} \\implies 1\\,\\text{T} = 1\\,\\text{N A}^{-1}\\text{m}^{-1}$',
          },
          {
            sig: 'tesla-gauss',
            q: '$1\\,\\text{Tesla (T)}$ সমান কত গাউস ($\\text{Gauss}$)?',
            ans: '$10^4\\,\\text{G}$',
            d: ['$10^{-4}\\,\\text{G}$', '$10^3\\,\\text{G}$', '$10^6\\,\\text{G}$'],
            step: '$1\\,\\text{T} = 10^4\\,\\text{Gauss}$ (এবং $1\\,\\text{G} = 10^{-4}\\,\\text{T}$)',
          },
          {
            sig: 'weber-unit',
            q: 'চৌম্বক ফ্লাক্সের একক $1\\,\\text{Weber (Wb)}$ নিচের কোনটির সমতুল্য?',
            ans: '$1\\,\\text{T}\\cdot\\text{m}^2$ (বা $1\\,\\text{V}\\cdot\\text{s}$)',
            d: ['$1\\,\\text{T}\\cdot\\text{m}^{-2}$', '$1\\,\\text{V}\\cdot\\text{s}^{-1}$', '$1\\,\\text{A}\\cdot\\text{m}$'],
            step: '$\\Phi = BA \\implies 1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2 = 1\\,\\text{V}\\cdot\\text{s}$',
          },
          {
            sig: 'flux-calc',
            q: '$0.5\\,\\text{m}^2$ ক্ষেত্রফলের একটি তলের অভিলম্ব বরাবর $4\\,\\text{T}$ চৌম্বকক্ষেত্র অতিক্রম করলে ফ্লাক্স কত?',
            ans: '$2\\,\\text{Wb}$',
            d: ['$8\\,\\text{Wb}$', '$0\\,\\text{Wb}$', '$1\\,\\text{Wb}$'],
            step: 'অভিলম্ব বরাবর $\\theta = 0^\\circ \\implies \\Phi = BA\\cos 0^\\circ = 4 \\times 0.5 = 2\\,\\text{Wb}$',
          },
          {
            sig: 'mu0-unit',
            q: 'শূন্য মাধ্যমের চৌম্বক প্রবেশ্যতা ($\\mu_0$)-এর মান ও একক কোনটি?',
            ans: '$4\\pi \\times 10^{-7}\\,\\text{T m A}^{-1}$',
            d: ['$4\\pi \\times 10^{7}\\,\\text{T m A}^{-1}$', '$8.85 \\times 10^{-12}\\,\\text{T m A}^{-1}$', '$4\\pi \\times 10^{-7}\\,\\text{N m}^2\\text{C}^{-2}$'],
            step: '$\\mu_0 = 4\\pi\\times 10^{-7}\\,\\text{T m A}^{-1}$ (বা $\\text{H m}^{-1}$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `4-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$1\\,\\text{T} = \\text{Wb m}^{-2} = \\text{N A}^{-1}\\text{m}^{-1} = 10^4\\,\\text{G}$',
            whyThisValue: 'মূল সূত্র $F = IlB$ ও $\\Phi = BA$ থেকে সব চৌম্বক একক যাচাই করা যায়।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #5: বায়োট-স্যাভার্ট সূত্র ও পরিবাহীর উপর চৌম্বক বল (১০টি MCQ)
  5: [
    {
      formulaLabel: 'সূত্র ১: সোজা তার বনাম বৃত্তাকার কুণ্ডলীর চৌম্বকক্ষেত্র',
      generate: (rng) => {
        const cases = [
          {
            sig: 'straight-formula',
            q: 'অসীম লম্বা সোজা তড়িৎবাহী তার ($I$) থেকে $r$ লম্ব দূরত্বে চৌম্বকক্ষেত্রের সূত্র কোনটি?',
            ans: '$B = \\dfrac{\\mu_0 I}{2\\pi r}$',
            d: ['$B = \\dfrac{\\mu_0 I}{2r}$', '$B = \\dfrac{\\mu_0 I}{4\\pi r^2}$', '$B = \\dfrac{\\mu_0 I}{\\pi r}$'],
            step: 'অসীম সোজা তারের পাশে হরে $2\\pi r$ থাকে: $B = \\dfrac{\\mu_0 I}{2\\pi r}$',
          },
          {
            sig: 'coil-formula',
            q: '$N$ পাকবিশিষ্ট $r$ ব্যাসার্ধের বৃত্তাকার কুণ্ডলীর কেন্দ্রে $I$ তড়িৎ প্রবাহের জন্য চৌম্বকক্ষেত্র কত?',
            ans: '$B = \\dfrac{\\mu_0 N I}{2r}$',
            d: ['$B = \\dfrac{\\mu_0 N I}{2\\pi r}$', '$B = \\dfrac{\\mu_0 N I}{4\\pi r}$', '$B = \\dfrac{\\mu_0 I}{2r^2}$'],
            step: 'বৃত্তাকার কুণ্ডলীর কেন্দ্রে হরে $\\pi$ থাকে না: $B = \\dfrac{\\mu_0 N I}{2r}$',
          },
          {
            sig: 'straight-num',
            q: 'একটি লম্বা সোজা তারে $5\\,\\text{A}$ তড়িৎ প্রবাহিত হলে তার থেকে $0.1\\,\\text{m}$ দূরে চৌম্বকক্ষেত্র কত?',
            ans: '$10^{-5}\\,\\text{T}$',
            d: ['$10^{-6}\\,\\text{T}$', '$2\\times 10^{-5}\\,\\text{T}$', '$5\\times 10^{-7}\\,\\text{T}$'],
            step: '$B = \\dfrac{2\\times 10^{-7} I}{r} = \\dfrac{2\\times 10^{-7}\\times 5}{0.1} = 10^{-5}\\,\\text{T}$',
          },
          {
            sig: 'coil-num',
            q: '$10$ পাক ও $\\pi\\,\\text{cm}$ ব্যাসার্ধের বৃত্তাকার কুণ্ডলীতে $1\\,\\text{A}$ প্রবাহ চললে কেন্দ্রে চৌম্বকক্ষেত্র কত?',
            ans: '$2\\times 10^{-4}\\,\\text{T}$',
            d: ['$2\\times 10^{-6}\\,\\text{T}$', '$4\\pi\\times 10^{-4}\\,\\text{T}$', '$10^{-4}\\,\\text{T}$'],
            step: '$B = \\dfrac{4\\pi\\times 10^{-7} \\times 10 \\times 1}{2 \\times \\pi \\times 10^{-2}} = 2\\times 10^{-4}\\,\\text{T}$',
          },
          {
            sig: 'dist-double',
            q: 'একটি লম্বা সোজা তার থেকে দূরত্ব দ্বিগুণ ($2r$) করলে চৌম্বকক্ষেত্র $B$ কত গুণ হবে?',
            ans: 'অর্ধেক ($B/2$)',
            d: ['এক-চতুর্থাংশ ($B/4$)', 'দ্বিগুণ ($2B$)', 'অপরিবর্তিত'],
            step: 'সোজা তারের জন্য $B \\propto \\frac{1}{r}$, তাই $r$ দ্বিগুণ হলে $B$ অর্ধেক হয়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `5-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: 'সোজা তার: $B = \\dfrac{\\mu_0 I}{2\\pi r}$, বৃত্তাকার কুণ্ডলী: $B = \\dfrac{\\mu_0 NI}{2r}$',
            whyThisValue: 'সোজা তারে হরে $2\\pi r$ এবং বৃত্তাকার কেন্দ্রে $2r$ থাকে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: প্রবাহী তারের ওপর বল ($F = IlB\\sin\\theta$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'wire-vec',
            q: 'চৌম্বকক্ষেত্র $\\vec{B}$-এ স্থাপিত $I$ প্রবাহী $\\vec{l}$ দৈর্ঘ্যের তারের ওপর চৌম্বক বলের সূত্র কোনটি?',
            ans: '$\\vec{F} = I(\\vec{l} \\times \\vec{B})$',
            d: ['$\\vec{F} = I(\\vec{B} \\times \\vec{l})$', '$\\vec{F} = I(\\vec{l} \\cdot \\vec{B})$', '$\\vec{F} = \\dfrac{Il}{B}$'],
            step: 'প্রবাহী পরিবাহীর ওপর চৌম্বক বল $\\vec{F} = I(\\vec{l}\\times\\vec{B})$',
          },
          {
            sig: 'wire-90',
            q: '$2\\,\\text{m}$ লম্বা তারে $3\\,\\text{A}$ প্রবাহ চলার সময় $0.5\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে লম্বভাবে রাখলে বল কত?',
            ans: '$3\\,\\text{N}$',
            d: ['$6\\,\\text{N}$', '$1.5\\,\\text{N}$', '$0\\,\\text{N}$'],
            step: '$F = IlB\\sin 90^\\circ = 3 \\times 2 \\times 0.5 \\times 1 = 3\\,\\text{N}$',
          },
          {
            sig: 'wire-30',
            q: '$4\\,\\text{m}$ তারে $5\\,\\text{A}$ প্রবাহ $2\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে $30^\\circ$ কোণে থাকলে বল কত?',
            ans: '$20\\,\\text{N}$',
            d: ['$40\\,\\text{N}$', '$10\\,\\text{N}$', '$20\\sqrt{3}\\,\\text{N}$'],
            step: '$F = IlB\\sin 30^\\circ = 5 \\times 4 \\times 2 \\times \\frac{1}{2} = 20\\,\\text{N}$',
          },
          {
            sig: 'parallel-same',
            q: 'দুটি সমান্তরাল পরিবাহী তারের মধ্য দিয়ে **একই দিকে** তড়িৎ প্রবাহিত হলে তার দুটি পরস্পরকে কী করবে?',
            ans: 'আকর্ষণ করবে',
            d: ['বিকর্ষণ করবে', 'কোনো বল ক্রিয়া করবে না', 'ঘুরতে থাকবে'],
            step: 'সমান্তরাল তারে একইমুখী প্রবাহ পরস্পরকে আকর্ষণ করে এবং বিপরীতমুখী প্রবাহ বিকর্ষণ করে',
          },
          {
            sig: 'parallel-opp',
            q: 'দুটি সমান্তরাল তারে **বিপরীত দিকে** তড়িৎ প্রবাহ চললে তাদের মধ্যকার চৌম্বক বল কেমন হবে?',
            ans: 'বিকর্ষণধর্মী',
            d: ['আকর্ষণধর্মী', 'শূন্য', 'স্পর্শকীয়'],
            step: 'বিপরীতমুখী তড়িৎ প্রবাহী সমান্তরাল তার দুটি পরস্পরকে বিকর্ষণ করে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `5-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: '$\\vec{F} = I(\\vec{l}\\times\\vec{B}), \\; F = IlB\\sin\\theta$',
            whyThisValue: 'একইমুখী সমান্তরাল প্রবাহ আকর্ষণ এবং বিপরীতমুখী প্রবাহ বিকর্ষণ করে।',
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],
};
