import type { ChapterMeta, PriorityTier } from '../types/physics';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'magnetism',
    nameBn: 'চৌম্বক ক্রিয়া ও চৌম্বকত্ব',
    nameEn: 'Magnetic Effects & Magnetism',
    paperInfo: '২য় পত্র, অধ্যায় ৪',
    jnuHighlight: 'জবি ৭টি প্রশ্ন (৬ MCQ + ১ Written)',
    typeCount: 5,
    shortDesc: 'চৌম্বক বল, হিস্টেরেসিস লুপ ও প্রবণতা, ভূ-চৌম্বকত্ব (বিনতি কোণ), স্বকীয় আবেশ একক ও বায়োট-স্যাভার্ট সূত্র।',
  },
  {
    id: 'periodic_motion',
    nameBn: 'পর্যায়বৃত্ত গতি',
    nameEn: 'Periodic Motion',
    paperInfo: '১ম পত্র, অধ্যায় ৮',
    jnuHighlight: 'জবি ৬টি প্রশ্ন (৫ MCQ + ১ Written)',
    typeCount: 5,
    shortDesc: 'SHM সর্বোচ্চ শক্তি, সমীকরণ থেকে f-A-v-a নির্ণয়, সেকেন্ড দোলক, ব্যবকলনীয় সমীকরণ ও স্প্রিং সমবায়।',
  },
  {
    id: 'ideal_gas',
    nameBn: 'আদর্শ গ্যাস',
    nameEn: 'Ideal Gas & Kinetic Theory',
    paperInfo: '১ম পত্র, অধ্যায় ১০',
    jnuHighlight: 'জবি ৬টি প্রশ্ন (সব MCQ)',
    typeCount: 5,
    shortDesc: 'চাপ ও বয়েলের সূত্র (কেলভিন রূপান্তর), মূল গড় বর্গ বেগ, গ্যাসের চাপ, গড় মুক্ত পথ ও হাইগ্রোমিটার।',
  },
  {
    id: 'matter_properties',
    nameBn: 'পদার্থের গাঠনিক ধর্ম',
    nameEn: 'Structural Properties of Matter',
    paperInfo: '১ম পত্র, অধ্যায় ৭',
    jnuHighlight: 'জবি ৫টি প্রশ্ন (সব MCQ)',
    typeCount: 5,
    shortDesc: 'ইয়ং-পয়সনের মাত্রা/একক, সান্দ্রতা, সংসক্তি বনাম আসঞ্জন বল, পৃষ্ঠটান ও স্টোকসের প্রান্তিক বেগ।',
  },
  {
    id: 'physical_optics',
    nameBn: 'ভৌত আলোকবিজ্ঞান',
    nameEn: 'Physical Optics',
    paperInfo: '২য় পত্র, অধ্যায় ৭',
    jnuHighlight: 'জবি ৫টি প্রশ্ন (সব MCQ)',
    typeCount: 5,
    shortDesc: 'দশা-পথ পার্থক্য, ইয়ং-এর দ্বি-চির ডোরা প্রস্থ, আলোর তরঙ্গ তত্ত্ব, তড়িৎচৌম্বকীয় বর্ণালি ও গ্রেটিং-ব্রুস্টার।',
  },
  {
    id: 'semiconductor',
    nameBn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স',
    nameEn: 'Semiconductor & Electronics',
    paperInfo: '২য় পত্র, অধ্যায় ১০',
    jnuHighlight: 'জবি ৫টি প্রশ্ন (সব MCQ)',
    typeCount: 5,
    shortDesc: 'বিশুদ্ধ বনাম বহির্জাত (SiAs ফাঁদ), তাপমাত্রায় রোধ, বাইনারি রূপান্তর, CE ট্রানজিস্টর (১৮০°) ও p-n ডায়োড।',
  },
];

export const TIER_LABELS: Record<PriorityTier, string> = {
  high: 'সর্বোচ্চ',
  medium: 'মাঝারি',
  low: 'কম',
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}
