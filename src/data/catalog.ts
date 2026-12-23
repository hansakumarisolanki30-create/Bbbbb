import { Article, Exam, PlanTier, Topic } from '../types/portal';
import { ARCHIVE_2026_ARTICLES } from './archive2026';
import { DAILY_DEC_2026_ARTICLES } from './dailyDec2026';

export const TOPICS: Topic[] = [
  { id: 'gujarat', name: { gu: 'ગુજરાત વિશેષ', en: 'Gujarat Special' }, iconKey: 'map-pin', accentColor: '#DC2626' },
  { id: 'awards', name: { gu: 'પુરસ્કાર અને સન્માન', en: 'Awards & Honours' }, iconKey: 'award', accentColor: '#D97706' },
  { id: 'indices', name: { gu: 'સૂચકાંકો અને અહેવાલો', en: 'Indices & Reports' }, iconKey: 'bar-chart', accentColor: '#2563EB' },
  { id: 'schemes', name: { gu: 'યોજનાઓ', en: 'Schemes' }, iconKey: 'layers', accentColor: '#059669' },
  { id: 'polity', name: { gu: 'રાજ્યવ્યવસ્થા', en: 'Polity & Governance' }, iconKey: 'landmark', accentColor: '#7C3AED' },
  { id: 'economy', name: { gu: 'અર્થતંત્ર', en: 'Economy' }, iconKey: 'indian-rupee', accentColor: '#0D9488' },
  { id: 'science', name: { gu: 'વિજ્ઞાન અને ટેકનોલોજી', en: 'Science & Tech' }, iconKey: 'cpu', accentColor: '#0284C7' },
  { id: 'defence', name: { gu: 'સંરક્ષણ', en: 'Defence' }, iconKey: 'shield', accentColor: '#B91C1C' },
  { id: 'environment', name: { gu: 'પર્યાવરણ', en: 'Environment' }, iconKey: 'leaf', accentColor: '#16A34A' },
  { id: 'sports', name: { gu: 'રમતગમત', en: 'Sports' }, iconKey: 'trophy', accentColor: '#EA580C' },
  { id: 'culture', name: { gu: 'કલા અને સંસ્કૃતિ', en: 'Art & Culture' }, iconKey: 'palette', accentColor: '#9333EA' },
  { id: 'national', name: { gu: 'રાષ્ટ્રીય', en: 'National' }, iconKey: 'flag', accentColor: '#E11D48' },
  { id: 'international', name: { gu: 'આંતરરાષ્ટ્રીય', en: 'International' }, iconKey: 'globe', accentColor: '#0369A1' },
  { id: 'persons', name: { gu: 'વ્યક્તિવિશેષ', en: 'Personalities' }, iconKey: 'user', accentColor: '#4F46E5' },
  { id: 'days', name: { gu: 'દિન વિશેષ', en: 'Important Days' }, iconKey: 'calendar', accentColor: '#0F766E' },
  { id: 'other', name: { gu: 'અન્ય', en: 'Miscellaneous' }, iconKey: 'sparkles', accentColor: '#475569' },
];

export const EXAMS: Exam[] = [
  {
    id: 'UPSC_CSE',
    shortLabel: 'UPSC CSE',
    fullLabel: { gu: 'યુપીએસસી સિવિલ સર્વિસીસ', en: 'UPSC Civil Services (Prelims & Mains)' },
    subtitle: { gu: 'યુપીએસસી સિવિલ સર્વિસીસ', en: 'IAS / IPS / IFS Prelims & Mains' },
  },
  {
    id: 'GPSC_CLASS_1_2',
    shortLabel: 'GPSC 1 & 2',
    fullLabel: { gu: 'જીપીએસસી વર્ગ ૧ અને ૨', en: 'GPSC Class 1 & 2 (GAS / GCS)' },
    subtitle: { gu: 'જીપીએસસી વર્ગ ૧ અને ૨', en: 'GAS / GCS Prelims & Mains' },
  },
  {
    id: 'GPSC_DYSO',
    shortLabel: 'GPSC DySO',
    fullLabel: { gu: 'જીપીએસસી નાયબ સેક્શન અધિકારી (વર્ગ ૩)', en: 'GPSC Deputy Section Officer (DySO)' },
    subtitle: { gu: 'જીપીએસસી નાયબ સેક્શન અધિકારી (વર્ગ ૩)', en: 'Class 3 Prelims & Mains' },
  },
  {
    id: 'GPSC_STI',
    shortLabel: 'GPSC STI',
    fullLabel: { gu: 'જીપીએસસી રાજ્ય વેરા નિરીક્ષક (વર્ગ ૩)', en: 'GPSC State Tax Inspector (STI)' },
    subtitle: { gu: 'જીપીએસસી રાજ્ય વેરા નિરીક્ષક (વર્ગ ૩)', en: 'State Tax Inspector Class 3' },
  },
  {
    id: 'GPSC_RFO_ACF',
    shortLabel: 'GPSC RFO / ACF',
    fullLabel: { gu: 'જીપીએસસી રેન્જ ફોરેસ્ટ ઓફિસર / મદદનીશ વન સંરક્ષક', en: 'GPSC RFO / ACF' },
    subtitle: { gu: 'જીપીએસસી રેન્જ ફોરેસ્ટ ઓફિસર', en: 'Range Forest Officer / ACF' },
  },
  {
    id: 'GSSSB_CCE',
    shortLabel: 'GSSSB CCE',
    fullLabel: { gu: 'ગૌણ સેવા પસંદગી મંડળ સંયુક્ત સ્પર્ધાત્મક પરીક્ષા (CCE)', en: 'GSSSB Combined Competitive Exam (CCE)' },
    subtitle: { gu: 'ગૌણ સેવા પસંદગી મંડળ CCE', en: 'Class 3 Group A & B' },
  },
  {
    id: 'GPRB_POLICE',
    shortLabel: 'Constable / PSI',
    fullLabel: { gu: 'ગુજરાત પોલીસ — લોકરક્ષક / કોન્સ્ટેબલ અને પીએસઆઈ', en: 'Gujarat Police Constable & PSI' },
    subtitle: { gu: 'ગુજરાત પોલીસ — લોકરક્ષક / PSI', en: 'LRD Constable & PSI Recruitment' },
  },
  {
    id: 'FOREST_GUARD',
    shortLabel: 'Forest Guard',
    fullLabel: { gu: 'વનરક્ષક (ફોરેસ્ટ ગાર્ડ)', en: 'Gujarat Forest Guard (Vanrakshak)' },
    subtitle: { gu: 'વનરક્ષક (ફોરેસ્ટ ગાર્ડ)', en: 'Beat Guard Class 3' },
  },
  {
    id: 'TALATI',
    shortLabel: 'Talati cum Mantri',
    fullLabel: { gu: 'તલાટી કમ મંત્રી', en: 'GPSSB Talati cum Mantri' },
    subtitle: { gu: 'તલાટી કમ મંત્રી', en: 'Panchayat Cadre Class 3' },
  },
  {
    id: 'JR_CLERK',
    shortLabel: 'Panchayat Jr Clerk',
    fullLabel: { gu: 'પંચાયત જુનિયર ક્લાર્ક', en: 'GPSSB Panchayat Junior Clerk' },
    subtitle: { gu: 'પંચાયત જુનિયર ક્લાર્ક', en: 'District Panchayat Cadre' },
  },
  {
    id: 'REVENUE_TALATI',
    shortLabel: 'Revenue Talati',
    fullLabel: { gu: 'મહેસૂલ તલાટી', en: 'Revenue Talati Class 3' },
    subtitle: { gu: 'મહેસૂલ તલાટી', en: 'Revenue Department Gujarat' },
  },
  {
    id: 'MUNICIPAL',
    shortLabel: 'Municipal Corp.',
    fullLabel: { gu: 'મહાનગરપાલિકા ભરતી પરીક્ષાઓ', en: 'Municipal Corporation Exams (AMC/SMC/VMC)' },
    subtitle: { gu: 'મહાનગરપાલિકા ભરતી પરીક્ષાઓ', en: 'Junior Clerk & Technical Posts' },
  },
  {
    id: 'MPHW_FHW',
    shortLabel: 'MPHW / FHW / SI',
    fullLabel: { gu: 'મલ્ટી પર્પઝ હેલ્થ વર્કર / ફીમેલ હેલ્થ વર્કર / સેનિટરી ઇન્સ્પેક્ટર', en: 'MPHW / FHW / Sanitary Inspector' },
    subtitle: { gu: 'હેલ્થ વર્કર અને સેનિટરી ઇન્સ્પેક્ટર', en: 'Health Cadre Exams' },
  },
  {
    id: 'GRAM_SEVAK',
    shortLabel: 'Gram Sevak',
    fullLabel: { gu: 'ગ્રામ સેવક', en: 'GPSSB Gram Sevak' },
    subtitle: { gu: 'ગ્રામ સેવક', en: 'Agriculture & Rural Development' },
  },
  {
    id: 'RRB_NTPC',
    shortLabel: 'RRB NTPC',
    fullLabel: { gu: 'રેલવે NTPC', en: 'Railway RRB NTPC' },
    subtitle: { gu: 'રેલવે NTPC', en: 'Non-Technical Popular Categories' },
  },
  {
    id: 'RAILWAY',
    shortLabel: 'Railway',
    fullLabel: { gu: 'રેલવે ભરતી પરીક્ષાઓ (ગ્રુપ D, ALP, ટેક્નિશિયન)', en: 'Railway Group D / ALP / Technician' },
    subtitle: { gu: 'રેલવે ભરતી પરીક્ષાઓ', en: 'RRB Group D, ALP & Technician' },
  },
  {
    id: 'SSC_CHSL',
    shortLabel: 'SSC CHSL',
    fullLabel: { gu: 'SSC CHSL અને CGL', en: 'SSC CHSL / CGL / MTS' },
    subtitle: { gu: 'SSC CHSL / CGL', en: 'Staff Selection Commission' },
  },
];

export const ARTICLES: Article[] = [
  ...DAILY_DEC_2026_ARTICLES,
  {
    id: 'art-saf-flight-2026',
    slug: 'air-india-first-international-flight-indigenous-saf-iocl-panipat-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'environment',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'GPRB_POLICE', 'RRB_NTPC', 'SSC_CHSL'],
    isImp: true,
    forYouRank: 100,
    readMinutes: 4,
    scope: 'national',
    sourceNote: {
      gu: 'સત્તાવાર સરકારી સ્ત્રોતો (PIB) પરથી ચકાસાયેલ',
      en: 'Verified from official government sources (PIB)',
    },
    imageUrl: '/src/assets/images/ca_saf_aviation_india_1797587536101.jpg',
    visualTheme: {
      badgeText: { gu: 'સ્વદેશી SAF ફ્લાઇટ', en: 'Indigenous SAF Flight' },
      highlightValue: 'AI2015',
      subCaption: { gu: 'IOCL પાણીપત · CORSIA', en: 'IOCL Panipat · CORSIA' },
      gradientFrom: '#0F766E',
      gradientTo: '#1E3A8A',
    },
    title: {
      gu: 'એર ઇન્ડિયાએ IOCLના પાણીપત એકમમાં બનેલા સ્વદેશી ટકાઉ ઉડ્ડયન ઇંધણ (SAF) સાથે ભારતની પ્રથમ આંતરરાષ્ટ્રીય વાણિજ્યિક ફ્લાઇટ ચલાવી',
      en: 'Air India Operates India’s First International Commercial Flight Using Indigenous Sustainable Aviation Fuel (SAF) from IOCL Panipat',
    },
    inShort: {
      gu: '18 ડિસેમ્બર 2026ના રોજ એર ઇન્ડિયા અને ઇન્ડિયન ઓઇલ કોર્પોરેશન લિમિટેડ (IOCL)એ સ્વદેશી રીતે ઉત્પાદિત અને CORSIA પ્રમાણિત ટકાઉ ઉડ્ડયન ઇંધણ (SAF) વાપરતી ભારતની પ્રથમ આંતરરાષ્ટ્રીય વાણિજ્યિક ફ્લાઇટ શરૂ કરી. ફ્લાઇટ AI2015 નવી દિલ્હીથી લંડન ગઈ. તેનું SAF હરિયાણાના પાણીપત ખાતેના IOCLના એકમમાં કો-પ્રોસેસિંગ પદ્ધતિથી 1% વપરાયેલા રસોઈ તેલ (UCO)માંથી બન્યું છે.',
      en: 'On 18 December 2026, Air India and Indian Oil Corporation Limited (IOCL) operated India’s first international commercial flight powered by domestically produced, CORSIA-certified Sustainable Aviation Fuel (SAF). Flight AI2015 flew from New Delhi to London using SAF co-processed at IOCL’s Panipat refinery from 1% Used Cooking Oil (UCO).',
    },
    keyFacts: [
      {
        term: { gu: 'પ્રથમ સિદ્ધિ', en: 'Milestone' },
        definition: {
          gu: 'સ્વદેશી, CORSIA પ્રમાણિત SAF વાપરતી ભારતની પ્રથમ આંતરરાષ્ટ્રીય વાણિજ્યિક ફ્લાઇટ — એર ઇન્ડિયા અને IOCL',
          en: 'India’s first international commercial flight on indigenous CORSIA-certified SAF — Air India & IOCL',
        },
      },
      {
        term: { gu: 'ફ્લાઇટ અને માર્ગ', en: 'Flight & Route' },
        definition: { gu: 'AI2015, નવી દિલ્હીથી લંડન (હીથ્રો)', en: 'AI2015, New Delhi to London (Heathrow)' },
      },
      {
        term: { gu: 'SAF ઉત્પાદન એકમ', en: 'SAF Production Unit' },
        definition: { gu: 'IOCL પાણીપત રિફાઇનરી, હરિયાણા', en: 'IOCL Panipat Refinery, Haryana' },
      },
      {
        term: { gu: 'પદ્ધતિ અને કાચો માલ', en: 'Process & Feedstock' },
        definition: {
          gu: 'કો-પ્રોસેસિંગ પદ્ધતિ, 1% વપરાયેલું રસોઈ તેલ (UCO)',
          en: 'Co-processing method with 1% Used Cooking Oil (UCO)',
        },
      },
      {
        term: { gu: 'SAF મિશ્રણ લક્ષ્યાંકો', en: 'SAF Blending Targets' },
        definition: {
          gu: '2027માં 1%, 2028માં 2%, 2030માં 5% (આંતરરાષ્ટ્રીય ફ્લાઇટ્સ)',
          en: '1% in 2027, 2% in 2028, 5% in 2030 (International flights)',
        },
      },
      {
        term: { gu: 'CORSIA સંસ્થા', en: 'CORSIA Body' },
        definition: {
          gu: 'ICAOની કાર્બન ઓફસેટિંગ અને ઘટાડા યોજના',
          en: 'ICAO’s Carbon Offsetting and Reduction Scheme for International Aviation',
        },
      },
    ],
    story: [
      {
        heading: { gu: 'શું થયું?', en: 'What Happened?' },
        paragraphs: [
          {
            gu: '18 ડિસેમ્બર 2026ના રોજ એર ઇન્ડિયા અને ઇન્ડિયન ઓઇલ કોર્પોરેશન લિમિટેડ (IOCL)એ સ્વદેશી રીતે ઉત્પાદિત અને CORSIA પ્રમાણિત ટકાઉ ઉડ્ડયન ઇંધણ (SAF) વાપરતી ભારતની પ્રથમ આંતરરાષ્ટ્રીય વાણિજ્યિક ફ્લાઇટ AI2015 નવી દિલ્હીથી લંડન માટે રવાના કરી.',
            en: 'On 18 December 2026, Air India and Indian Oil Corporation Limited (IOCL) launched India’s first international commercial flight AI2015 from New Delhi to London powered by domestically manufactured CORSIA-certified Sustainable Aviation Fuel (SAF).',
          },
        ],
      },
      {
        heading: { gu: 'મુખ્ય વિગતો અને પૃષ્ઠભૂમિ', en: 'Key Details & Background' },
        bullets: [
          {
            gu: 'કેન્દ્રીય નાગરિક ઉડ્ડયન મંત્રી કિંજરાપુ રામમોહન નાયડુ અને પેટ્રોલિયમ મંત્રી હરદીપસિંહ પુરીએ દિલ્હી એરપોર્ટ પર ઇંધણ ભરવાની પ્રક્રિયાનું ઉદ્ઘાટન કર્યું.',
            en: 'Union Civil Aviation Minister Kinjarapu Rammohan Naidu and Petroleum Minister Hardeep Singh Puri inaugurated the refueling ceremony at Delhi Airport.',
          },
          {
            gu: 'ઓગસ્ટ 2025માં IOCLની પાણીપત રિફાઇનરી ISCC CORSIA પ્રમાણપત્ર મેળવનારી પ્રથમ ભારતીય કંપની બની હતી.',
            en: 'In August 2025, IOCL’s Panipat refinery became the first Indian facility to secure ISCC CORSIA certification for SAF.',
          },
          {
            gu: 'ભારતનો સૂચક SAF મિશ્રણ લક્ષ્યાંક આંતરરાષ્ટ્રીય ફ્લાઇટ્સ માટે 2027માં 1%, 2028માં 2% અને 2030માં 5% છે.',
            en: 'India’s indicative SAF blending targets for international flights stand at 1% in 2027, 2% in 2028, and 5% by 2030.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ભારતમાં બનેલા SAF સાથે પ્રથમ આંતરરાષ્ટ્રીય ફ્લાઇટ: એર ઇન્ડિયા (AI2015) અને IOCL પાણીપત (હરિયાણા).',
        en: 'First international commercial flight with India-made SAF: Air India (AI2015) & IOCL Panipat (Haryana).',
      },
      {
        gu: 'કાચો માલ: વપરાયેલું રસોઈ તેલ (Used Cooking Oil - UCO), કો-પ્રોસેસિંગ ટેકનોલોજી દ્વારા.',
        en: 'Feedstock: 1% Used Cooking Oil (UCO) blended via refinery co-processing.',
      },
      {
        gu: 'CORSIA એ ICAO (International Civil Aviation Organization) ની યોજના છે, IATA ની નહીં.',
        en: 'CORSIA is an initiative of ICAO (International Civil Aviation Organization), not IATA.',
      },
      {
        gu: 'સંકળાયેલા મંત્રાલયો: નાગરિક ઉડ્ડયન મંત્રાલય અને પેટ્રોલિયમ અને કુદરતી ગેસ મંત્રાલય.',
        en: 'Ministries involved: Ministry of Civil Aviation and Ministry of Petroleum & Natural Gas.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-saf-1',
        articleId: 'art-saf-flight-2026',
        question: {
          gu: 'સ્વદેશી ટકાઉ ઉડ્ડયન ઇંધણ (SAF) સાથેની ભારતની પ્રથમ આંતરરાષ્ટ્રીય વાણિજ્યિક ફ્લાઇટ AI2015 કયા બે શહેરો વચ્ચે ઉડી?',
          en: 'India’s first international commercial flight AI2015 using indigenous Sustainable Aviation Fuel (SAF) operated between which two cities?',
        },
        options: [
          { gu: 'મુંબઈથી દુબઈ', en: 'Mumbai to Dubai' },
          { gu: 'નવી દિલ્હીથી લંડન', en: 'New Delhi to London' },
          { gu: 'બેંગલુરુથી સિંગાપોર', en: 'Bengaluru to Singapore' },
          { gu: 'અમદાવાદથી ફ્રેન્કફર્ટ', en: 'Ahmedabad to Frankfurt' },
        ],
        correctIndex: 1,
        explanation: {
          gu: '18 ડિસેમ્બર 2026ના રોજ એર ઇન્ડિયાની ફ્લાઇટ AI2015 નવી દિલ્હીથી લંડન રવાના થઈ હતી, જેમાં IOCL પાણીપતનું SAF વપરાયું હતું.',
          en: 'Air India Flight AI2015 flew from New Delhi to London on 18 Dec 2026 using indigenous SAF produced at IOCL Panipat.',
        },
      },
      {
        id: 'mcq-saf-2',
        articleId: 'art-saf-flight-2026',
        question: {
          gu: 'IOCLના પાણીપત એકમમાં SAF બનાવવા માટે કયા કાચા માલનો ઉપયોગ થયો હતો?',
          en: 'Which feedstock was used in co-processing to produce SAF at IOCL’s Panipat unit?',
        },
        options: [
          { gu: 'શેરડીનો બગાસ', en: 'Sugarcane bagasse' },
          { gu: 'વપરાયેલું રસોઈ તેલ (UCO)', en: 'Used Cooking Oil (UCO)' },
          { gu: 'પામ તેલ', en: 'Palm Oil' },
          { gu: 'સૂકી શેવાળ', en: 'Microalgae' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'પાણીપત રિફાઇનરીમાં કો-પ્રોસેસિંગ પદ્ધતિમાં 1% વપરાયેલું રસોઈ તેલ (Used Cooking Oil - UCO) વપરાયું છે.',
          en: 'The Panipat refinery produced the SAF via co-processing using 1% Used Cooking Oil (UCO) as feedstock.',
        },
      },
      {
        id: 'mcq-saf-3',
        articleId: 'art-saf-flight-2026',
        question: {
          gu: 'ભારતના આંતરરાષ્ટ્રીય ઉડ્ડયન માટે 2030 સુધીમાં SAF મિશ્રણનો સૂચક લક્ષ્યાંક કેટલો છે?',
          en: 'What is India’s indicative SAF blending target for international flights by 2030?',
        },
        options: [
          { gu: '2%', en: '2%' },
          { gu: '3%', en: '3%' },
          { gu: '5%', en: '5%' },
          { gu: '10%', en: '10%' },
        ],
        correctIndex: 2,
        explanation: {
          gu: 'ભારતે આંતરરાષ્ટ્રીય ફ્લાઇટ્સ માટે SAF મિશ્રણના સૂચક લક્ષ્યાંકો 2027માં 1%, 2028માં 2% અને 2030માં 5% નક્કી કર્યા છે.',
          en: 'India’s indicative SAF blending roadmap targets 1% in 2027, 2% in 2028, and 5% in 2030 for international flights.',
        },
      },
    ],
    hashtags: ['#SustainableAviationFuel', '#SAF', '#AirIndia', '#IOCL', '#Panipat', '#CORSIA', '#ICAO'],
  },
  {
    id: 'art-csic-meity-2026',
    slug: 'meity-cyber-security-innovation-challenge-csic-2-0-isea-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'science',
    examIds: ['GSSSB_CCE', 'GPSC_DYSO', 'GPSC_STI', 'UPSC_CSE', 'SSC_CHSL'],
    isImp: false,
    forYouRank: 88,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'MeitY અને PIBની સત્તાવાર પ્રેસ વિજ્ઞપ્તિ પરથી',
      en: 'From official MeitY & PIB release',
    },
    imageUrl: '/src/assets/images/ca_cyber_security_india_1797587536250.jpg',
    visualTheme: {
      badgeText: { gu: 'MeitY ISEA ચેલેન્જ', en: 'MeitY ISEA Challenge' },
      highlightValue: '₹51 લાખ',
      subCaption: { gu: 'CSIC 2.0 · DSCI & C-DAC', en: 'CSIC 2.0 · DSCI & C-DAC' },
      gradientFrom: '#0F172A',
      gradientTo: '#0284C7',
    },
    title: {
      gu: 'MeitYના ISEA પ્રોજેક્ટ હેઠળ સાયબર સિક્યુરિટી ઇનોવેશન ચેલેન્જ (CSIC) 2.0 શરૂ, ₹51 લાખનો પ્રાઇઝ પૂલ',
      en: 'MeitY Launches Cyber Security Innovation Challenge (CSIC) 2.0 Under ISEA Project With ₹51 Lakh Prize Pool',
    },
    inShort: {
      gu: 'ઇલેક્ટ્રોનિક્સ અને માહિતી ટેકનોલોજી મંત્રાલયે (MeitY) માહિતી સુરક્ષા શિક્ષણ અને જાગૃતિ (ISEA) પ્રોજેક્ટ હેઠળ સાયબર સિક્યુરિટી ઇનોવેશન ચેલેન્જ (CSIC) 2.0ની શરૂઆત કરી છે. DSCI અને C-DAC હૈદરાબાદના સહયોગથી યોજાતી આ સ્પર્ધામાં કુલ ₹51 લાખનો પ્રાઇઝ પૂલ અને 10 સાયબર સુરક્ષા ક્ષેત્રો સામેલ છે.',
      en: 'The Ministry of Electronics and Information Technology (MeitY) launched the second edition of the Cyber Security Innovation Challenge (CSIC 2.0) under the ISEA project, in partnership with DSCI and C-DAC Hyderabad, featuring 10 focus domains and a ₹51 lakh prize pool.',
    },
    keyFacts: [
      {
        term: { gu: 'મંત્રાલય અને પ્રોજેક્ટ', en: 'Ministry & Project' },
        definition: { gu: 'MeitY — ISEA (Information Security Education & Awareness)', en: 'MeitY — ISEA Project' },
      },
      {
        term: { gu: 'સહયોગી સંસ્થાઓ', en: 'Partner Agencies' },
        definition: { gu: 'DSCI અને C-DAC હૈદરાબાદ', en: 'DSCI and C-DAC Hyderabad' },
      },
      {
        term: { gu: 'કુલ ઇનામી રકમ', en: 'Prize Pool' },
        definition: { gu: '₹51 લાખ (3 તબક્કા, 10 ક્ષેત્રો)', en: '₹51 Lakh (3 stages, 10 domains)' },
      },
    ],
    story: [
      {
        heading: { gu: 'સ્પર્ધાનો હેતુ અને માળખું', en: 'Purpose & Structure' },
        paragraphs: [
          {
            gu: 'ભારતના યુવા સંશોધકો, વિદ્યાર્થીઓ અને સ્ટાર્ટઅપ્સને સ્વદેશી સાયબર સિક્યુરિટી ઉત્પાદનો વિકસાવવા પ્રોત્સાહિત કરવા માટે CSIC 2.0 શરૂ કરાઈ છે. તેમાં AI સુરક્ષા, ક્લાઉડ સિક્યુરિટી, IoT અને ડિજિટલ ફોરેન્સિક્સ જેવા દસ વિશિષ્ટ ક્ષેત્રો આવરી લેવાયા છે.',
            en: 'CSIC 2.0 encourages students, researchers, and startups across India to build indigenous cybersecurity solutions across ten critical domains including AI security, cloud protection, IoT, and digital forensics.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'CSIC 2.0 નું આયોજન MeitY ના ISEA પ્રોજેક્ટ હેઠળ DSCI અને C-DAC હૈદરાબાદ દ્વારા કરાય છે.',
        en: 'CSIC 2.0 is organized under MeitY’s ISEA project with DSCI and C-DAC Hyderabad.',
      },
      {
        gu: 'કુલ પ્રાઇઝ પૂલ: ₹51 લાખ; 10 સાયબર સુરક્ષા ક્ષેત્રો અને 3 તબક્કા.',
        en: 'Total prize pool: ₹51 lakh spanning 10 cybersecurity domains across 3 stages.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-csic-1',
        articleId: 'art-csic-meity-2026',
        question: {
          gu: 'સાયબર સિક્યુરિટી ઇનોવેશન ચેલેન્જ (CSIC) 2.0 કયા મંત્રાલયના ISEA પ્રોજેક્ટ હેઠળ શરૂ કરાઈ છે?',
          en: 'Under which ministry’s ISEA project was Cyber Security Innovation Challenge (CSIC) 2.0 launched?',
        },
        options: [
          { gu: 'ગૃહ મંત્રાલય (MHA)', en: 'Ministry of Home Affairs' },
          { gu: 'ઇલેક્ટ્રોનિક્સ અને માહિતી ટેકનોલોજી મંત્રાલય (MeitY)', en: 'Ministry of Electronics & IT (MeitY)' },
          { gu: 'સંરક્ષણ મંત્રાલય', en: 'Ministry of Defence' },
          { gu: 'વિજ્ઞાન અને ટેકનોલોજી મંત્રાલય', en: 'Ministry of Science & Technology' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'CSIC 2.0 MeitYના Information Security Education and Awareness (ISEA) પ્રોજેક્ટ હેઠળ શરૂ કરાઈ છે.',
          en: 'CSIC 2.0 operates under MeitY’s Information Security Education and Awareness (ISEA) project.',
        },
      },
      {
        id: 'mcq-csic-2',
        articleId: 'art-csic-meity-2026',
        question: {
          gu: 'CSIC 2.0 માટે કુલ કેટલા રૂપિયાનો પ્રાઇઝ પૂલ રાખવામાં આવ્યો છે?',
          en: 'What is the total prize pool allocated for CSIC 2.0?',
        },
        options: [
          { gu: '₹25 લાખ', en: '₹25 Lakh' },
          { gu: '₹51 લાખ', en: '₹51 Lakh' },
          { gu: '₹75 લાખ', en: '₹75 Lakh' },
          { gu: '₹1 કરોડ', en: '₹1 Crore' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'સ્પર્ધામાં વિવિધ તબક્કાઓ માટે કુલ ₹51 લાખનો પ્રાઇઝ પૂલ નિર્ધારિત કરાયો છે.',
          en: 'A total prize pool of ₹51 lakh has been earmarked across the three challenge stages.',
        },
      },
    ],
    hashtags: ['#CyberSecurity', '#CSIC2', '#MeitY', '#ISEA', '#CDAC', '#DSCI'],
  },
  {
    id: 'art-sc-collegium-nataraj-2026',
    slug: 'sc-collegium-recommends-km-nataraj-supreme-court-judge-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'polity',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_DYSO', 'GPSC_STI', 'GSSSB_CCE'],
    isImp: true,
    forYouRank: 95,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'સર્વોચ્ચ અદાલતના સત્તાવાર કોલેજિયમ નિવેદન પરથી',
      en: 'Verified from Supreme Court Collegium resolution',
    },
    imageUrl: '/src/assets/images/ca_supreme_court_india_1797587537555.jpg',
    visualTheme: {
      badgeText: { gu: 'બંધારણીય નિમણૂક', en: 'Judicial Appointment' },
      highlightValue: 'Art. 124',
      subCaption: { gu: 'સુપ્રીમ કોર્ટ કોલેજિયમ', en: 'Supreme Court Collegium' },
      gradientFrom: '#4C1D95',
      gradientTo: '#1E293B',
    },
    title: {
      gu: 'સુપ્રીમ કોર્ટ કોલેજિયમે અધિક સોલિસિટર જનરલ (ASG) કે.એમ. નટરાજની સુપ્રીમ કોર્ટના ન્યાયાધીશ તરીકે ભલામણ કરી',
      en: 'Supreme Court Collegium Recommends ASG K.M. Nataraj for Elevation as Supreme Court Judge',
    },
    inShort: {
      gu: '18 ડિસેમ્બર 2026ના રોજ સુપ્રીમ કોર્ટ કોલેજિયમે વરિષ્ઠ ધારાશાસ્ત્રી અને ભારતના અધિક સોલિસિટર જનરલ (ASG) કે.એમ. નટરાજની સુપ્રીમ કોર્ટમાં ન્યાયાધીશ તરીકે સીધી નિમણૂકની ભલામણ કરી. બંધારણના અનુચ્છેદ 124 મુજબ સુપ્રીમ કોર્ટના ન્યાયાધીશોની નિમણૂક ભારતના રાષ્ટ્રપતિ કરે છે.',
      en: 'On 18 December 2026, the Supreme Court Collegium recommended Senior Advocate and Additional Solicitor General of India K.M. Nataraj for direct elevation as a Judge of the Supreme Court. Judges are appointed by the President under Article 124.',
    },
    keyFacts: [
      {
        term: { gu: 'ભલામણ કરાયેલ નામ', en: 'Recommended Nominee' },
        definition: { gu: 'કે.એમ. નટરાજ (બારમાંથી સીધી નિમણૂક)', en: 'K.M. Nataraj (Direct elevation from Bar)' },
      },
      {
        term: { gu: 'બંધારણીય અનુચ્છેદ', en: 'Constitutional Article' },
        definition: { gu: 'અનુચ્છેદ 124 (ન્યાયાધીશોની નિમણૂક)', en: 'Article 124 (Appointment of SC Judges)' },
      },
      {
        term: { gu: 'નિમણૂક સત્તા', en: 'Appointing Authority' },
        definition: { gu: 'ભારતના રાષ્ટ્રપતિ', en: 'President of India' },
      },
    ],
    story: [
      {
        heading: { gu: 'બંધારણીય જોગવાઈઓ', en: 'Constitutional Provisions' },
        paragraphs: [
          {
            gu: 'ભારતીય બંધારણના અનુચ્છેદ 124(3) મુજબ કોઈ વ્યક્તિ સુપ્રીમ કોર્ટના ન્યાયાધીશ બનવા માટે હાઈકોર્ટમાં ઓછામાં ઓછા 5 વર્ષ ન્યાયાધીશ રહ્યા હોય, અથવા હાઈકોર્ટમાં 10 વર્ષ વકીલાત કરી હોય, અથવા રાષ્ટ્રપતિની દૃષ્ટિએ વિશિષ્ટ કાયદાવિદ્ હોય તે જરૂરી છે.',
            en: 'Under Article 124(3) of the Constitution, a person qualifies to be an SC judge if they have served as a High Court judge for 5 years, practiced as an advocate in a High Court for 10 years, or are a distinguished jurist in the opinion of the President.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'સુપ્રીમ કોર્ટના ન્યાયાધીશોની નિમણૂક રાષ્ટ્રપતિ દ્વારા અનુચ્છેદ 124(2) હેઠળ થાય છે.',
        en: 'Supreme Court judges are appointed by the President under Article 124(2).',
      },
      {
        gu: 'સુપ્રીમ કોર્ટના ન્યાયાધીશની નિવૃત્તિ વય 65 વર્ષ છે.',
        en: 'Retirement age of a Supreme Court judge is 65 years.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-sc-1',
        articleId: 'art-sc-collegium-nataraj-2026',
        question: {
          gu: 'ભારતના બંધારણના કયા અનુચ્છેદ હેઠળ સુપ્રીમ કોર્ટની સ્થાપના અને ન્યાયાધીશોની નિમણૂકની જોગવાઈ છે?',
          en: 'Under which Article of the Constitution of India is the establishment and appointment of Supreme Court judges provided?',
        },
        options: [
          { gu: 'અનુચ્છેદ 124', en: 'Article 124' },
          { gu: 'અનુચ્છેદ 143', en: 'Article 143' },
          { gu: 'અનુચ્છેદ 214', en: 'Article 214' },
          { gu: 'અનુચ્છેદ 226', en: 'Article 226' },
        ],
        correctIndex: 0,
        explanation: {
          gu: 'અનુચ્છેદ 124 સુપ્રીમ કોર્ટની સ્થાપના, રચના અને ન્યાયાધીશોની નિમણૂક સાથે સંબંધિત છે.',
          en: 'Article 124 deals with the establishment, constitution, and appointment of Supreme Court judges.',
        },
      },
    ],
    hashtags: ['#SupremeCourt', '#Collegium', '#Polity', '#Article124', '#KMNataraj'],
  },
  {
    id: 'art-pm-setu-bharuch-2026',
    slug: 'pm-setu-8th-nsc-bharuch-ankleshwar-iti-cluster-200-crore-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'schemes',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'TALATI', 'JR_CLERK', 'GPRB_POLICE'],
    isImp: true,
    forYouRank: 98,
    readMinutes: 4,
    scope: 'state',
    sourceNote: {
      gu: 'કૌશલ્ય વિકાસ અને ઉદ્યોગ સાહસિકતા મંત્રાલય (MSDE)',
      en: 'Ministry of Skill Development and Entrepreneurship (MSDE)',
    },
    imageUrl: '/src/assets/images/ca_gujarat_iti_skill_1797587538155.jpg',
    visualTheme: {
      badgeText: { gu: 'ગુજરાત · PM-SETU', en: 'Gujarat · PM-SETU' },
      highlightValue: '₹200 Cr',
      subCaption: { gu: 'ભરૂચ–અંકલેશ્વર ITI ક્લસ્ટર', en: 'Bharuch–Ankleshwar ITI Cluster' },
      gradientFrom: '#B91C1C',
      gradientTo: '#9A3412',
    },
    title: {
      gu: 'પીએમ-સેતુ (PM-SETU) હેઠળ ભરૂચ–અંકલેશ્વર આઈટીઆઈ (ITI) ક્લસ્ટર માટે ₹200 કરોડની રોકાણ યોજના મંજૂર',
      en: '₹200 Crore Strategic Investment Plan Approved for Bharuch–Ankleshwar ITI Cluster Under PM-SETU',
    },
    inShort: {
      gu: 'PM-SETUની 8મી રાષ્ટ્રીય સંચાલન સમિતિ (NSC)એ ગુજરાતના ભરૂચ–અંકલેશ્વર ITI ક્લસ્ટર માટે ₹200 કરોડની વ્યૂહાત્મક રોકાણ યોજના (SIP)ને મંજૂરી આપી છે. આ ક્લસ્ટરમાં સરકારી ITI અંકલેશ્વર હબ સંસ્થા તરીકે કામ કરશે.',
      en: 'The 8th National Steering Committee (NSC) of PM-SETU approved a ₹200 crore Strategic Investment Plan (SIP) for Gujarat’s Bharuch–Ankleshwar ITI cluster, anchored by Government ITI Ankleshwar as the hub.',
    },
    keyFacts: [
      {
        term: { gu: 'યોજનાનું પૂરું નામ', en: 'Full Scheme Name' },
        definition: {
          gu: 'PM-SETU (Pradhan Mantri Skilling and Employability Transformation through Upgraded ITIs)',
          en: 'PM-SETU (Pradhan Mantri Skilling & Employability Transformation through Upgraded ITIs)',
        },
      },
      {
        term: { gu: 'ગુજરાતનું ક્લસ્ટર', en: 'Gujarat Cluster' },
        definition: { gu: 'ભરૂચ–અંકલેશ્વર ITI ક્લસ્ટર (હબ: અંકલેશ્વર)', en: 'Bharuch–Ankleshwar ITI Cluster (Hub: Ankleshwar)' },
      },
      {
        term: { gu: 'મંજૂર રકમ', en: 'Approved Outlay' },
        definition: { gu: '₹200 કરોડ (કુલ 24 ક્લસ્ટરોમાં ₹5,655 કરોડ)', en: '₹200 Crore (Total ₹5,655 Cr across 24 clusters)' },
      },
    ],
    story: [
      {
        heading: { gu: 'હબ-એન્ડ-સ્પોક મોડેલ', en: 'Hub-and-Spoke Model' },
        paragraphs: [
          {
            gu: 'ભરૂચ–અંકલેશ્વર ઔદ્યોગિક પટ્ટામાં કેમિકલ, ફાર્મા અને એન્જિનિયરિંગ ઉદ્યોગોની માંગ મુજબ યુવાનોને અદ્યતન તાલીમ આપવા માટે સરકારી ITI અંકલેશ્વરને હબ બનાવી આસપાસની સંસ્થાઓને સ્પોક તરીકે જોડવામાં આવશે.',
            en: 'Government ITI Ankleshwar will serve as the hub connecting spoke ITIs across the Bharuch–Ankleshwar industrial belt to provide industry-aligned training in chemicals, pharma, CNC, and automation.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'PM-SETU ની 8મી NSC બેઠકમાં ભરૂચ–અંકલેશ્વર ITI ક્લસ્ટર માટે ₹200 કરોડની મંજૂરી મળી.',
        en: '8th NSC of PM-SETU cleared ₹200 crore for Bharuch–Ankleshwar ITI cluster.',
      },
      {
        gu: 'અત્યાર સુધીમાં કુલ 24 ITI ક્લસ્ટરોમાં ₹5,655 કરોડની SIP મંજૂર થઈ ચૂકી છે.',
        en: 'Cumulative SIP approvals across 24 ITI clusters have reached ₹5,655 crore.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-setu-1',
        articleId: 'art-pm-setu-bharuch-2026',
        question: {
          gu: 'PM-SETU યોજના હેઠળ ગુજરાતના કયા ITI ક્લસ્ટર માટે ₹200 કરોડની વ્યૂહાત્મક રોકાણ યોજના મંજૂર કરાઈ?',
          en: 'For which ITI cluster in Gujarat was a ₹200 crore Strategic Investment Plan approved under PM-SETU?',
        },
        options: [
          { gu: 'વડોદરા–હાલોલ', en: 'Vadodara–Halol' },
          { gu: 'ભરૂચ–અંકલેશ્વર', en: 'Bharuch–Ankleshwar' },
          { gu: 'રાજકોટ–મોરબી', en: 'Rajkot–Morbi' },
          { gu: 'સુરત–હજીરા', en: 'Surat–Hazira' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'PM-SETUની 8મી રાષ્ટ્રીય સંચાલન સમિતિએ ભરૂચ–અંકલેશ્વર ITI ક્લસ્ટર માટે ₹200 કરોડ મંજૂર કર્યા છે.',
          en: 'The 8th NSC of PM-SETU approved ₹200 crore for the Bharuch–Ankleshwar ITI cluster.',
        },
      },
    ],
    hashtags: ['#PMSETU', '#GujaratSpecial', '#Bharuch', '#Ankleshwar', '#SkillIndia'],
  },
  {
    id: 'art-navy-submarine-moa-2026',
    slug: 'indian-navy-us-navy-moa-mutual-submarine-rescue-support-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'defence',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_DYSO', 'GPRB_POLICE', 'RRB_NTPC', 'SSC_CHSL'],
    isImp: true,
    forYouRank: 92,
    readMinutes: 3,
    scope: 'international',
    sourceNote: {
      gu: 'સંરક્ષણ મંત્રાલય (MoD)ની સત્તાવાર વિજ્ઞપ્તિ',
      en: 'Ministry of Defence (MoD) Official Release',
    },
    imageUrl: '/src/assets/images/ca_naval_submarine_rescue_1797587536496.jpg',
    visualTheme: {
      badgeText: { gu: 'ભારત–અમેરિકા નૌકાદળ', en: 'India–US Navy MoA' },
      highlightValue: 'DSRV',
      subCaption: { gu: 'સબમરીન બચાવ સહાય', en: 'Submarine Rescue Support' },
      gradientFrom: '#1E3A8A',
      gradientTo: '#0F172A',
    },
    title: {
      gu: 'ભારતીય નૌકાદળ અને અમેરિકી નૌકાદળ વચ્ચે પરસ્પર સબમરીન બચાવ (Submarine Rescue) સહાય માટે સમજૂતી',
      en: 'Indian Navy and US Navy Sign MoA for Mutual Submarine Rescue Support and Cooperation',
    },
    inShort: {
      gu: 'ભારતીય નૌકાદળ અને અમેરિકી નૌકાદળે પરસ્પર સબમરીન બચાવ સહાય અંગે મેમોરેન્ડમ ઑફ અરેન્જમેન્ટ (MoA) પર હસ્તાક્ષર કર્યા છે. આ સમજૂતીથી કટોકટીમાં ફસાયેલી સબમરીનના ક્રૂને બચાવવા બંને દેશો એકબીજાના DSRV સાધનોનો ઉપયોગ કરી શકશે.',
      en: 'The Indian Navy and the US Navy signed a Memorandum of Arrangement (MoA) on mutual submarine rescue support, enabling interoperable deployment of Deep Submergence Rescue Vehicles (DSRV) during underwater emergencies.',
    },
    keyFacts: [
      {
        term: { gu: 'સહભાગી દળો', en: 'Partner Forces' },
        definition: { gu: 'ભારતીય નૌકાદળ અને યુએસ નેવી', en: 'Indian Navy and US Navy' },
      },
      {
        term: { gu: 'માળખું', en: 'Framework' },
        definition: { gu: '31 ઓક્ટોબર 2025નું યુએસ–ભારત સંરક્ષણ માળખું', en: 'US–India Major Defence Partnership Framework (Oct 2025)' },
      },
    ],
    story: [
      {
        heading: { gu: 'વ્યૂહાત્મક મહત્વ', en: 'Strategic Significance' },
        paragraphs: [
          {
            gu: 'ભારત હાલમાં બે Deep Submergence Rescue Vehicles (DSRV) ચલાવે છે (પશ્ચિમ અને પૂર્વ કાંઠે). અમેરિકી નૌકાદળ સાથેના આ MoAથી ઈન્ડો-પેસિફિક વિસ્તારમાં સબમરીન ક્રૂ સુરક્ષા અને પરસ્પર કાર્યક્ષમતા (Interoperability) વધુ મજબૂત બનશે.',
            en: 'India operates two DSRV systems covering the western and eastern seaboards. This MoA strengthens joint maritime safety, rapid deployment, and crew rescue interoperability across the Indo-Pacific region.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ભારત–અમેરિકા વચ્ચે પરસ્પર સબમરીન બચાવ (Submarine Rescue) માટે MoA પર હસ્તાક્ષર થયા.',
        en: 'India and US Navy signed MoA for mutual submarine rescue cooperation.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-navy-1',
        articleId: 'art-navy-submarine-moa-2026',
        question: {
          gu: 'તાજેતરમાં ભારતીય નૌકાદળે કયા દેશના નૌકાદળ સાથે પરસ્પર સબમરીન બચાવ (Submarine Rescue) સહાય માટે MoA કર્યા?',
          en: 'With which country’s navy did the Indian Navy recently sign an MoA for mutual submarine rescue support?',
        },
        options: [
          { gu: 'ફ્રાન્સ', en: 'France' },
          { gu: 'અમેરિકા (US Navy)', en: 'United States (US Navy)' },
          { gu: 'જાપાન', en: 'Japan' },
          { gu: 'ઓસ્ટ્રેલિયા', en: 'Australia' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'ભારતીય નૌકાદળ અને અમેરિકી નૌકાદળ (US Navy) વચ્ચે પરસ્પર સબમરીન બચાવ સહાય અંગે MoA થયો છે.',
          en: 'The Memorandum of Arrangement was signed between the Indian Navy and the US Navy.',
        },
      },
    ],
    hashtags: ['#IndianNavy', '#USNavy', '#Defence', '#SubmarineRescue', '#IndoPacific'],
  },
  {
    id: 'art-cwg-2030-amdavad-2026',
    slug: 'cwg-2030-amdavad-group-of-ministers-amit-shah-2026',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    longDate: '18 December 2026',
    topicId: 'sports',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'GPRB_POLICE', 'TALATI', 'UPSC_CSE'],
    isImp: true,
    forYouRank: 96,
    readMinutes: 3,
    scope: 'state',
    sourceNote: {
      gu: 'યુવા બાબતો અને રમતગમત મંત્રાલય / ગુજરાત સરકાર',
      en: 'Ministry of Youth Affairs & Sports / Govt of Gujarat',
    },
    visualTheme: {
      badgeText: { gu: 'રમતગમત · ગુજરાત', en: 'Sports · Gujarat' },
      highlightValue: 'CWG 2030',
      subCaption: { gu: 'અમદાવાદ યજમાન · GoM અધ્યક્ષ', en: 'Amdavad Host · GoM Chair' },
      gradientFrom: '#EA580C',
      gradientTo: '#B91C1C',
    },
    title: {
      gu: 'અમદાવાદ 2030 કોમનવેલ્થ ગેમ્સ (Commonwealth Games) માટેના મંત્રી સમૂહ (GoM)ના અધ્યક્ષ અમિત શાહ બનશે',
      en: 'Union Home Minister Amit Shah to Chair Group of Ministers (GoM) for Amdavad 2030 Commonwealth Games',
    },
    inShort: {
      gu: 'કેન્દ્ર સરકારે અમદાવાદમાં યોજાનારી 2030 કોમનવેલ્થ ગેમ્સ (CWG 2030)ની તૈયારીઓ અને માળખાકીય વિકાસની દેખરેખ માટે કેન્દ્રીય ગૃહમંત્રી અમિત શાહની અધ્યક્ષતામાં ઉચ્ચ-સ્તરીય મંત્રી સમૂહ (GoM)ની રચના કરી છે.',
      en: 'The Union Government has constituted a high-level Group of Ministers (GoM) chaired by Union Home Minister Amit Shah to oversee preparations, infrastructure, and governance for the 2030 Commonwealth Games in Amdavad.',
    },
    keyFacts: [
      {
        term: { gu: 'મંત્રી સમૂહના અધ્યક્ષ', en: 'GoM Chairperson' },
        definition: { gu: 'અમિત શાહ (કેન્દ્રીય ગૃહમંત્રી)', en: 'Amit Shah (Union Home Minister)' },
      },
      {
        term: { gu: 'યજમાન શહેર અને વર્ષ', en: 'Host City & Year' },
        definition: { gu: 'અમદાવાદ, ગુજરાત — 2030', en: 'Amdavad, Gujarat — 2030' },
      },
    ],
    story: [
      {
        heading: { gu: 'અમદાવાદમાં રમતગમત ઈન્ફ્રાસ્ટ્રક્ચર', en: 'Sports Infrastructure in Amdavad' },
        paragraphs: [
          {
            gu: 'સરદાર વલ્લભભાઈ પટેલ સ્પોર્ટ્સ એન્ક્લેવ અને નારણપુરા સ્પોર્ટ્સ કોમ્પ્લેક્સ સહિતના આંતરરાષ્ટ્રીય સ્તરના સ્ટેડિયમની કામગીરી GoMના માર્ગદર્શન હેઠળ ઝડપી બનાવાશે.',
            en: 'Under the GoM’s supervision, major venues including the Sardar Vallabhbhai Patel Sports Enclave and Naranpura Sports Complex will be coordinated with global timelines.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'અમદાવાદ 2030 કોમનવેલ્થ ગેમ્સ માટેના GoMના અધ્યક્ષ: અમિત શાહ.',
        en: 'Chairperson of the GoM for Amdavad 2030 CWG: Amit Shah.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-cwg-1',
        articleId: 'art-cwg-2030-amdavad-2026',
        question: {
          gu: 'અમદાવાદ 2030 કોમનવેલ્થ ગેમ્સ માટે રચાયેલા મંત્રી સમૂહ (GoM)ના અધ્યક્ષ કોણ છે?',
          en: 'Who chairs the Group of Ministers (GoM) constituted for the Amdavad 2030 Commonwealth Games?',
        },
        options: [
          { gu: 'મનસુખ માંડવિયા', en: 'Mansukh Mandaviya' },
          { gu: 'અમિત શાહ', en: 'Amit Shah' },
          { gu: 'રાજનાથ સિંહ', en: 'Rajnath Singh' },
          { gu: 'ભૂપેન્દ્ર પટેલ', en: 'Bhupendra Patel' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'કેન્દ્રીય ગૃહમંત્રી અમિત શાહ અમદાવાદ 2030 કોમનવેલ્થ ગેમ્સ માટેના મંત્રી સમૂહના અધ્યક્ષ છે.',
          en: 'Union Home Minister Amit Shah chairs the GoM for Amdavad 2030 Commonwealth Games.',
        },
      },
    ],
    hashtags: ['#CWG2030', '#Amdavad', '#Gujarat', '#Sports', '#AmitShah'],
  },
  {
    id: 'art-gujarat-protected-areas-2026',
    slug: 'gujarat-state-level-committee-protected-areas-review-2026',
    date: '2026-12-17',
    displayDate: '17 Dec 2026',
    longDate: '17 December 2026',
    topicId: 'gujarat',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_RFO_ACF', 'FOREST_GUARD', 'GPSC_DYSO', 'GSSSB_CCE'],
    isImp: true,
    forYouRank: 94,
    readMinutes: 3,
    scope: 'state',
    sourceNote: {
      gu: 'ગુજરાત વન અને પર્યાવરણ વિભાગ',
      en: 'Gujarat Forest & Environment Department',
    },
    visualTheme: {
      badgeText: { gu: 'ગુજરાત વન વિભાગ', en: 'Gujarat Forest Dept' },
      highlightValue: '11 સભ્યો',
      subCaption: { gu: 'સંરક્ષિત વિસ્તારોની સમીક્ષા સમિતિ', en: 'Protected Areas Review Panel' },
      gradientFrom: '#15803D',
      gradientTo: '#065F46',
    },
    title: {
      gu: 'ગુજરાતમાં સંરક્ષિત વિસ્તારો (Protected Areas)ની દર ત્રણ મહિને સમીક્ષા માટે 11 સભ્યોની રાજ્યસ્તરીય સમિતિ રચાઈ',
      en: 'Gujarat Forms 11-Member State-Level Committee for Quarterly Review of Protected Areas',
    },
    inShort: {
      gu: 'ગુજરાત સરકારે રાજ્યના રાષ્ટ્રીય ઉદ્યાનો અને વન્યજીવ અભયારણ્યો સહિત સંરક્ષિત વિસ્તારો (Protected Areas) અને ઇકો-સેન્સિટિવ ઝોનની દર ત્રણ મહિને સમીક્ષા કરવા 11 સભ્યોની રાજ્યસ્તરીય સમિતિની રચના કરી છે.',
      en: 'The Gujarat Government constituted an 11-member state-level committee to conduct quarterly reviews of Protected Areas, National Parks, Wildlife Sanctuaries, and Eco-Sensitive Zones across the state.',
    },
    keyFacts: [
      {
        term: { gu: 'સમિતિનું કદ અને મુદત', en: 'Panel Size & Cadence' },
        definition: { gu: '11 સભ્યો · દર 3 મહિને (ત્રિમાસિક) સમીક્ષા', en: '11 Members · Quarterly review' },
      },
      {
        term: { gu: 'કાર્યક્ષેત્ર', en: 'Mandate' },
        definition: { gu: 'રાષ્ટ્રીય ઉદ્યાનો, અભયારણ્યો અને ઈકો-સેન્સિટિવ ઝોન', en: 'National Parks, Sanctuaries & Eco-Sensitive Zones' },
      },
    ],
    story: [
      {
        heading: { gu: 'વન સંરક્ષણ માટે મહત્વનું પગલું', en: 'Key Step for Conservation' },
        paragraphs: [
          {
            gu: 'ગીર રાષ્ટ્રીય ઉદ્યાન, વેળાવદર કાળિયાર રાષ્ટ્રીય ઉદ્યાન, વાંસદા અને મરીન નેશનલ પાર્ક સહિત ગુજરાતના તમામ સંરક્ષિત વિસ્તારોમાં માનવ-વન્યજીવ સંઘર્ષ ઘટાડવા અને પર્યાવરણીય સંતુલન જાળવવા આ સમિતિ નિયમિત દેખરેખ રાખશે.',
            en: 'The committee will monitor conservation compliance and human-wildlife coexistence across Gir, Velavadar, Vansda, and Marine National Park along with 23+ wildlife sanctuaries in Gujarat.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ગુજરાતમાં સંરક્ષિત વિસ્તારોની ત્રિમાસિક સમીક્ષા માટે 11 સભ્યોની સમિતિ રચાઈ.',
        en: '11-member Gujarat panel formed for quarterly review of Protected Areas.',
      },
      {
        gu: 'ગુજરાતમાં કુલ 4 રાષ્ટ્રીય ઉદ્યાનો (ગીર, વેળાવદર, વાંસદા, મરીન-જામનગર) છે.',
        en: 'Gujarat has 4 National Parks: Gir, Velavadar (Blackbuck), Vansda, and Marine (Jamnagar).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-guj-pa-1',
        articleId: 'art-gujarat-protected-areas-2026',
        question: {
          gu: 'ગુજરાતમાં સંરક્ષિત વિસ્તારોની દર ત્રણ મહિને સમીક્ષા કરવા માટે રચાયેલી રાજ્યસ્તરીય સમિતિમાં કેટલા સભ્યો છે?',
          en: 'How many members are in Gujarat’s newly formed state-level committee for quarterly review of Protected Areas?',
        },
        options: [
          { gu: '7 સભ્યો', en: '7 members' },
          { gu: '9 સભ્યો', en: '9 members' },
          { gu: '11 સભ્યો', en: '11 members' },
          { gu: '15 સભ્યો', en: '15 members' },
        ],
        correctIndex: 2,
        explanation: {
          gu: 'ગુજરાત સરકારે સંરક્ષિત વિસ્તારોની ત્રિમાસિક સમીક્ષા માટે 11 સભ્યોની રાજ્યસ્તરીય સમિતિની રચના કરી છે.',
          en: 'The Gujarat Government formed an 11-member state-level committee for quarterly review.',
        },
      },
    ],
    hashtags: ['#GujaratSpecial', '#ProtectedAreas', '#ForestGuard', '#GPSC_RFO', '#Environment'],
  },
  {
    id: 'art-cens-smart-glass-2026',
    slug: 'cens-iit-guwahati-all-dielectric-smart-glass-uv-ir-blocking-2026',
    date: '2026-12-17',
    displayDate: '17 Dec 2026',
    longDate: '17 December 2026',
    topicId: 'science',
    examIds: ['UPSC_CSE', 'GPSC_DYSO', 'GSSSB_CCE', 'SSC_CHSL', 'RRB_NTPC'],
    isImp: false,
    forYouRank: 84,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'વિજ્ઞાન અને ટેકનોલોજી વિભાગ (DST)',
      en: 'Department of Science & Technology (DST)',
    },
    visualTheme: {
      badgeText: { gu: 'નેનોટેકનોલોજી · DST', en: 'Nanotech · DST' },
      highlightValue: '96.2% UV',
      subCaption: { gu: 'CeNS બેંગલુરુ & IIT ગુવાહાટી', en: 'CeNS Bengaluru & IIT Guwahati' },
      gradientFrom: '#0369A1',
      gradientTo: '#312E81',
    },
    title: {
      gu: 'CeNS અને IIT ગુવાહાટીએ 96.2% પારજાંબલી (UV) કિરણો રોકતો સ્વ-સફાઈ કરતો ઓલ-ડાયઇલેક્ટ્રિક સ્માર્ટ ગ્લાસ વિકસાવ્યો',
      en: 'CeNS and IIT Guwahati Develop Self-Cleaning All-Dielectric Smart Glass Blocking 96.2% UV Rays',
    },
    inShort: {
      gu: 'DSTની સંસ્થા સેન્ટર ફોર નેનો એન્ડ સોફ્ટ મેટર સાયન્સિસ (CeNS), બેંગલુરુ અને IIT ગુવાહાટીના વૈજ્ઞાનિકોએ ટાઇટેનિયમ ડાયોક્સાઇડ અને સિલિકોન ડાયોક્સાઇડના 15 નેનોસ્કેલ સ્તરોથી રંગ વગરનો સ્માર્ટ ગ્લાસ વિકસાવ્યો છે, જે 96.2% UV અને 76.3% IR કિરણો રોકે છે.',
      en: 'Scientists at CeNS Bengaluru and IIT Guwahati developed a colourless self-cleaning all-dielectric smart glass using 15 nanoscale layers of TiO2 and SiO2 that blocks 96.2% ultraviolet (UV) and 76.3% infrared (IR) radiation.',
    },
    keyFacts: [
      {
        term: { gu: 'સંસ્થાઓ', en: 'Institutions' },
        definition: { gu: 'CeNS બેંગલુરુ (DST) અને IIT ગુવાહાટી', en: 'CeNS Bengaluru (DST) & IIT Guwahati' },
      },
      {
        term: { gu: 'કાર્યક્ષમતા', en: 'Performance' },
        definition: { gu: '96.2% UV અને 76.3% IR કિરણોનો અવરોધ', en: 'Blocks 96.2% UV & 76.3% IR rays' },
      },
    ],
    story: [
      {
        heading: { gu: 'વૈજ્ઞાનિક તકનીક', en: 'Scientific Mechanism' },
        paragraphs: [
          {
            gu: 'આ કાચમાં ટાઇટેનિયમ ડાયોક્સાઇડ (TiO2) અને સિલિકોન ડાયોક્સાઇડ (SiO2)ના એકાંતરિક નેનો-સ્તરો છે. ફોટોકેટાલિસિસ દ્વારા તે ધૂળ અને કાર્બનિક કણોને આપમેળે સાફ કરે છે અને ગ્રીન બિલ્ડિંગમાં એર-કન્ડિશનિંગનો વીજ વપરાશ ઘટાડે છે.',
            en: 'Using alternating nanoscale layers of TiO2 and SiO2, the glass breaks down organic dirt via photocatalysis while dramatically cutting indoor heat load in energy-efficient buildings.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'CeNS બેંગલુરુ અને IIT ગુવાહાટીનો સ્માર્ટ ગ્લાસ 96.2% UV અને 76.3% IR કિરણો રોકે છે.',
        en: 'CeNS Bengaluru & IIT Guwahati smart glass blocks 96.2% UV and 76.3% IR rays.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-smartglass-1',
        articleId: 'art-cens-smart-glass-2026',
        question: {
          gu: 'CeNS બેંગલુરુ અને કઈ IITએ સાથે મળીને સ્વ-સફાઈ કરતો ઓલ-ડાયઇલેક્ટ્રિક સ્માર્ટ ગ્લાસ વિકસાવ્યો છે?',
          en: 'CeNS Bengaluru collaborated with which IIT to develop the self-cleaning all-dielectric smart glass?',
        },
        options: [
          { gu: 'IIT મદ્રાસ', en: 'IIT Madras' },
          { gu: 'IIT ગુવાહાટી', en: 'IIT Guwahati' },
          { gu: 'IIT ગાંધીનગર', en: 'IIT Gandhinagar' },
          { gu: 'IIT દિલ્હી', en: 'IIT Delhi' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'CeNS બેંગલુરુના વૈજ્ઞાનિકોએ IIT ગુવાહાટીની સિમ્યુલેશન આધારિત આગાહીના આધારે આ સ્માર્ટ ગ્લાસ બનાવ્યો છે.',
          en: 'CeNS Bengaluru researchers collaborated with IIT Guwahati for this innovation.',
        },
      },
    ],
    hashtags: ['#ScienceTech', '#CeNS', '#IITGuwahati', '#SmartGlass', '#DST'],
  },
  {
    id: 'art-rbi-digital-payment-index-2026',
    slug: 'rbi-digital-payments-index-september-2026-surge',
    date: '2026-12-16',
    displayDate: '16 Dec 2026',
    longDate: '16 December 2026',
    topicId: 'economy',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_STI', 'GPSC_DYSO', 'RRB_NTPC', 'SSC_CHSL'],
    isImp: true,
    forYouRank: 90,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'ભારતીય રિઝર્વ બેંક (RBI) અહેવાલ',
      en: 'Reserve Bank of India (RBI) Bulletin',
    },
    visualTheme: {
      badgeText: { gu: 'RBI અર્થતંત્ર', en: 'RBI Economy' },
      highlightValue: '498.6',
      subCaption: { gu: 'ડિજિટલ પેમેન્ટ્સ ઇન્ડેક્સ', en: 'Digital Payments Index' },
      gradientFrom: '#0F766E',
      gradientTo: '#064E3B',
    },
    title: {
      gu: 'RBI ડિજિટલ પેમેન્ટ્સ ઇન્ડેક્સ (RBI-DPI)માં 14.2%નો ઉછાળો: UPI અને CBDCનો વ્યાપ વધ્યો',
      en: 'RBI Digital Payments Index (RBI-DPI) Rises 14.2% Year-on-Year Driven by UPI Lite & e-Rupee Adoption',
    },
    inShort: {
      gu: 'ભારતીય રિઝર્વ બેંકે જાહેર કરેલા તાજેતરના RBI-DPI અહેવાલમાં ડિજિટલ ચુકવણી ઇન્ડેક્સ 498.6 સુધી પહોંચ્યો છે. માર્ચ 2018ને આધાર વર્ષ (100) ગણીને આ ઇન્ડેક્સ પાંચ પરિમાણો પર તૈયાર કરવામાં આવે છે.',
      en: 'The Reserve Bank of India’s latest Digital Payments Index (RBI-DPI) reached 498.6, marking 14.2% annual growth. Constructed with March 2018 as base 100, the index tracks five core adoption and infrastructure parameters.',
    },
    keyFacts: [
      {
        term: { gu: 'આધાર અવધિ', en: 'Base Period' },
        definition: { gu: 'માર્ચ 2018 (સ્કોર = 100)', en: 'March 2018 (Score = 100)' },
      },
      {
        term: { gu: '5 પરિમાણો', en: '5 Parameters' },
        definition: {
          gu: 'પેમેન્ટ એનેબલર્સ (25%), ઈન્ફ્રાસ્ટ્રક્ચર ડિમાન્ડ (10%), સપ્લાય (15%), પરફોર્મન્સ (45%), ગ્રાહક કેન્દ્રિતતા (5%)',
          en: 'Enablers (25%), Demand-side (10%), Supply-side (15%), Performance (45%), Consumer Centricity (5%)',
        },
      },
    ],
    story: [
      {
        heading: { gu: 'ઇન્ડેક્સનું મહત્વ', en: 'Why It Matters' },
        paragraphs: [
          {
            gu: 'દેશમાં UPI ટ્રાન્ઝેક્શન, RuPay ક્રેડિટ કાર્ડ અને ડિજિટલ રૂપિયા (CBDC)ના વધતા ઉપયોગને કારણે ગ્રામીણ અને અર્ધ-શહેરી વિસ્તારોમાં નાણાકીય સમાવેશ (Financial Inclusion) મજબૂત થયું છે.',
            en: 'Rapid expansion of UPI Lite, RuPay on UPI, and Central Bank Digital Currency (e-Rupee) has accelerated financial inclusion across semi-urban and rural India.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'RBI-DPI નું આધાર વર્ષ માર્ચ 2018 (100) છે અને તે અર્ધ-વાર્ષિક (માર્ચ અને સપ્ટેમ્બર) પ્રકાશિત થાય છે.',
        en: 'RBI-DPI base period is March 2018 (100) and it is published semi-annually.',
      },
      {
        gu: 'સૌથી વધુ ભારાંક (45%) પેમેન્ટ પરફોર્મન્સ પરિમાણને અપાય છે.',
        en: 'Payment Performance carries the highest weightage at 45%.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-rbi-1',
        articleId: 'art-rbi-digital-payment-index-2026',
        question: {
          gu: 'RBI ડિજિટલ પેમેન્ટ્સ ઇન્ડેક્સ (RBI-DPI) માટે આધાર વર્ષ (Base Period) કયું છે?',
          en: 'What is the base period for the RBI Digital Payments Index (RBI-DPI)?',
        },
        options: [
          { gu: 'માર્ચ 2016', en: 'March 2016' },
          { gu: 'માર્ચ 2018', en: 'March 2018' },
          { gu: 'માર્ચ 2020', en: 'March 2020' },
          { gu: 'જાન્યુઆરી 2021', en: 'January 2021' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'RBI-DPI માર્ચ 2018ને આધાર અવધિ (સ્કોર 100) તરીકે ગણીને તૈયાર કરવામાં આવે છે.',
          en: 'RBI-DPI uses March 2018 as the base period with an index score set at 100.',
        },
      },
    ],
    hashtags: ['#RBIDPI', '#Economy', '#UPI', '#DigitalIndia', '#GPSC_STI'],
  },
  {
    id: 'art-sahitya-akademi-gujarati-2026',
    slug: 'sahitya-akademi-award-2026-gujarati-literature',
    date: '2026-12-15',
    displayDate: '15 Dec 2026',
    longDate: '15 December 2026',
    topicId: 'awards',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'TALATI', 'JR_CLERK', 'UPSC_CSE'],
    isImp: true,
    forYouRank: 91,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'સાહિત્ય અકાદમી, નવી દિલ્હી',
      en: 'Sahitya Akademi, New Delhi',
    },
    visualTheme: {
      badgeText: { gu: 'સાહિત્ય પુરસ્કાર', en: 'Literary Honour' },
      highlightValue: '24 ભાષાઓ',
      subCaption: { gu: 'સાહિત્ય અકાદમી પુરસ્કાર 2026', en: 'Sahitya Akademi Award 2026' },
      gradientFrom: '#D97706',
      gradientTo: '#92400E',
    },
    title: {
      gu: 'સાહિત્ય અકાદમી પુરસ્કાર 2026ની જાહેરાત: ગુજરાતી સહિત 24 ભારતીય ભાષાઓની શ્રેષ્ઠ કૃતિઓનું સન્માન',
      en: 'Sahitya Akademi Awards 2026 Announced Across 24 Indian Languages Including Gujarati',
    },
    inShort: {
      gu: 'રાષ્ટ્રીય સાહિત્ય સંસ્થા સાહિત્ય અકાદમી દ્વારા વર્ષ 2026ના પ્રતિષ્ઠિત વાર્ષિક પુરસ્કારોની જાહેરાત કરવામાં આવી છે. બંધારણની 8મી અનુસૂચિની 22 ભાષાઓ ઉપરાંત અંગ્રેજી અને રાજસ્થાની મળીને કુલ 24 ભાષાઓમાં આ પુરસ્કાર અપાય છે.',
      en: 'Sahitya Akademi announced its annual 2026 literary awards across 24 languages—covering all 22 Eighth Schedule languages plus English and Rajasthani.',
    },
    keyFacts: [
      {
        term: { gu: 'પુરસ્કારની શરૂઆત', en: 'Award Instituted' },
        definition: { gu: '1954 (પ્રથમ વિતરણ 1955)', en: '1954 (First awarded 1955)' },
      },
      {
        term: { gu: 'પુરસ્કાર સ્વરૂપ', en: 'Award Prize' },
        definition: { gu: 'તાંબાની તકતી, શાલ અને ₹1,00,000', en: 'Copper plaque, shawl & ₹1,00,000' },
      },
    ],
    story: [
      {
        heading: { gu: 'પરીક્ષાલક્ષી તથ્યો', en: 'Exam-Focused Facts' },
        paragraphs: [
          {
            gu: 'સાહિત્ય અકાદમીની સ્થાપના 12 માર્ચ 1954ના રોજ થઈ હતી. ગુજરાતી ભાષા માટે પ્રથમ સાહિત્ય અકાદમી પુરસ્કાર 1955માં મહાદેવ દેસાઈને ‘મહાદેવભાઈની ડાયરી’ માટે અપાયો હતો.',
            en: 'Founded on 12 March 1954, Sahitya Akademi presented its inaugural Gujarati award in 1955 to Mahadev Desai for Mahadevbhaini Diary.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'સાહિત્ય અકાદમી પુરસ્કાર કુલ 24 ભાષાઓમાં (8મી અનુસૂચિની 22 + અંગ્રેજી + રાજસ્થાની) અપાય છે.',
        en: 'Sahitya Akademi Award is given in 24 languages (22 Eighth Schedule + English + Rajasthani).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-sahitya-1',
        articleId: 'art-sahitya-akademi-gujarati-2026',
        question: {
          gu: 'સાહિત્ય અકાદમી પુરસ્કાર કુલ કેટલી ભાષાઓમાં આપવામાં આવે છે?',
          en: 'In how many languages is the Sahitya Akademi Award conferred?',
        },
        options: [
          { gu: '18 ભાષાઓ', en: '18 languages' },
          { gu: '22 ભાષાઓ', en: '22 languages' },
          { gu: '24 ભાષાઓ', en: '24 languages' },
          { gu: '26 ભાષાઓ', en: '26 languages' },
        ],
        correctIndex: 2,
        explanation: {
          gu: 'બંધારણની 8મી અનુસૂચિની 22 ભાષાઓ ઉપરાંત અંગ્રેજી અને રાજસ્થાની એમ કુલ 24 ભાષાઓમાં આ પુરસ્કાર અપાય છે.',
          en: 'It is conferred in 24 languages: 22 Eighth Schedule languages plus English and Rajasthani.',
        },
      },
    ],
    hashtags: ['#SahityaAkademi', '#Awards', '#ArtAndCulture', '#GujaratiLiterature'],
  },
  {
    id: 'art-human-development-index-2026',
    slug: 'undp-human-development-report-india-ranking-2026',
    date: '2026-12-14',
    displayDate: '14 Dec 2026',
    longDate: '14 December 2026',
    topicId: 'indices',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_STI', 'GPSC_DYSO', 'SSC_CHSL'],
    isImp: true,
    forYouRank: 89,
    readMinutes: 4,
    scope: 'international',
    sourceNote: {
      gu: 'UNDP માનવ વિકાસ અહેવાલ',
      en: 'United Nations Development Programme (UNDP)',
    },
    visualTheme: {
      badgeText: { gu: 'વૈશ્વિક સૂચકાંક · UNDP', en: 'Global Index · UNDP' },
      highlightValue: '3 સ્તંભ',
      subCaption: { gu: 'માનવ વિકાસ સૂચકાંક (HDI)', en: 'Human Development Index' },
      gradientFrom: '#2563EB',
      gradientTo: '#1E3A8A',
    },
    title: {
      gu: 'UNDP માનવ વિકાસ સૂચકાંક (HDI) સમીક્ષા: આરોગ્ય, શિક્ષણ અને માથાદીઠ આવકમાં ભારતની પ્રગતિ',
      en: 'UNDP Human Development Index (HDI) Review: India Advances Across Health, Education & Per Capita Income',
    },
    inShort: {
      gu: 'સંયુક્ત રાષ્ટ્ર વિકાસ કાર્યક્રમ (UNDP) દ્વારા પ્રકાશિત માનવ વિકાસ સૂચકાંકમાં ભારતે આયુષ્ય અને શાળાકીય શિક્ષણના સરેરાશ વર્ષોમાં સતત સુધારો નોંધાવ્યો છે. HDIની વિભાવના મહબૂબ-ઉલ-હક અને અમર્ત્ય સેને વિકસાવી હતી.',
      en: 'In UNDP’s Human Development Index framework, India recorded steady gains in life expectancy at birth and expected years of schooling. The HDI methodology was pioneered by Mahbub ul Haq and Amartya Sen.',
    },
    keyFacts: [
      {
        term: { gu: 'પ્રકાશક સંસ્થા', en: 'Published By' },
        definition: { gu: 'UNDP (ન્યુયોર્ક)', en: 'United Nations Development Programme (UNDP)' },
      },
      {
        term: { gu: 'ત્રણ મુખ્ય પરિમાણો', en: 'Three Core Dimensions' },
        definition: { gu: 'દીર્ઘ અને સ્વસ્થ જીવન, જ્ઞાન (શિક્ષણ), યોગ્ય જીવનધોરણ (GNI)', en: 'Health (Life Expectancy), Education, Standard of Living (GNI)' },
      },
    ],
    story: [
      {
        heading: { gu: 'HDI ગણતરીના આધાર', en: 'HDI Calculation Basis' },
        paragraphs: [
          {
            gu: 'માનવ વિકાસ સૂચકાંકમાં ત્રણ સ્તંભ અને ચાર સૂચકો (જન્મ સમયે આયુષ્ય, શાળાકીય શિક્ષણના અપેક્ષિત વર્ષો, સરેરાશ વર્ષો અને PPP આધારિત માથાદીઠ GNI) ના ભૌમિતિક મધ્યક (Geometric Mean)થી સ્કોર નક્કી થાય છે.',
            en: 'HDI uses the geometric mean of normalized indices across three dimensions and four indicators: life expectancy, expected & mean years of schooling, and GNI per capita (PPP).',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'HDI 1990માં અર્થશાસ્ત્રી મહબૂબ-ઉલ-હક દ્વારા રજૂ કરાયો હતો.',
        en: 'HDI was introduced in 1990 by Pakistani economist Mahbub ul Haq.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-hdi-1',
        articleId: 'art-human-development-index-2026',
        question: {
          gu: 'માનવ વિકાસ સૂચકાંક (HDI) કઈ આંતરરાષ્ટ્રીય સંસ્થા દ્વારા પ્રકાશિત કરવામાં આવે છે?',
          en: 'Which international organization publishes the Human Development Index (HDI)?',
        },
        options: [
          { gu: 'વિશ્વ બેંક (World Bank)', en: 'World Bank' },
          { gu: 'UNDP (સંયુક્ત રાષ્ટ્ર વિકાસ કાર્યક્રમ)', en: 'UNDP' },
          { gu: 'IMF', en: 'IMF' },
          { gu: 'WEF (વિશ્વ આર્થિક મંચ)', en: 'World Economic Forum' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'માનવ વિકાસ અહેવાલ અને HDI દર વર્ષે UNDP દ્વારા પ્રકાશિત કરવામાં આવે છે.',
          en: 'The Human Development Report and HDI are published by the UNDP.',
        },
      },
    ],
    hashtags: ['#UNDP', '#HDI', '#IndicesAndReports', '#UPSC', '#GPSC'],
  },
  {
    id: 'art-energy-conservation-day-2026',
    slug: 'national-energy-conservation-day-14-december-2026',
    date: '2026-12-14',
    displayDate: '14 Dec 2026',
    longDate: '14 December 2026',
    topicId: 'days',
    examIds: ['GSSSB_CCE', 'GPRB_POLICE', 'TALATI', 'JR_CLERK', 'RRB_NTPC', 'RAILWAY'],
    isImp: false,
    forYouRank: 80,
    readMinutes: 2,
    scope: 'national',
    sourceNote: {
      gu: 'બ્યુરો ઓફ એનર્જી એફિશિયન્સી (BEE), ઊર્જા મંત્રાલય',
      en: 'Bureau of Energy Efficiency (BEE), Ministry of Power',
    },
    visualTheme: {
      badgeText: { gu: 'દિન વિશેષ · 14 ડિસે.', en: 'Important Day · 14 Dec' },
      highlightValue: '14 DEC',
      subCaption: { gu: 'રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસ', en: 'National Energy Conservation Day' },
      gradientFrom: '#0F766E',
      gradientTo: '#115E59',
    },
    title: {
      gu: '14 ડિસેમ્બર: રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસ — BEE દ્વારા ઉદ્યોગો અને સંસ્થાઓને ઊર્જા કાર્યક્ષમતા પુરસ્કાર',
      en: '14 December: National Energy Conservation Day — BEE Honours Industrial & Institutional Leaders',
    },
    inShort: {
      gu: 'ભારતમાં દર વર્ષે 14 ડિસેમ્બરના રોજ બ્યુરો ઓફ એનર્જી એફિશિયન્સી (BEE) દ્વારા ‘રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસ’ ઉજવવામાં આવે છે. ઊર્જા સંરક્ષણ અધિનિયમ, 2001 હેઠળ 1991થી આ દિવસની ઉજવણી થઈ રહી છે.',
      en: 'National Energy Conservation Day is observed annually on 14 December by the Bureau of Energy Efficiency (BEE) under the Ministry of Power to promote energy efficiency and sustainable consumption.',
    },
    keyFacts: [
      {
        term: { gu: 'તારીખ અને સંસ્થા', en: 'Date & Body' },
        definition: { gu: '14 ડિસેમ્બર · BEE (ઊર્જા મંત્રાલય)', en: '14 December · BEE (Ministry of Power)' },
      },
      {
        term: { gu: 'સંબંધિત કાયદો', en: 'Governing Act' },
        definition: { gu: 'ઊર્જા સંરક્ષણ અધિનિયમ, 2001', en: 'Energy Conservation Act, 2001' },
      },
    ],
    story: [
      {
        heading: { gu: 'મુખ્ય ઉદ્દેશ્ય', en: 'Core Objective' },
        paragraphs: [
          {
            gu: 'ભારતની PAT (Perform, Achieve and Trade) યોજના અને સ્ટાર લેબલિંગ કાર્યક્રમ દ્વારા ઉદ્યોગો અને ઘરેલુ ઉપકરણોમાં વીજ બચતને પ્રોત્સાહન અપાય છે.',
            en: 'India’s PAT scheme and Appliance Star Labelling framework drive measurable power savings across heavy industries and households.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસ 14 ડિસેમ્બરે અને વિશ્વ પર્યાવરણ દિવસ 5 જૂને ઉજવાય છે.',
        en: 'National Energy Conservation Day is observed on 14 December every year.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-energy-1',
        articleId: 'art-energy-conservation-day-2026',
        question: {
          gu: 'ભારતમાં રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસ ક્યારે ઉજવવામાં આવે છે?',
          en: 'When is National Energy Conservation Day observed in India?',
        },
        options: [
          { gu: '10 ડિસેમ્બર', en: '10 December' },
          { gu: '14 ડિસેમ્બર', en: '14 December' },
          { gu: '16 ડિસેમ્બર', en: '16 December' },
          { gu: '22 ડિસેમ્બર', en: '22 December' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'દર વર્ષે 14 ડિસેમ્બરે BEE દ્વારા રાષ્ટ્રીય ઊર્જા સંરક્ષણ દિવસની ઉજવણી થાય છે.',
          en: 'National Energy Conservation Day is celebrated annually on 14 December.',
        },
      },
    ],
    hashtags: ['#EnergyConservationDay', '#BEE', '#ImportantDays', '#GSSSB'],
  },
  {
    id: 'art-vijay-diwas-2026',
    slug: 'vijay-diwas-16-december-1971-war-tribute-2026',
    date: '2026-12-16',
    displayDate: '16 Dec 2026',
    longDate: '16 December 2026',
    topicId: 'days',
    examIds: ['GPRB_POLICE', 'GSSSB_CCE', 'GPSC_DYSO', 'TALATI', 'RRB_NTPC', 'SSC_CHSL'],
    isImp: true,
    forYouRank: 87,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'સંરક્ષણ મંત્રાલય / PIB',
      en: 'Ministry of Defence / PIB',
    },
    visualTheme: {
      badgeText: { gu: 'વિજય દિવસ · 1971', en: 'Vijay Diwas · 1971' },
      highlightValue: '16 DEC',
      subCaption: { gu: 'ભારતીય સશસ્ત્ર દળોનું શૌર્ય', en: '1971 Historic Victory' },
      gradientFrom: '#991B1B',
      gradientTo: '#1E293B',
    },
    title: {
      gu: '16 ડિસેમ્બર: વિજય દિવસ — 1971ના યુદ્ધમાં ભારતીય સશસ્ત્ર દળોના ઐતિહાસિક વિજયની ઉજવણી',
      en: '16 December: Vijay Diwas — Nation Pays Tribute to Indian Armed Forces’ Historic 1971 Victory',
    },
    inShort: {
      gu: '16 ડિસેમ્બર 1971ના રોજ પાકિસ્તાની સેનાના આશરે 93,000 સૈનિકોએ ભારતીય સશસ્ત્ર દળો અને મુક્તિ બાહિની સમક્ષ આત્મસમર્પણ કર્યું હતું, જેના પરિણામે બાંગ્લાદેશનો જન્મ થયો હતો. આ શૌર્યની યાદમાં દર વર્ષે 16 ડિસેમ્બરે વિજય દિવસ ઉજવાય છે.',
      en: 'Observed every 16 December, Vijay Diwas commemorates India’s decisive 1971 military victory when over 93,000 Pakistani troops surrendered in Dhaka, leading to the liberation of Bangladesh.',
    },
    keyFacts: [
      {
        term: { gu: 'ઐતિહાસિક તારીખ', en: 'Historic Date' },
        definition: { gu: '16 ડિસેમ્બર 1971 (13 દિવસનું યુદ્ધ)', en: '16 December 1971 (13-day war)' },
      },
      {
        term: { gu: 'ભારતીય આર્મી ચીફ (1971)', en: 'Indian Army Chief (1971)' },
        definition: { gu: 'જનરલ સેમ માણેકશા (પ્રથમ ફિલ્ડ માર્શલ)', en: 'Gen. Sam Manekshaw (India’s 1st Field Marshal)' },
      },
    ],
    story: [
      {
        heading: { gu: 'ઓપરેશન ટ્રાઇડન્ટ અને પાયથોન', en: 'Operation Trident & Python' },
        paragraphs: [
          {
            gu: 'ભારતીય નૌકાદળે 4 ડિસેમ્બરે ઓપરેશન ટ્રાઇડન્ટ હેઠળ કરાચી બંદર પર હુમલો કર્યો હતો (4 ડિસેમ્બર: ભારતીય નૌકાદળ દિવસ). 16 ડિસેમ્બરે ઢાકામાં જનરલ જગજીતસિંહ અરોરા સમક્ષ આત્મસમર્પણ પત્ર પર હસ્તાક્ષર થયા હતા.',
            en: 'The Indian Navy launched Operation Trident on 4 December (observed as Navy Day), while Lt. Gen. Jagjit Singh Aurora accepted the Instrument of Surrender in Dhaka on 16 December 1971.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: '16 ડિસેમ્બર: વિજય દિવસ (1971નું યુદ્ધ); 26 જુલાઈ: કારગિલ વિજય દિવસ (1999નું યુદ્ધ).',
        en: '16 December: Vijay Diwas (1971); 26 July: Kargil Vijay Diwas (1999).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-vijay-1',
        articleId: 'art-vijay-diwas-2026',
        question: {
          gu: '1971ના યુદ્ધ સમયે ભારતીય ભૂમિદળના વડા (Army Chief) કોણ હતા?',
          en: 'Who was the Chief of the Indian Army during the 1971 Indo-Pak war?',
        },
        options: [
          { gu: 'જનરલ કે.એમ. કરિઅપ્પા', en: 'Gen. K.M. Cariappa' },
          { gu: 'જનરલ સેમ માણેકશા', en: 'Gen. Sam Manekshaw' },
          { gu: 'જનરલ કે. સુંદરજી', en: 'Gen. K. Sundarji' },
          { gu: 'જનરલ વી.પી. મલિક', en: 'Gen. V.P. Malik' },
        ],
        correctIndex: 1,
        explanation: {
          gu: '1971ના યુદ્ધ સમયે જનરલ સેમ માણેકશા ભારતીય સેનાના વડા હતા, જેમને પાછળથી ભારતના પ્રથમ ફિલ્ડ માર્શલનું બિરુદ મળ્યું.',
          en: 'Gen. Sam Manekshaw led the Indian Army in 1971 and later became India’s first Field Marshal.',
        },
      },
    ],
    hashtags: ['#VijayDiwas', '#1971War', '#Defence', '#IndianArmedForces'],
  },
  {
    id: 'art-sardar-patel-punyatithi-2026',
    slug: 'sardar-vallabhbhai-patel-punyatithi-15-december-2026',
    date: '2026-12-15',
    displayDate: '15 Dec 2026',
    longDate: '15 December 2026',
    topicId: 'persons',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'GPRB_POLICE', 'TALATI', 'JR_CLERK'],
    isImp: true,
    forYouRank: 93,
    readMinutes: 3,
    scope: 'state',
    sourceNote: {
      gu: 'સાંસ્કૃતિક મંત્રાલય / ગુજરાત માહિતી વિભાગ',
      en: 'Ministry of Culture / Gujarat Information Dept',
    },
    visualTheme: {
      badgeText: { gu: 'વ્યક્તિવિશેષ · ગુજરાત', en: 'Personality · Gujarat' },
      highlightValue: '15 DEC',
      subCaption: { gu: 'સરદાર વલ્લભભાઈ પટેલ પુણ્યતિથિ', en: 'Iron Man of India' },
      gradientFrom: '#4F46E5',
      gradientTo: '#1E1B4B',
    },
    title: {
      gu: '15 ડિસેમ્બર: ભારતના લોખંડી પુરુષ સરદાર વલ્લભભાઈ પટેલની પુણ્યતિથિ — 562 રજવાડાંઓના એકીકરણના શિલ્પી',
      en: '15 December: Remembering Sardar Vallabhbhai Patel on His Death Anniversary — Architect of United India',
    },
    inShort: {
      gu: '15 ડિસેમ્બર 1950ના રોજ ભારતના પ્રથમ નાયબ વડાપ્રધાન અને ગૃહમંત્રી સરદાર વલ્લભભાઈ પટેલનું અવસાન થયું હતું. તેમણે 562 દેશી રજવાડાંઓને ભારતીય સંઘમાં જોડીને અખંડ ભારતનું નિર્માણ કર્યું હતું.',
      en: 'On 15 December 1950, India’s first Deputy Prime Minister and Home Minister Sardar Vallabhbhai Patel passed away. Known as the Iron Man of India, he unified 562 princely states into the Indian Union.',
    },
    keyFacts: [
      {
        term: { gu: 'જન્મ અને નિર્વાણ', en: 'Birth & Passing' },
        definition: { gu: '31 ઓક્ટોબર 1875 (નડિયાદ) — 15 ડિસેમ્બર 1950', en: '31 Oct 1875 (Nadiad) — 15 Dec 1950' },
      },
      {
        term: { gu: '‘સરદાર’ બિરુદ', en: '‘Sardar’ Title' },
        definition: { gu: '1928 બારડોલી સત્યાગ્રહ દરમિયાન બારડોલીની મહિલાઓ દ્વારા', en: 'By women of Bardoli during 1928 Bardoli Satyagraha' },
      },
    ],
    story: [
      {
        heading: { gu: 'ગુજરાત અને ભારતીય ઇતિહાસમાં યોગદાન', en: 'Contribution to Gujarat & India' },
        paragraphs: [
          {
            gu: '1918નો ખેડા સત્યાગ્રહ, 1923નો નાગપુર ઝંડા સત્યાગ્રહ અને 1928નો બારડોલી સત્યાગ્રહ તેમની અજોડ સંગઠન શક્તિનાં ઉદાહરણો છે. ભારત સરકાર દ્વારા 1991માં તેમને મરણોત્તર ‘ભારત રત્ન’ અપાયો હતો.',
            en: 'From the Kheda Satyagraha (1918) to Bardoli (1928) and the integration of princely states with V.P. Menon, Patel shaped modern India’s administrative unity and was posthumously awarded Bharat Ratna in 1991.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: '31 ઓક્ટોબરે રાષ્ટ્રીય એકતા દિવસ અને 15 ડિસેમ્બરે સરદાર પટેલની પુણ્યતિથિ ઉજવાય છે.',
        en: '31 October is National Unity Day; 15 December marks Sardar Patel’s death anniversary.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-patel-1',
        articleId: 'art-sardar-patel-punyatithi-2026',
        question: {
          gu: 'સરદાર વલ્લભભાઈ પટેલને ‘સરદાર’નું બિરુદ કયા સત્યાગ્રહ દરમિયાન મળ્યું હતું?',
          en: 'During which Satyagraha was Vallabhbhai Patel conferred the title ‘Sardar’?',
        },
        options: [
          { gu: 'ખેડા સત્યાગ્રહ', en: 'Kheda Satyagraha' },
          { gu: 'બારડોલી સત્યાગ્રહ (1928)', en: 'Bardoli Satyagraha (1928)' },
          { gu: 'ધરાસણા સત્યાગ્રહ', en: 'Dharasana Satyagraha' },
          { gu: 'રાજકોટ સત્યાગ્રહ', en: 'Rajkot Satyagraha' },
        ],
        correctIndex: 1,
        explanation: {
          gu: '1928ના બારડોલી સત્યાગ્રહની સફળતા બાદ બારડોલીની મહિલાઓએ વલ્લભભાઈને ‘સરદાર’નું બિરુદ આપ્યું હતું.',
          en: 'Following the success of the 1928 Bardoli Satyagraha, the women of Bardoli gave him the title ‘Sardar’.',
        },
      },
    ],
    hashtags: ['#SardarPatel', '#GujaratHistory', '#Personalities', '#StatueOfUnity'],
  },
  {
    id: 'art-gujarat-semiconductor-dholera-2026',
    slug: 'dholera-semiconductor-fab-progress-gujarat-2026',
    date: '2026-12-13',
    displayDate: '13 Dec 2026',
    longDate: '13 December 2026',
    topicId: 'gujarat',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GPSC_STI', 'GSSSB_CCE', 'UPSC_CSE', 'MUNICIPAL'],
    isImp: true,
    forYouRank: 97,
    readMinutes: 4,
    scope: 'state',
    sourceNote: {
      gu: 'ઇન્ડિયા સેમિકન્ડક્ટર મિશન (ISM) અને ગુજરાત સરકાર',
      en: 'India Semiconductor Mission (ISM) & Govt of Gujarat',
    },
    visualTheme: {
      badgeText: { gu: 'ધોલેરા SIR · સેમિકન્ડક્ટર', en: 'Dholera SIR · Fab' },
      highlightValue: '50,000 WSPM',
      subCaption: { gu: 'સેમિકન્ડક્ટર નીતિ ગુજરાત', en: 'Gujarat Semiconductor Hub' },
      gradientFrom: '#DC2626',
      gradientTo: '#7C2D12',
    },
    title: {
      gu: 'ધોલેરા સ્પેશિયલ ઇન્વેસ્ટમેન્ટ રીજન (SIR)માં ભારતના પ્રથમ કોમર્શિયલ સેમિકન્ડક્ટર ફેબના પ્રથમ તબક્કાની કામગીરી વેગવાન',
      en: 'India’s First Commercial Semiconductor Fab at Dholera SIR Reaches Cleanroom Infrastructure Milestone',
    },
    inShort: {
      gu: 'ગુજરાતના ધોલેરા SIR ખાતે ટાટા ઇલેક્ટ્રોનિક્સ અને તાઇવાનની PSMCના સંયુક્ત સાહસ દ્વારા સ્થપાઈ રહેલા ભારતના પ્રથમ કોમર્શિયલ સેમિકન્ડક્ટર ફેબ્રિકેશન પ્લાન્ટમાં ક્લીનરૂમ ઇન્ફ્રાસ્ટ્રક્ચર તબક્કાની પ્રગતિ નોંધાઈ છે. ગુજરાત દેશમાં સ્વતંત્ર સેમિકન્ડક્ટર નીતિ (2022-27) જાહેર કરનાર પ્રથમ રાજ્ય છે.',
      en: 'The Tata Electronics–PSMC commercial semiconductor fab at Dholera SIR in Gujarat reached its cleanroom infrastructure milestone with capacity of 50,000 wafer starts per month (WSPM). Gujarat was the first state in India to launch a dedicated Semiconductor Policy (2022–27).',
    },
    keyFacts: [
      {
        term: { gu: 'સ્થળ', en: 'Location' },
        definition: { gu: 'ધોલેરા SIR, અમદાવાદ જિલ્લો, ગુજરાત', en: 'Dholera SIR, Ahmedabad District, Gujarat' },
      },
      {
        term: { gu: 'ક્ષમતા', en: 'Capacity' },
        definition: { gu: 'દર મહિને 50,000 વેફર સ્ટાર્ટ્સ (WSPM)', en: '50,000 Wafer Starts Per Month (WSPM)' },
      },
    ],
    story: [
      {
        heading: { gu: 'ગુજરાતનો સેમિકન્ડક્ટર કોરિડોર', en: 'Gujarat’s Semiconductor Corridor' },
        paragraphs: [
          {
            gu: 'સાણંદમાં માઇક્રોન, CG પાવર અને કાયન્સના OSAT પ્લાન્ટ તથા ધોલેરામાં ફેબ્રિકેશન પ્લાન્ટને કારણે ગુજરાત ભારતનું સેમિકન્ડક્ટર હબ બની રહ્યું છે.',
            en: 'Together with OSAT units in Sanand (Micron, CG Power, Kaynes) and the Dholera Fab, Gujarat anchors India’s domestic chip ecosystem.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ગુજરાત સેમિકન્ડક્ટર પોલિસી (2022-27) લાવનાર ભારતનું પ્રથમ રાજ્ય છે.',
        en: 'Gujarat is the first Indian state to introduce a dedicated Semiconductor Policy (2022–27).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-dholera-1',
        articleId: 'art-gujarat-semiconductor-dholera-2026',
        question: {
          gu: 'ભારતમાં સૌપ્રથમ સ્વતંત્ર સેમિકન્ડક્ટર નીતિ (2022-27) જાહેર કરનાર પ્રથમ રાજ્ય કયું છે?',
          en: 'Which Indian state was the first to announce a dedicated Semiconductor Policy (2022–27)?',
        },
        options: [
          { gu: 'કર્ણાટક', en: 'Karnataka' },
          { gu: 'તમિલનાડુ', en: 'Tamil Nadu' },
          { gu: 'ગુજરાત', en: 'Gujarat' },
          { gu: 'મહારાષ્ટ્ર', en: 'Maharashtra' },
        ],
        correctIndex: 2,
        explanation: {
          gu: 'ગુજરાત 2022માં સ્વતંત્ર સેમિકન્ડક્ટર નીતિ (2022-27) જાહેર કરનાર દેશનું પ્રથમ રાજ્ય બન્યું હતું.',
          en: 'Gujarat became the first state in India to launch a dedicated Semiconductor Policy (2022–27).',
        },
      },
    ],
    hashtags: ['#DholeraSIR', '#Semiconductor', '#GujaratSpecial', '#MakeInIndia'],
  },
  {
    id: 'art-unesco-kutch-cultural-2026',
    slug: 'kutch-rogan-art-tangaliya-craft-export-promotion-2026',
    date: '2026-12-12',
    displayDate: '12 Dec 2026',
    longDate: '12 December 2026',
    topicId: 'culture',
    examIds: ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'TALATI', 'JR_CLERK'],
    isImp: false,
    forYouRank: 82,
    readMinutes: 3,
    scope: 'state',
    sourceNote: {
      gu: 'વસ્ત્ર મંત્રાલય / ગુજરાત હસ્તકલા નિગમ',
      en: 'Ministry of Textiles / Gujarat Handicrafts Board',
    },
    visualTheme: {
      badgeText: { gu: 'કલા અને સંસ્કૃતિ', en: 'Art & Culture' },
      highlightValue: 'GI TAG',
      subCaption: { gu: 'કચ્છી રોગાન & ટાંગળિયા', en: 'Kutch Rogan & Tangaliya' },
      gradientFrom: '#9333EA',
      gradientTo: '#BE123C',
    },
    title: {
      gu: 'કચ્છની રોગાન કલા અને સુરેન્દ્રનગરના ટાંગળિયા વણાટને વૈશ્વિક નિકાસ ક્લસ્ટર પ્રોત્સાહન યોજનામાં સ્થાન',
      en: 'Kutch Rogan Art and Surendranagar Tangaliya Weave Included in Global GI Craft Export Promotion',
    },
    inShort: {
      gu: 'ગુજરાતના GI-ટેગ ધરાવતા હસ્તકલા ઉત્પાદનો—કચ્છના નિરોણા ગામની રોગાન કલા અને સુરેન્દ્રનગરની ટાંગળિયા શાલને—વૈશ્વિક નિકાસ બજારો સાથે જોડવા ખાસ ક્લસ્ટર સહાય જાહેર કરાઈ છે.',
      en: 'Gujarat’s GI-tagged heritage crafts—Rogan painting of Nirona (Kutch) and Tangaliya weaving of Surendranagar—have been selected for international export facilitation under the craft cluster initiative.',
    },
    keyFacts: [
      {
        term: { gu: 'રોગાન કલા સ્થળ', en: 'Rogan Art Village' },
        definition: { gu: 'નિરોણા ગામ, કચ્છ (એરંડિયાના તેલમાંથી રંગ)', en: 'Nirona Village, Kutch (Castor-oil paint)' },
      },
      {
        term: { gu: 'ટાંગળિયા વણાટ', en: 'Tangaliya Weave' },
        definition: { gu: 'સુરેન્દ્રનગર જિલ્લો (ડાંગસિયા સમુદાય)', en: 'Surendranagar District (Dangasia community)' },
      },
    ],
    story: [
      {
        heading: { gu: 'GI ટેગનું મહત્વ', en: 'Significance of GI Tags' },
        paragraphs: [
          {
            gu: 'રોગાન કલામાં એરંડિયાનું તેલ (Castor Oil) ઉકાળીને પ્રાકૃતિક રંગો સાથે કાપડ પર ઝીણવટભરી ડિઝાઇન તૈયાર કરવામાં આવે છે. પાટણ પટોળા, કચ્છી શાલ અને ટાંગળિયા ગુજરાતનાં મુખ્ય GI-ટેગ હસ્તકલા ઉત્પાદનો છે.',
            en: 'Rogan artisans boil castor oil into a thick paste mixed with natural pigments to paint intricate motifs on fabric. Alongside Patan Patola and Kutchi Shawls, these GI-tagged crafts carry strong export potential.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'કચ્છનું નિરોણા ગામ રોગાન કલા, તાંબાની ઘંટડી અને ખરાદી કામ માટે પ્રસિદ્ધ છે.',
        en: 'Nirona village in Kutch is famous for Rogan art, copper bells, and lacquer woodcraft.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-rogan-1',
        articleId: 'art-unesco-kutch-cultural-2026',
        question: {
          gu: 'કચ્છની પ્રસિદ્ધ રોગાન કલામાં રંગ બનાવવા માટે મુખ્યત્વે શેનો ઉપયોગ થાય છે?',
          en: 'Which oil is traditionally boiled to prepare the paint base in Kutch’s Rogan art?',
        },
        options: [
          { gu: 'નાળિયેરનું તેલ', en: 'Coconut oil' },
          { gu: 'એરંડિયાનું તેલ (Castor oil)', en: 'Castor oil' },
          { gu: 'તલનું તેલ', en: 'Sesame oil' },
          { gu: 'સરસવનું તેલ', en: 'Mustard oil' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'રોગાન કલામાં એરંડિયાના તેલને ઉકાળીને ઘટ્ટ પેસ્ટ બનાવી તેમાં પ્રાકૃતિક રંગો ઉમેરવામાં આવે છે.',
          en: 'Castor oil is heated and thickened into a paste mixed with natural pigments in Rogan painting.',
        },
      },
    ],
    hashtags: ['#RoganArt', '#Tangaliya', '#GITag', '#GujaratCulture', '#GPSC'],
  },
  {
    id: 'art-india-eu-green-hydrogen-2026',
    slug: 'india-eu-green-hydrogen-corridor-kandla-mundra-2026',
    date: '2026-12-11',
    displayDate: '11 Dec 2026',
    longDate: '11 December 2026',
    topicId: 'international',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GPSC_DYSO', 'GPSC_STI', 'GSSSB_CCE'],
    isImp: true,
    forYouRank: 86,
    readMinutes: 4,
    scope: 'international',
    sourceNote: {
      gu: 'નવી અને નવીનીકરણીય ઊર્જા મંત્રાલય (MNRE)',
      en: 'Ministry of New and Renewable Energy (MNRE)',
    },
    visualTheme: {
      badgeText: { gu: 'ગ્રીન હાઇડ્રોજન · કંડલા', en: 'Green Hydrogen · Kandla' },
      highlightValue: '5 MMT',
      subCaption: { gu: 'ભારત–EU ગ્રીન કોરિડોર', en: 'India–EU Green Corridor' },
      gradientFrom: '#0369A1',
      gradientTo: '#059669',
    },
    title: {
      gu: 'ભારત–યુરોપિયન યુનિયન (EU) ગ્રીન હાઇડ્રોજન ભાગીદારી: ગુજરાતના કંડલા બંદરને ગ્રીન હાઇડ્રોજન હબ તરીકે વિકસાવાશે',
      en: 'India–EU Green Hydrogen Partnership Accelerates Kandla Port’s Development as Green Hydrogen Export Hub',
    },
    inShort: {
      gu: 'રાષ્ટ્રીય ગ્રીન હાઇડ્રોજન મિશન હેઠળ ગુજરાતના દીનદયાળ પોર્ટ (કંડલા)ને મુખ્ય નિકાસ હબ તરીકે વિકસાવવા ભારત અને યુરોપિયન યુનિયન વચ્ચે તકનીકી સહયોગ કરાર મજબૂત કરાયા છે. ભારતે 2030 સુધીમાં વાર્ષિક 5 MMT ગ્રીન હાઇડ્રોજન ઉત્પાદનનું લક્ષ્ય રાખ્યું છે.',
      en: 'Under the National Green Hydrogen Mission, India and the European Union expanded clean energy collaboration positioning Deendayal Port (Kandla) in Gujarat as a flagship green hydrogen and ammonia export hub toward India’s 5 MMT annual 2030 target.',
    },
    keyFacts: [
      {
        term: { gu: 'ભારતનું ગ્રીન હાઇડ્રોજન હબ બંદર', en: 'Flagship Hub Port' },
        definition: { gu: 'દીનદયાળ પોર્ટ (કંડલા), ગુજરાત (તુતીકોરિન અને પારાદીપ સાથે)', en: 'Deendayal Port (Kandla), Gujarat' },
      },
      {
        term: { gu: '2030 ઉત્પાદન લક્ષ્યાંક', en: '2030 Production Target' },
        definition: { gu: 'વાર્ષિક 5 મિલિયન મેટ્રિક ટન (MMT)', en: '5 Million Metric Tonnes (MMT) per annum' },
      },
    ],
    story: [
      {
        heading: { gu: 'રાષ્ટ્રીય ગ્રીન હાઇડ્રોજન મિશન', en: 'National Green Hydrogen Mission' },
        paragraphs: [
          {
            gu: 'કંડલા અને મુંદ્રાની આસપાસ સૌર અને પવન ઊર્જાની વિપુલ ઉપલબ્ધતાને કારણે ગુજરાત ગ્રીન હાઇડ્રોજન અને ગ્રીન એમોનિયાના ઉત્પાદનમાં અગ્રેસર છે.',
            en: 'Kutch’s abundant solar and wind potential makes Kandla and Mundra natural hubs for green hydrogen and green ammonia exports to Europe.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ગુજરાતનું કંડલા (દીનદયાળ પોર્ટ) ભારતના 3 પ્રથમ ગ્રીન હાઇડ્રોજન હબ બંદરોમાં સામેલ છે.',
        en: 'Deendayal Port (Kandla) is among India’s first three designated Green Hydrogen Hub ports.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-h2-1',
        articleId: 'art-india-eu-green-hydrogen-2026',
        question: {
          gu: 'રાષ્ટ્રીય ગ્રીન હાઇડ્રોજન મિશન હેઠળ ભારતે 2030 સુધીમાં વાર્ષિક કેટલું ગ્રીન હાઇડ્રોજન ઉત્પાદન કરવાનું લક્ષ્ય રાખ્યું છે?',
          en: 'What is India’s annual Green Hydrogen production target by 2030 under the National Green Hydrogen Mission?',
        },
        options: [
          { gu: '2 MMT', en: '2 MMT' },
          { gu: '5 MMT', en: '5 MMT' },
          { gu: '10 MMT', en: '10 MMT' },
          { gu: '15 MMT', en: '15 MMT' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'ભારતે 2030 સુધીમાં ઓછામાં ઓછું 5 મિલિયન મેટ્રિક ટન (MMT) વાર્ષિક ગ્રીન હાઇડ્રોજન ઉત્પાદનનું લક્ષ્ય રાખ્યું છે.',
          en: 'India aims to produce at least 5 Million Metric Tonnes (MMT) of green hydrogen per annum by 2030.',
        },
      },
    ],
    hashtags: ['#GreenHydrogen', '#KandlaPort', '#IndiaEU', '#MNRE', '#Gujarat'],
  },
  {
    id: 'art-national-health-abdm-2026',
    slug: 'ayushman-bharat-digital-mission-rural-health-centres-2026',
    date: '2026-12-10',
    displayDate: '10 Dec 2026',
    longDate: '10 December 2026',
    topicId: 'national',
    examIds: ['UPSC_CSE', 'GPSC_CLASS_1_2', 'GSSSB_CCE', 'MPHW_FHW', 'GRAM_SEVAK', 'TALATI'],
    isImp: true,
    forYouRank: 85,
    readMinutes: 3,
    scope: 'national',
    sourceNote: {
      gu: 'આરોગ્ય અને પરિવાર કલ્યાણ મંત્રાલય (MoHFW)',
      en: 'Ministry of Health & Family Welfare (MoHFW)',
    },
    visualTheme: {
      badgeText: { gu: 'રાષ્ટ્રીય આરોગ્ય · ABDM', en: 'National Health · ABDM' },
      highlightValue: '70 Cr+ ABHA',
      subCaption: { gu: 'આયુષ્માન ભારત ડિજિટલ મિશન', en: 'Ayushman Bharat Digital Mission' },
      gradientFrom: '#E11D48',
      gradientTo: '#881337',
    },
    title: {
      gu: 'આયુષ્માન ભારત ડિજિટલ મિશન (ABDM) હેઠળ 70 કરોડથી વધુ ABHA ID અને ગ્રામીણ આરોગ્ય કેન્દ્રોનું ડિજિટાઇઝેશન પૂર્ણ',
      en: 'Ayushman Bharat Digital Mission (ABDM) Crosses 70 Crore ABHA IDs With Rural Primary Health Integration',
    },
    inShort: {
      gu: 'રાષ્ટ્રીય આરોગ્ય સત્તામંડળ (NHA)ના તાજેતરના અહેવાલ મુજબ દેશમાં 70 કરોડથી વધુ ABHA (Ayushman Bharat Health Account) ID બની ચૂક્યા છે. પ્રાથમિક આરોગ્ય કેન્દ્રો (PHC) અને સબ-સેન્ટર્સમાં MPHW અને FHW કર્મચારીઓ દ્વારા ડિજિટલ હેલ્થ રેકોર્ડ લિંક કરાઈ રહ્યા છે.',
      en: 'According to the National Health Authority (NHA), India crossed 70 crore ABHA Health IDs under ABDM, integrating rural Primary Health Centres and Gram Panchayat clinics into interoperable digital health records.',
    },
    keyFacts: [
      {
        term: { gu: 'સંચાલન સંસ્થા', en: 'Implementing Agency' },
        definition: { gu: 'રાષ્ટ્રીય આરોગ્ય સત્તામંડળ (NHA)', en: 'National Health Authority (NHA)' },
      },
      {
        term: { gu: 'ABHA ID આંકડા', en: 'ABHA Format' },
        definition: { gu: '14-અંકનો અનન્ય હેલ્થ આઇડેન્ટિફિકેશન નંબર', en: '14-digit unique health identification number' },
      },
    ],
    story: [
      {
        heading: { gu: 'ગ્રામીણ આરોગ્ય તંત્રમાં સુધારો', en: 'Impact on Rural Healthcare' },
        paragraphs: [
          {
            gu: 'ગ્રામીણ સ્તરે PHC, CHC અને હેલ્થ એન્ડ વેલનેસ સેન્ટર્સમાં Scan & Share દ્વારા OPD રજિસ્ટ્રેશન ઝડપી બન્યું છે, જે MPHW/FHW અને ગ્રામ સેવક સંકલિત આરોગ્ય અભિયાન માટે મહત્વનું છે.',
            en: 'Scan & Share QR-based OPD registration has cut waiting queues at PHCs and Ayushman Arogya Mandirs across rural districts.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'ABHA ID 14-અંકનો હોય છે અને તેનું સંચાલન National Health Authority (NHA) કરે છે.',
        en: 'ABHA ID is a 14-digit number managed by the National Health Authority (NHA).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-abdm-1',
        articleId: 'art-national-health-abdm-2026',
        question: {
          gu: 'આયુષ્માન ભારત હેલ્થ એકાઉન્ટ (ABHA) ID કેટલા અંકોનો હોય છે?',
          en: 'How many digits are in an Ayushman Bharat Health Account (ABHA) ID?',
        },
        options: [
          { gu: '10 અંક', en: '10 digits' },
          { gu: '12 અંક', en: '12 digits' },
          { gu: '14 અંક', en: '14 digits' },
          { gu: '16 અંક', en: '16 digits' },
        ],
        correctIndex: 2,
        explanation: {
          gu: 'ABHA ID એ 14-અંકનો અનન્ય ડિજિટલ હેલ્થ ઓળખ નંબર છે.',
          en: 'ABHA ID is a 14-digit unique digital health identifier.',
        },
      },
    ],
    hashtags: ['#ABDM', '#NationalHealth', '#NHA', '#MPHW', '#GramSevak'],
  },
  {
    id: 'art-bhashini-land-records-2026',
    slug: 'svamitva-digital-land-records-revenue-e-dhara-gujarat-2026',
    date: '2026-12-09',
    displayDate: '09 Dec 2026',
    longDate: '09 December 2026',
    topicId: 'other',
    examIds: ['REVENUE_TALATI', 'TALATI', 'JR_CLERK', 'GRAM_SEVAK', 'GSSSB_CCE', 'GPSC_DYSO'],
    isImp: false,
    forYouRank: 83,
    readMinutes: 3,
    scope: 'state',
    sourceNote: {
      gu: 'મહેસૂલ વિભાગ / પંચાયતી રાજ મંત્રાલય',
      en: 'Revenue Department / Ministry of Panchayati Raj',
    },
    visualTheme: {
      badgeText: { gu: 'ડિજિટલ મહેસૂલ · e-ધરા', en: 'Digital Revenue · e-Dhara' },
      highlightValue: '7/12 & 8-A',
      subCaption: { gu: 'સ્વામિત્વ અને જમીન રેકોર્ડ', en: 'SVAMITVA & Land Records' },
      gradientFrom: '#475569',
      gradientTo: '#1E293B',
    },
    title: {
      gu: 'સ્વામિત્વ યોજના અને ગુજરાતની e-ધરા પ્રણાલીનું એકીકરણ: ગ્રામીણ પ્રોપર્ટી કાર્ડ અને 7/12 ઉતારા ઓનલાઇન ઉપલબ્ધ',
      en: 'SVAMITVA Scheme & Gujarat’s e-Dhara Portal Integration Streamlines Rural Property Cards and 7/12 Land Records',
    },
    inShort: {
      gu: 'કેન્દ્રની SVAMITVA (Survey of Villages and Mapping with Improvised Technology in Village Areas) યોજના હેઠળ ડ્રોન સર્વેક્ષણ દ્વારા તૈયાર પ્રોપર્ટી કાર્ડને ગુજરાતના મહેસૂલ વિભાગના iORA અને e-ધરા પોર્ટલ સાથે વધુ સુગમ બનાવાયું છે.',
      en: 'Drone-mapped rural property cards under the SVAMITVA scheme have been further integrated with Gujarat’s e-Dhara and iORA revenue systems, simplifying 7/12 and 8-A record verification for Revenue Talatis and Gram Panchayats.',
    },
    keyFacts: [
      {
        term: { gu: 'મંત્રાલય', en: 'Nodal Ministry' },
        definition: { gu: 'પંચાયતી રાજ મંત્રાલય + સર્વે ઓફ ઇન્ડિયા', en: 'Ministry of Panchayati Raj + Survey of India' },
      },
      {
        term: { gu: 'ગુજરાત મહેસૂલ પોર્ટલ', en: 'Gujarat Revenue Portal' },
        definition: { gu: 'e-ધરા, AnyROR અને iORA', en: 'e-Dhara, AnyROR & iORA' },
      },
    ],
    story: [
      {
        heading: { gu: 'ગ્રામીણ વહીવટમાં પારદર્શિતા', en: 'Transparency in Rural Governance' },
        paragraphs: [
          {
            gu: 'ગામતળ જમીનના પ્રોપર્ટી કાર્ડ મળવાથી ગ્રામીણ નાગરિકોને બેંક લોન, મિલકત વિવાદ નિવારણ અને પંચાયત કર આકારણીમાં સરળતા રહે છે.',
            en: 'Property cards for village abadi lands enable rural citizens to access institutional credit and reduce boundary disputes.',
          },
        ],
      },
    ],
    examPoints: [
      {
        gu: 'SVAMITVA યોજના પંચાયતી રાજ મંત્રાલય દ્વારા 24 એપ્રિલ 2020 (રાષ્ટ્રીય પંચાયતી રાજ દિવસ) થી શરૂ કરાઈ હતી.',
        en: 'SVAMITVA scheme was launched on 24 April 2020 (National Panchayati Raj Day).',
      },
    ],
    mcqs: [
      {
        id: 'mcq-svamitva-1',
        articleId: 'art-bhashini-land-records-2026',
        question: {
          gu: 'ગ્રામીણ વિસ્તારોમાં ડ્રોન સર્વેક્ષણ દ્વારા પ્રોપર્ટી કાર્ડ આપતી SVAMITVA યોજના કયા મંત્રાલયની છે?',
          en: 'Which Union Ministry administers the SVAMITVA scheme for drone-based rural property cards?',
        },
        options: [
          { gu: 'ગ્રામીણ વિકાસ મંત્રાલય', en: 'Ministry of Rural Development' },
          { gu: 'પંચાયતી રાજ મંત્રાલય', en: 'Ministry of Panchayati Raj' },
          { gu: 'કૃષિ મંત્રાલય', en: 'Ministry of Agriculture' },
          { gu: 'ગૃહ મંત્રાલય', en: 'Ministry of Home Affairs' },
        ],
        correctIndex: 1,
        explanation: {
          gu: 'SVAMITVA યોજના પંચાયતી રાજ મંત્રાલય દ્વારા સર્વે ઓફ ઇન્ડિયાના સહયોગથી ચલાવાય છે.',
          en: 'The Ministry of Panchayati Raj administers SVAMITVA in collaboration with Survey of India.',
        },
      },
    ],
    hashtags: ['#SVAMITVA', '#eDhara', '#RevenueTalati', '#Panchayat', '#Gujarat'],
  },
  ...ARCHIVE_2026_ARTICLES,
];

export const PLANS: PlanTier[] = [
  {
    id: 'starter',
    name: 'BharatGyanPath CA Starter',
    category: 'current_affairs',
    durationLabel: { gu: '1 મહિનો', en: '1 month' },
    priceInr: 49,
    originalInr: 99,
    savePercent: 51,
    compareNote: {
      gu: 'સામાન્ય ₹99 પ્લાન કરતાં ₹50 સસ્તો',
      en: '₹50 less than typical ₹99/mo plan',
    },
    features: [
      { gu: 'દૈનિક PDF નોટ્સ (ગુજરાતી + અંગ્રેજી)', en: 'Daily PDF Notes (Gujarati & English)' },
      { gu: 'આર્ટિકલ વાઈઝ સ્ટડી નોટ્સ', en: 'Post-Wise Study Notes' },
      { gu: 'પ્રેક્ટિસ MCQs અને ડેઇલી ક્વિઝ', en: 'Practice MCQs & Daily Quiz' },
    ],
  },
  {
    id: 'smart',
    name: 'BharatGyanPath CA Smart',
    category: 'current_affairs',
    durationLabel: { gu: '3 મહિના', en: '3 months' },
    priceInr: 79,
    originalInr: 129,
    savePercent: 39,
    compareNote: {
      gu: 'સામાન્ય ₹129 પ્લાન કરતાં ₹50 સસ્તો',
      en: '₹50 less than typical ₹129 3-mo plan',
    },
    features: [
      { gu: 'દૈનિક અને સાપ્તાહિક PDF નોટ્સ', en: 'Daily & Weekly PDF Notes' },
      { gu: 'આર્ટિકલ વાઈઝ સ્ટડી નોટ્સ', en: 'Post-Wise Study Notes' },
      { gu: 'પ્રેક્ટિસ MCQs અને કસ્ટમ ક્વિઝ', en: 'Practice MCQs & Custom Quiz' },
    ],
  },
  {
    id: 'premium',
    name: 'BharatGyanPath CA Premium',
    category: 'current_affairs',
    durationLabel: { gu: '6 મહિના', en: '6 months' },
    priceInr: 129,
    originalInr: 179,
    savePercent: 28,
    compareNote: {
      gu: 'સામાન્ય ₹179 પ્લાન કરતાં ₹50 સસ્તો',
      en: '₹50 less than typical ₹179 6-mo plan',
    },
    features: [
      { gu: 'દૈનિક, સાપ્તાહિક અને માસિક PDF નોટ્સ', en: 'Daily, Weekly & Monthly PDF Notes' },
      { gu: 'તમામ 17 પરીક્ષાઓ માટે વિષયવાર નોટ્સ', en: 'Exam-Wise Notes for 17 Exams' },
      { gu: 'અનલિમિટેડ MCQs અને રિવિઝન ટેસ્ટ', en: 'Unlimited MCQs & Revision Tests' },
    ],
  },
  {
    id: 'ultimate',
    name: 'BharatGyanPath CA Ultimate',
    category: 'current_affairs',
    durationLabel: { gu: '1 વર્ષ', en: '1 year' },
    priceInr: 199,
    originalInr: 249,
    savePercent: 20,
    popular: true,
    compareNote: {
      gu: 'સામાન્ય ₹249/વર્ષ કરતાં ₹50 સસ્તો',
      en: '₹50 less than typical ₹249/yr plan',
    },
    features: [
      { gu: '12 મહિનાનું દૈનિક, સાપ્તાહિક અને માસિક PDF', en: '12-Month Daily, Weekly & Monthly PDF' },
      { gu: 'સંપૂર્ણ દ્વિભાષી આર્ટિકલ અને સ્ટેટિક GK', en: 'Full Bilingual Post Notes & Static GK' },
      { gu: 'અનલિમિટેડ ડેઇલી, કસ્ટમ ક્વિઝ અને બુકમાર્ક', en: 'Unlimited Daily & Custom Quizzes + Revision' },
    ],
  },
];

export const GCERT_PLANS: PlanTier[] = [
  ...([6, 7, 8, 9, 10, 11, 12] as const).map((std) => ({
    id: `gcert_std_${std}`,
    name:
      std === 10
        ? 'GyanSetu Std 10 (SSC)'
        : std === 11
          ? 'GyanSetu Std 11 (All Streams)'
          : std === 12
            ? 'GyanSetu Std 12 (HSC All Streams)'
            : `GyanSetu Std ${std}`,
    category: 'gcert' as const,
    standard: std,
    durationLabel: { gu: '1 વર્ષ', en: '1 year' },
    priceInr: 100,
    originalInr: 199,
    savePercent: 50,
    features: [
      {
        gu: `ધોરણ ${std} ના તમામ વિષયોની બુક-ટાઇપ નોટ્સ`,
        en: `Book-style notes for ALL Std ${std} subjects`,
      },
      {
        gu: 'અનુક્રમણિકાના બધા પ્રકરણો: MCQs, સ્વાધ્યાય & IMP',
        en: 'Every index chapter: MCQs, Textbook Q&A & IMP',
      },
      {
        gu: 'રિવિઝન નોટ્સ, PDF & BharatGyanPath મોડેલ પેપર',
        en: 'Revision Notes, PDF & BharatGyanPath Model Papers',
      },
    ],
  })),
  {
    id: 'gcert_all_6_12',
    name: 'Sampoorna 6–12 Maha Pass',
    category: 'gcert',
    standard: 'all',
    durationLabel: { gu: '1 વર્ષ (ધો. 6–12 બધા)', en: '1 year (All Std 6–12)' },
    priceInr: 599,
    originalInr: 700,
    savePercent: 14,
    popular: true,
    compareNote: {
      gu: 'અલગ લેતા ₹700 → બંડલમાં ₹101 ની સીધી બચત',
      en: 'Save ₹101 vs ₹700 for 7 individual standards',
    },
    features: [
      {
        gu: 'ધોરણ 6, 7, 8, 9, 10, 11 અને 12 — સાતેય ધોરણ અનલોક',
        en: 'Unlocks ALL 7 standards (Std 6 to 12)',
      },
      {
        gu: '11–12 Science, Commerce & Arts બધા વિષયો સહિત',
        en: 'Includes Science, Commerce & Arts streams',
      },
      {
        gu: 'સંપૂર્ણ બુક-મોડ, અનલિમિટેડ MCQ ટેસ્ટ & PDF નોટ્સ',
        en: 'Full Book Mode, Unlimited MCQ Tests & PDF Notes',
      },
    ],
  },
];

export const ALL_PLANS: PlanTier[] = [...PLANS, ...GCERT_PLANS];
