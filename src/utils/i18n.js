// [bangla, english]
export const T = {
  tell: ['তথ্য দিন', 'Tell'], risk: ['ঝুঁকি', 'Risk'], plan: ['আজকের প্ল্যান', "Today's plan"], rep: ['রিপোর্ট', 'Report'],
  tellSub: ['আজকের গ্যাস, বিদ্যুৎ আর বিলের তথ্য দিন', "Enter today's gas, power and bill"],
  gas: ['গ্যাস চাপ', 'Gas pressure'], cut: ['লোডশেডিং (শিফটে)', 'Load-shedding (in shift)'], hr: ['ঘণ্টা', 'hrs'],
  bill: ['বিলের ছবি', 'Bill photo'], billHint: ['ছবি তুলুন বা বেছে নিন', 'Take or choose a photo'],
  aiRead: ['AI পড়েছে', 'AI read'], submit: ['জমা দিন', 'Submit'],
  queued: ['অফলাইনে সেভ হয়েছে — নেট এলে পাঠানো হবে', 'Saved offline — will send when online'],
  sent: ['জমা হয়েছে। ঝুঁকি আপডেট হয়েছে।', 'Submitted. Risk updated.'],
  online: ['অনলাইন', 'Online'], offline: ['অফলাইন · SMS চালু', 'Offline · SMS on'], toggle: ['বদলান', 'Switch'],
  area: ['এলাকার গ্যাস (১৪টি কারখানা)', 'Area gas (14 factories)'], ago: ['২০ মিনিট আগে', '20 min ago'],
  shareArea: ['আমার চাপ নাম গোপন রেখে শেয়ার করুন', 'Share my pressure anonymously'],
  riskSub: ['কোন অর্ডার দেরি হতে পারে', 'Which order may be late'],
  late: ['দেরি হতে পারে', 'May be late'], watch: ['নজরে রাখুন', 'Watch'], ok: ['ঠিক আছে', 'On track'],
  days: ['দিন', 'days'], due: ['ডেলিভারি', 'Due in'], need: ['লাগবে', 'Needs'], pcs: ['পিস', 'pcs'],
  costLate: ['দেরি হলে ক্ষতি', 'Cost if late'], lakh: ['লাখ', 'lakh'], freight: ['এয়ার ফ্রেইট/ডিসকাউন্ট', 'air freight / discount'],
  atRisk: ['ঝুঁকিতে মোট', 'Total at risk'], askBuyer: ['ক্রেতার কাছে সময় চান', 'Ask buyer for time'],
  copy: ['কপি করুন', 'Copy'], msgCopied: ['বার্তা কপি হয়েছে', 'Message copied'], copyFail: ['কপি হয়নি — নিজে সিলেক্ট করুন', 'Copy blocked — select the text'],
  seePlan: ['প্ল্যান দেখুন', 'See plan'], planSub: ['ম্যানেজার অনুমোদন দিলে লাইনে পাঠানো হবে', 'Sent to lines after manager approves'],
  forecast: ['আজকের পূর্বাভাস', "Today's forecast"], fcKey: ['বার = গ্যাস চাপ · লাল দাগ = লোডশেডিং', 'Bars = gas pressure · red strip = power cut'],
  run: ['চালান', 'Run'], svc: ['মেশিন সার্ভিস (বিদ্যুৎ বন্ধের সময়)', 'Machine service (during power cut)'],
  svcWhy: ['বিদ্যুৎ এমনিতেই বন্ধ, তাই উৎপাদন নষ্ট হয় না', 'Power is off anyway, so no output is lost'],
  later: ['কাল চালান', 'Run tomorrow'], tmrw: ['কাল', 'Tmrw'], gasGood: ['সকালে গ্যাস চাপ বেশি থাকে', 'Gas pressure is higher in the morning'],
  approve: ['অনুমোদন', 'Approve'], approved: ['অনুমোদিত ✓ সুপারভাইজারদের WhatsApp-এ পাঠানো হয়েছে (ডেমো)', 'Approved ✓ Sent to supervisors on WhatsApp (demo)'],
  edit: ['আবার তথ্য দিন', 'Change inputs'],
  repSub: ['এই মাসের হিসাব · নভেম্বর ২০২৬', 'This month · November 2026'], lost: ['বন্ধ সময়', 'Hours lost'], diesel: ['ডিজেল খরচ', 'Diesel cost'], saved: ['সাশ্রয়', 'Saved'],
  todayDiesel: ['আজকের লোডশেডিংয়ে আনুমানিক ডিজেল', "Est. diesel for today's cuts"],
  week: ['সপ্তাহ', 'Wk'], share: ['শেয়ার করুন', 'Share'], copied: ['সারাংশ কপি হয়েছে', 'Summary copied'],
  sample: ['নমুনা ডেটা · প্রোটোটাইপ', 'Sample data · prototype'],
  fabStop: ['কাপড় সরবরাহকারী বন্ধ (গ্যাস নেই)', 'Fabric supplier stopped (no gas)'],
};

export const makeT = (lang) => (k) => T[k][lang === 'bn' ? 0 : 1];
export const makeNum = (lang) => (v) => v.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-IN');
export const bnDigits = (s) => s.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
