import { BilingualText, Language } from '../types/portal';

export interface HelpQuickChip {
  id: string;
  label: BilingualText;
  query: BilingualText;
}

export interface AutoHelpReply {
  id: string;
  text: string;
  suggestComplaint: boolean;
}

interface HelpFaqRule {
  id: string;
  keywords: string[];
  answer: BilingualText;
  suggestComplaint?: boolean;
}

export const HELP_QUICK_CHIPS: HelpQuickChip[] = [
  {
    id: 'payment',
    label: { gu: 'પેમેન્ટ કેવી રીતે કરવું?', en: 'How to pay?' },
    query: { gu: 'પેમેન્ટ UPI બેંક કેવી રીતે કરવું?', en: 'How to pay with UPI or bank?' },
  },
  {
    id: 'plans',
    label: { gu: 'પ્લાન અને ફી', en: 'Plans & Prices' },
    query: { gu: 'પ્લાન અને ફી કેટલી છે?', en: 'What are the plan prices?' },
  },
  {
    id: 'utr',
    label: { gu: 'UTR / પ્લાન ચાલુ નથી થયો', en: 'Plan not activated' },
    query: { gu: 'UTR સબમિટ કર્યું પણ પ્લાન ચાલુ નથી થયો', en: 'Submitted UTR but plan not active' },
  },
  {
    id: 'login',
    label: { gu: 'વિદ્યાર્થી લોગિન', en: 'Student Login' },
    query: { gu: 'લોગિન કેવી રીતે કરવું?', en: 'How do I login as a student?' },
  },
  {
    id: 'gcert',
    label: { gu: 'GCERT ધોરણ 6–12', en: 'GCERT Std 6–12' },
    query: { gu: 'GCERT બુક નોટ્સ અને PDF કેવી રીતે વાંચવી?', en: 'How to use GCERT Std 6 to 12 notes?' },
  },
  {
    id: 'quiz',
    label: { gu: 'કરંટ અફેર્સ & ક્વિઝ', en: 'Current Affairs & Quiz' },
    query: { gu: 'કરંટ અફેર્સ અને દૈનિક ક્વિઝ', en: 'Current affairs filters and quiz' },
  },
  {
    id: 'app',
    label: { gu: 'મોબાઈલ એપ ઇન્સ્ટોલ', en: 'Install App' },
    query: { gu: 'મોબાઈલમાં એપ કેવી રીતે ઇન્સ્ટોલ કરવી?', en: 'How to install mobile app?' },
  },
];

const FAQ_RULES: HelpFaqRule[] = [
  {
    id: 'payment',
    keywords: [
      'upi',
      'pay',
      'payment',
      'bank',
      'sbi',
      'ifsc',
      'account',
      'transfer',
      'qr',
      'gpay',
      'phonepe',
      'paytm',
      'પેમેન્ટ',
      'પૈસા',
      'ખાતું',
      'બેંક',
      'ફી ભરવી',
      'ભરવું',
    ],
    answer: {
      gu: 'પેમેન્ટ કરવા માટે "પ્લાન્સ" પેજ પર જાઓ અને તમારો પ્લાન પસંદ કરો:\n• UPI ID: 7573058063@upi (GPay / PhonePe / Paytm)\n• બેંક: State Bank of India (SBI)\n• A/C No.: 34611943086\n• IFSC: SBIN0013450\n(QR કોડ બંધ છે — સીધા UPI ID અથવા SBI બેંક ખાતામાં પેમેન્ટ કરો). પેમેન્ટ કર્યા પછી Google સાઇન ઇન કરીને 12-અંકનો UTR નંબર સબમિટ કરો.',
      en: 'Go to the "Plans" page, select your plan, and pay directly via:\n• UPI ID: 7573058063@upi (GPay / PhonePe / Paytm)\n• Bank: State Bank of India (SBI)\n• A/C No.: 34611943086\n• IFSC: SBIN0013450\n(No QR code — use direct UPI ID or SBI bank transfer). Then sign in with Google and submit your 12-digit UTR / Reference ID.',
    },
  },
  {
    id: 'utr',
    keywords: [
      'utr',
      'ref',
      'reference',
      'verify',
      'verification',
      'pending',
      'approve',
      'unlock',
      'active',
      'activated',
      'not activated',
      'still pending',
      'ચાલુ',
      'અનલૉક',
      'વેરિફિકેશન',
      'મંજૂર',
      'બાકી',
      'નથી ખુલ્યું',
      'થયું નથી',
    ],
    answer: {
      gu: 'પેમેન્ટ કર્યા પછી "પ્લાન્સ" પેજમાં તમારો 12-અંકનો UTR / Reference નંબર સબમિટ કરો. એડમિન SBI સ્ટેટમેન્ટમાં UTR ચકાસીને મંજૂર (Approve) કરશે એટલે તમારો પ્લાન તરત અનલૉક થઈ જશે!\nજો 24 કલાકથી વધુ સમય થઈ ગયો હોય તો બાજુની "ફરિયાદ બોક્સ" ટેબમાં તમારો UTR નંબર લખીને ફરિયાદ મોકલો.',
      en: 'After paying, submit your 12-digit UTR / Reference number on the "Plans" page. Once the admin verifies it against the SBI statement and clicks Approve, your plan unlocks immediately.\nIf it has been pending for over 24 hours, please open the "Complaint Box" tab and share your UTR number.',
    },
    suggestComplaint: true,
  },
  {
    id: 'plans',
    keywords: [
      'plan',
      'price',
      'fee',
      'cost',
      'rupee',
      '49',
      '79',
      '129',
      '199',
      '100',
      '599',
      'bundle',
      'pass',
      'discount',
      'offer',
      'પ્લાન',
      'ફી',
      'ભાવ',
      'કિંમત',
      'કેટલા',
      'રૂપિયા',
      'ઓફર',
    ],
    answer: {
      gu: 'BharatGyanPath ના પોસાય તેવા પ્લાન્સ:\n• કરંટ અફેર્સ: 1 મહિનો ₹49 | 3 મહિના ₹79 | 6 મહિના ₹129 | 12 મહિના ₹199\n• GCERT ધોરણ 6 થી 12: દરેક ધોરણ ₹100\n• સંપૂર્ણ ધોરણ 6–12 મહા પાસ (બધા વિષયો એકસાથે): ફક્ત ₹599!\n"પ્લાન્સ" પેજ પર જઈને તરત ખરીદી શકો છો.',
      en: 'BharatGyanPath Plans:\n• Current Affairs: 1 Month ₹49 | 3 Months ₹79 | 6 Months ₹129 | 12 Months ₹199\n• GCERT Std 6–12: ₹100 per standard\n• Sampoorna 6–12 Maha Pass (all subjects & standards): ₹599 only.\nVisit the "Plans" tab to activate.',
    },
  },
  {
    id: 'login',
    keywords: [
      'login',
      'sign in',
      'signin',
      'account',
      'google',
      'logout',
      'sign out',
      'profile',
      'password',
      'otp',
      'લોગિન',
      'સાઇન ઇન',
      'એકાઉન્ટ',
      'ગૂગલ',
      'પાસવર્ડ',
      'લૉગિન',
    ],
    answer: {
      gu: 'વિદ્યાર્થી લોગિન ખૂબ જ સરળ છે:\n1. ઉપર જમણી બાજુ "સાઇન ઇન" બટન પર ક્લિક કરો.\n2. "Continue with Google" દબાવીને તમારું Google (Gmail) એકાઉન્ટ પસંદ કરો.\n3. અલગ પાસવર્ડ કે OTP ની જરૂર નથી! તમારા બુકમાર્ક, ક્વિઝ સ્કોર અને પ્લાન ક્લાઉડમાં સુરક્ષિત રહેશે.',
      en: 'Student login is simple:\n1. Click "Sign in" at the top-right header.\n2. Tap "Continue with Google" and choose your Gmail account.\n3. No separate password or OTP needed — your bookmarks, quiz scores, and active plans sync securely in the cloud.',
    },
  },
  {
    id: 'gcert',
    keywords: [
      'gcert',
      'gshseb',
      'std',
      'standard',
      'book',
      'chapter',
      'notes',
      'syllabus',
      'subject',
      '6',
      '7',
      '8',
      '9',
      '10',
      '11',
      '12',
      'ધોરણ',
      'ચોપડી',
      'પ્રકરણ',
      'નોટ્સ',
      'વિષય',
      'પાઠ',
      'અનુક્રમણિકા',
    ],
    answer: {
      gu: 'GCERT (ધોરણ 6–12) બુક-ટાઇપ નોટ્સ વાંચવા:\n1. ઉપરના મેનૂમાંથી "GCERT (6–12)" પર ક્લિક કરો.\n2. તમારું ધોરણ અને વિષય પસંદ કરો.\n3. દરેક પાઠ માટે 9-ટેબ બુક મોડ (સારાંશ, વિગતવાર નોટ્સ, સ્વાધ્યાય, MCQ પ્રેક્ટિસ, રિવિઝન, મોડેલ પેપર) ઉપલબ્ધ છે. "Prev / Next" બટનથી ચોપડીની જેમ પાઠ બદલી શકાય છે!',
      en: 'To study GCERT Std 6–12 book-style notes:\n1. Open "GCERT (6–12)" from the top navigation.\n2. Pick your standard and subject.\n3. Every syllabus chapter includes 9 tabs (Overview, Detailed Notes, Textbook Q&A, Important Qs, MCQ Practice, Short/Long Answers, Chapter Test & Revision Notes) with Prev/Next book navigation.',
    },
  },
  {
    id: 'quiz',
    keywords: [
      'quiz',
      'mcq',
      'test',
      'current',
      'affairs',
      'news',
      'date',
      'month',
      'year',
      'pdf',
      'download',
      'print',
      'save',
      'bookmark',
      'ક્વિઝ',
      'કરંટ',
      'અફેર્સ',
      'તારીખ',
      'મહિનો',
      'ડાઉનલોડ',
      'પીડીએફ',
      'સાચવેલ',
    ],
    answer: {
      gu: 'કરંટ અફેર્સ અને ક્વિઝ વાપરવાની રીત:\n• "હોમ" પર તારીખ, મહિનો, વર્ષ, વિષય અથવા પરીક્ષા (GPSC / GSSSB / Police / UPSC / SSC) મુજબ ફિલ્ટર કરો.\n• "દૈનિક ક્વિઝ" માં રોજના MCQ અને મોક ટેસ્ટ આપો — સ્કોર તરત સેવ થશે.\n• "PDF નોટ્સ" માંથી પ્રિન્ટ/PDF ડાઉનલોડ કરી શકો છો અને કોઈ પણ આર્ટિકલ બુકમાર્ક કરી "સાચવેલ" માં જોઈ શકો છો.',
      en: 'How to use Current Affairs & Quiz:\n• On "Home", filter updates by date, month, year, topic, or exam (GPSC / GSSSB / Police / UPSC / SSC).\n• Open "Daily Quiz" for practice MCQs & instant score history.\n• Visit "PDF Notes" for printable/image-based revision sheets, and bookmark articles to revisit them under "Saved".',
    },
  },
  {
    id: 'app',
    keywords: [
      'app',
      'install',
      'mobile',
      'phone',
      'android',
      'iphone',
      'pwa',
      'offline',
      'chrome',
      'એપ',
      'મોબાઈલ',
      'ઇન્સ્ટોલ',
      'ડાઉનલોડ એપ',
      'ઓફલાઈન',
    ],
    answer: {
      gu: 'BharatGyanPath ને મોબાઈલ એપ તરીકે ઇન્સ્ટોલ કરવા:\n• Android Chrome: ઉપર "એપ ઇન્સ્ટોલ કરો" બટન દબાવો (અથવા Chrome મેનૂ ⋮ → "Add to Home screen").\n• iPhone Safari: Share બટન → "Add to Home Screen" પસંદ કરો.\nએપ ઇન્સ્ટોલ થતાં ફાસ્ટ ઓપન થશે અને સાચવેલી નોટ્સ ઓફલાઈન પણ દેખાશે!',
      en: 'To install BharatGyanPath as a mobile app:\n• Android Chrome: Tap "Install App" in the header (or Chrome menu ⋮ → "Add to Home screen").\n• iPhone Safari: Tap Share → "Add to Home Screen".',
    },
  },
  {
    id: 'admin',
    keywords: [
      'admin',
      'portal',
      'dashboard',
      'manage',
      'owner',
      'notification',
      'broadcast',
      'એડમિન',
      'પોર્ટલ',
      'મેનેજ',
      'ઓર્ડર',
      'નોટિફિકેશન',
    ],
    answer: {
      gu: 'એડમિન પોર્ટલ ફક્ત અધિકૃત એડમિન માટે છે:\n• ઉપર "સાઇન ઇન" પર ક્લિક કરી bharatgyanpath88@gmail.com થી Google લોગિન કરો.\n• લોગિન થતાં જ હેડરમાં "એડમિન" બટન દેખાશે.\n• ત્યાંથી ઓર્ડર વેરિફિકેશન (Approve/Reject), વિદ્યાર્થી ડેટા, ફરિયાદ બોક્સના જવાબ અને બધા વિદ્યાર્થીઓને લાઇવ નોટિફિકેશન મોકલી શકાય છે!',
      en: 'The Admin Portal is restricted to the verified owner account:\n• Click "Sign in" and log in via Google using bharatgyanpath88@gmail.com.\n• The "Admin" button appears in the header automatically.\n• Inside, you can verify UTR orders, view registered students, reply to complaints, and broadcast live notifications.',
    },
  },
  {
    id: 'complaint',
    keywords: [
      'complain',
      'complaint',
      'issue',
      'problem',
      'error',
      'bug',
      'broken',
      'help',
      'support',
      'not working',
      'failed',
      'refund',
      'wrong',
      'ફરિયાદ',
      'સમસ્યા',
      'ભૂલ',
      'એરર',
      'મદદ',
      'ખુલતું નથી',
      'ચાલતું નથી',
      'રિફંડ',
      'ખોટું',
    ],
    answer: {
      gu: 'તમારી સમસ્યા માટે અમે દિલગીર છીએ! કૃપા કરીને આ જ બોક્સની ઉપરની "ફરિયાદ બોક્સ" ટેબ પર ક્લિક કરો, કેટેગરી પસંદ કરો (Payment / Activation / Login / GCERT / Current Affairs) અને તમારી વિગત લખીને મોકલો. એડમિન પોર્ટલમાં સીધી તમારી ફરિયાદ પહોંચશે અને જવાબ અહીં જ દેખાશે!',
      en: 'We are sorry you are facing an issue! Please switch to the "Complaint Box" tab at the top of this chat window, pick a category (Payment / Activation / Login / GCERT / Current Affairs), and submit your message. The admin receives it directly and you can track the reply right there.',
    },
    suggestComplaint: true,
  },
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'namaste', 'jay', 'kem cho', 'good morning', 'good evening', 'નમસ્તે', 'કેમ છો', 'હાય', 'હેલો'],
    answer: {
      gu: 'નમસ્તે! BharatGyanPath ઓટો મદદ ડેસ્કમાં આપનું સ્વાગત છે. પેમેન્ટ, લોગિન, પ્લાન્સ, GCERT ધોરણ 6–12 કે કરંટ અફેર્સ વિશે કંઈ પણ પૂછો — તરત જવાબ મળશે! સીધી ફરિયાદ નોંધાવવા "ફરિયાદ બોક્સ" ટેબ ખોલો.',
      en: 'Namaste! Welcome to the BharatGyanPath Auto Help Desk. Ask anything about payments, Google login, plans, GCERT Std 6–12, or Current Affairs for an instant answer — or open the "Complaint Box" tab to message the admin directly.',
    },
  },
];

export function getAutoHelpReply(rawQuery: string, lang: Language): AutoHelpReply {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) {
    return {
      id: 'empty',
      text:
        lang === 'gu'
          ? 'કૃપા કરીને તમારો પ્રશ્ન લખો અથવા નીચે આપેલા ઝડપી બટનો પર ક્લિક કરો.'
          : 'Please type your question or tap one of the quick buttons below.',
      suggestComplaint: false,
    };
  }

  let bestRule: HelpFaqRule | null = null;
  let bestScore = 0;

  for (const rule of FAQ_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length >= 5 ? 3 : 2;
      }
    }
    // Slight preference for specific topics over generic complaint/greeting keywords
    if (rule.id === 'greeting' && score > 0) score -= 1;
    if (rule.id === 'complaint' && score > 0 && bestScore > 0) continue;

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore >= 2) {
    return {
      id: bestRule.id,
      text: bestRule.answer[lang],
      suggestComplaint: Boolean(bestRule.suggestComplaint),
    };
  }

  return {
    id: 'fallback',
    text:
      lang === 'gu'
        ? 'આ પ્રશ્નનો ઓટો જવાબ મને મળ્યો નથી — ચિંતા ન કરો! ઉપરની "ફરિયાદ બોક્સ" ટેબમાં તમારી સમસ્યા લખીને મોકલો, એડમિન સીધો જવાબ આપશે. અથવા UPI પેમેન્ટ, પ્લાન, લોગિન, GCERT કે ક્વિઝ વિશે પૂછી જુઓ.'
        : 'I could not find an instant match for that question. Please open the "Complaint Box" tab above to send your message directly to the admin — or ask about UPI payment, plans, Google login, GCERT Std 6–12, or Daily Quiz.',
    suggestComplaint: true,
  };
}
