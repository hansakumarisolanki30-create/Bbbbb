import { WritingFormatGuide } from '../types/gcertLang';

export const WRITING_SKILLS_GUIDES: WritingFormatGuide[] = [
  // ===================== GUJARATI WRITING SKILLS =====================
  {
    id: 'gu-w-1',
    subject: 'gujarati',
    title: { gu: 'નિબંધ લેખન (Essay Writing)', en: 'Gujarati Essay Writing' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '8–15 ગુણ',
    purpose: {
      gu: 'આપેલા વિષય પર સુસંગત, સચોટ અને પ્રભાવશાળી ભાષામાં વિચારોની વ્યવસ્થિત રજૂઆત.',
      en: 'Structured essay presentation with intro, body, quotes, and conclusion.',
    },
    structureSteps: [
      { gu: '1. આકર્ષક શીર્ષક અને પ્રસ્તાવના (કાવ્યપંક્તિ કે સુવિચારથી શરૂઆત)', en: 'Title & hook intro' },
      { gu: '2. વિષયના મુદ્દાવાર 3–4 પેટા ફકરા (ફાયદા, નુકસાન, ઉદાહરણો, તથ્યો)', en: '3–4 body paragraphs' },
      { gu: '3. અસરકારક ઉપસંહાર (સકારાત્મક સંદેશ / સમાધાન)', en: 'Positive conclusion' },
    ],
    sampleTemplate: `“શિક્ષણ એ જ સાચો વિકાસ છે.”\n\n• પ્રસ્તાવના: વિષયનું મહત્વ (3–4 વાક્યો)\n• મુખ્ય મુદ્દાઓ: (1) આજની સ્થિતિ (2) લાભ અને પડકારો (3) આપણી જવાબદારી\n• ઉપસંહાર: સકારાત્મક વિચાર સાથે સમાપન.`,
    scoringTips: [
      { gu: 'શુદ્ધ જોડણી અને યોગ્ય વિરામચિહ્નો જાળવો.', en: 'Keep spelling & punctuation accurate.' },
      { gu: '1–2 યોગ્ય કહેવતો કે કાવ્યપંક્તિઓ ઉમેરો.', en: 'Add 1–2 relevant quotes.' },
    ],
  },
  {
    id: 'gu-w-2',
    subject: 'gujarati',
    title: { gu: 'પત્રલેખન અને અરજી લેખન', en: 'Letter & Application Writing' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '5–8 ગુણ',
    purpose: {
      gu: 'અનૌપચારિક (મિત્ર/પિતાને) અને ઔપચારિક અરજી (આચાર્ય/અધિકારી/નોકરી માટે).',
      en: 'Formal applications and informal personal letters.',
    },
    structureSteps: [
      { gu: '1. જમણી બાજુ: મોકલનારનું સરનામું અને તારીખ', en: 'Sender address & date (top-right)' },
      { gu: '2. ડાબી બાજુ: પ્રતિ, હોદ્દો, સરનામું અને વિષય (અરજી માટે)', en: 'Recipient & Subject line' },
      { gu: '3. સંબોધન (માનનીય સાહેબ / પ્રિય મિત્ર) અને મુખ્ય લખાણ (2 ફકરા)', en: 'Salutation & concise body' },
      { gu: '4. અંતે: આપનો વિશ્વાસુ / લિ. તમારો મિત્ર + હસ્તાક્ષર', en: 'Sign-off' },
    ],
    sampleTemplate: `અ.બ.ક.\nસરનામું: ગાંધીનગર\nતારીખ: __/__/2026\n\nપ્રતિ,\nઆચાર્યશ્રી,\n_____________ વિદ્યાલય.\n\nવિષય: રજા ચિઠ્ઠી / બોનાફાઇડ પ્રમાણપત્ર બાબત.\n\nમાનનીય સાહેબશ્રી,\nસવિનય જણાવવાનું કે...\n\nઆપનો આજ્ઞાંકિત,\n(નામ & ધોરણ)`,
    scoringTips: [
      { gu: 'પરીક્ષામાં પોતાનું સાચું નામ ન લખતાં ‘અ.બ.ક.’ લખો.', en: 'Use placeholder names in board exams.' },
    ],
  },
  {
    id: 'gu-w-3',
    subject: 'gujarati',
    title: { gu: 'અહેવાલ લેખન (Report Writing)', en: 'Gujarati Report Writing' },
    standards: [7, 8, 9, 10, 11, 12],
    marksRange: '4–6 ગુણ',
    purpose: {
      gu: 'શાળામાં કે સમાજમાં બનેલા કાર્યક્રમની ભૂતકાળમાં તટસ્થ અને ક્રમબદ્ધ માહિતી.',
      en: 'Objective past-tense summary of an event or celebration.',
    },
    structureSteps: [
      { gu: '1. ટૂંકું અને સ્પષ્ટ શીર્ષક', en: 'Crisp headline' },
      { gu: '2. સ્થળ અને તારીખ', en: 'Place & date' },
      { gu: '3. કાર્યક્રમની શરૂઆત, મુખ્ય પ્રવૃત્તિ, મહેમાનનું વક્તવ્ય અને સમાપન', en: 'Sequence of events in past tense' },
    ],
    sampleTemplate: `શીર્ષક: શાળામાં ‘વૃક્ષારોપણ દિન’ની ઉજવણી\nઅમદાવાદ, તા. 15 ઑગસ્ટ 2026\n\nઆજ રોજ અમારી શાળામાં...\n• મુખ્ય અતિથિ, પ્રવૃત્તિઓ, વિદ્યાર્થીઓનો ઉત્સાહ\n• અંતે રાષ્ટ્રગીત સાથે કાર્યક્રમ સંપન્ન થયો.`,
    scoringTips: [
      { gu: 'અહેવાલ હંમેશાં ભૂતકાળ (થયું, ઉજવાયું) માં જ લખો.', en: 'Always use past tense.' },
    ],
  },
  {
    id: 'gu-w-4',
    subject: 'gujarati',
    title: { gu: 'વિચારવિસ્તાર, સારાંશ, વાર્તા, સંવાદ & ચિત્ર વર્ણન', en: 'Expansion, Summary, Story, Dialogue & Picture' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '4–8 ગુણ',
    purpose: {
      gu: 'સર્જનાત્મક અને વિશ્લેષણાત્મક લેખન કૌશલ્ય માટે સંપૂર્ણ ફોર્મેટ ગાઇડ.',
      en: 'Quick master formats for all supplementary writing tasks.',
    },
    structureSteps: [
      { gu: '• વિચારવિસ્તાર: 3 ફકરા — (1) અર્થ સમજૂતી (2) ઉદાહરણો/સાબિતી (3) બોધ/ઉપસંહાર.', en: 'Expansion: meaning, examples, moral.' },
      { gu: '• સારાંશ (સંક્ષેપીકરણ): મૂળ ફકરાના 1/3 ભાગમાં લખો + સચોટ શીર્ષક આપો.', en: 'Summary: 1/3 length + crisp title.' },
      { gu: '• વાર્તા લેખન: શીર્ષક + ભૂતકાળમાં ઘટનાક્રમ + અંતે ‘બોધ’.', en: 'Story: title + events + moral.' },
      { gu: '• સંવાદ / ચિત્ર વર્ણન / સૂચના: સ્પષ્ટ પાત્રનામ, ક્રમબદ્ધ અવલોકન, સરળ ભાષા.', en: 'Dialogue / Picture / Notice.' },
    ],
    sampleTemplate: `સૂચના લેખન:\n• ‘નોટિસ’ શબ્દ, તારીખ, ટૂંકું શીર્ષક, કોના માટે, શું કરવાનું છે, સમય/સ્થળ, હસ્તાક્ષર.`,
    scoringTips: [
      { gu: 'સંક્ષેપીકરણમાં પોતાની બાજુથી નવા ઉદાહરણો ન ઉમેરો અને શીર્ષક અચૂક લખો.', en: 'Never add personal opinions in summary writing.' },
    ],
  },

  // ===================== ENGLISH WRITING SKILLS =====================
  {
    id: 'en-w-1',
    subject: 'english',
    title: { gu: 'Essay & Paragraph Writing (નિબંધ)', en: 'Essay & Paragraph Writing' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '6–10 Marks',
    purpose: {
      gu: 'બોર્ડની પરીક્ષામાં આપેલા મુદ્દાઓ (Points) પરથી શુદ્ધ અને સ્પષ્ટ અંગ્રેજી નિબંધ.',
      en: 'Clear, coherent essay organized around the prescribed prompt points.',
    },
    structureSteps: [
      { gu: '1. Title + Introduction (3–4 sentences defining the topic)', en: 'Title & Hook Introduction' },
      { gu: '2. Body Paragraphs (cover EVERY given bullet point)', en: 'Cover all given points' },
      { gu: '3. Conclusion (balanced final thought / call to action)', en: 'Strong conclusion' },
    ],
    sampleTemplate: `Title: Save Environment, Save Future\n\nIntroduction: Today, environmental protection is the greatest need of humanity...\nBody: (Cover Causes → Effects → Practical Solutions)\nConclusion: If every citizen plants one tree and avoids plastic, our Earth will stay green forever.`,
    scoringTips: [
      { gu: 'Use short, grammatically correct sentences instead of risky complex ones.', en: 'Clarity beats overly long sentences.' },
    ],
  },
  {
    id: 'en-w-2',
    subject: 'english',
    title: { gu: 'Email, Letter & Job Application (પત્ર & અરજી)', en: 'Email, Formal Letter & Job Application' },
    standards: [7, 8, 9, 10, 11, 12],
    marksRange: '5–6 Marks',
    purpose: {
      gu: 'GSEB SSC અને HSC ના સૌથી વધુ સ્કોરિંગ પ્રશ્નો — Email અને Application.',
      en: 'High-scoring GSEB blueprint formats for Email, Letters & Job Applications.',
    },
    structureSteps: [
      { gu: '• Email Box: To, From, Date, Subject → Salutation → 2 short paragraphs → Regards.', en: 'Email box format' },
      { gu: '• Application (Std 11–12): Sender → Date → To → Subject → Salutation → Bio-data Table → Qualifications → Closing → Enclosures.', en: 'Job Application with Bio-data' },
    ],
    sampleTemplate: `From: student.abc@example.com\nTo: principal.school@example.com\nDate: 15th December, 2026\nSubject: Application for three days’ leave.\n\nRespected Sir/Madam,\nWith reference to the subject cited above, I humbly request...\n\nYours faithfully,\nABC (Std 10-A)`,
    scoringTips: [
      { gu: 'Always draw a neat box around Email and Notice writing.', en: 'Box format earns clean presentation marks.' },
    ],
  },
  {
    id: 'en-w-3',
    subject: 'english',
    title: { gu: 'Report, Notice, Speech & Dialogue Writing', en: 'Report, Notice, Speech & Dialogue' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '4–5 Marks',
    purpose: {
      gu: 'ઇવેન્ટ રિપોર્ટ (Past Tense), શાળાની નોટિસ અને સ્પીચ/સંવાદના સરળ નમૂના.',
      en: 'Ready templates for Notice, Event Report, Speech & Dialogue.',
    },
    structureSteps: [
      { gu: '• Notice: Organization Name → NOTICE → Date → Heading → Who/When/Where → Signatory.', en: 'Notice layout' },
      { gu: '• Report: Headline + Place/Date + Past-tense factual summary.', en: 'Report layout' },
      { gu: '• Speech: “Good morning respected Principal, teachers and dear friends...”', en: 'Speech opener' },
    ],
    sampleTemplate: `ABC HIGH SCHOOL, RAJKOT\nNOTICE\nDate: 12 December 2026\nAnnual Sports Day\nAll students are informed that the Annual Sports Day will be held on 24th December at the school ground. Interested students should give their names to the sports teacher by 18th December.\nHead Boy`,
    scoringTips: [
      { gu: 'Keep notices crisp (50–60 words) with exact date, time, and venue.', en: 'Precision gets full marks.' },
    ],
  },
  {
    id: 'en-w-4',
    subject: 'english',
    title: { gu: 'Story, Picture Description, Summary & Comprehension', en: 'Story, Picture, Summary & Unseen Passages' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    marksRange: '4–10 Marks',
    purpose: {
      gu: 'ચિત્ર વર્ણન (Present Continuous), વાર્તા (Simple Past), સારાંશ (1/3 + Title) અને ફકરા પરથી પ્રશ્નોત્તરી.',
      en: 'Visual description, storytelling, précis writing, and reading comprehension.',
    },
    structureSteps: [
      { gu: '• Picture Description: “This is a picture of a... There are... A boy is playing...”', en: 'Start with setting, then actions.' },
      { gu: '• Summary: Read twice → pick main idea → remove examples → write 1/3 + Title.', en: '1/3 length rule + title.' },
      { gu: '• Comprehension: Match tense of question in your answer (Does → -s/-es; Did → V2).', en: 'Keep answer tense exact.' },
    ],
    sampleTemplate: `Comprehension Tip:\nQ: Where did Mohan go yesterday?\nA: Mohan went to the library yesterday. (did + go → went!)`,
    scoringTips: [
      { gu: 'Never copy-paste blindly in comprehension; frame a complete sentence matching the question tense.', en: 'Exact tense match ensures full marks.' },
    ],
  },
];
