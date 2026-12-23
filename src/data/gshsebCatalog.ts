import { BoardChapter, BoardSubject } from '../types/gshseb';

export const BOARD_SUBJECTS: BoardSubject[] = [
  // General (Std 6–10) — ALL Core, Language & Elective Subjects
  { id: 'maths', name: { gu: 'ગણિત', en: 'Mathematics' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#1D4ED8', category: 'core' },
  { id: 'science', name: { gu: 'વિજ્ઞાન અને ટેકનોલોજી', en: 'Science & Tech' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#0284C7', category: 'core' },
  { id: 'social', name: { gu: 'સામાજિક વિજ્ઞાન', en: 'Social Science' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#D97706', category: 'core' },
  { id: 'gujarati', name: { gu: 'ગુજરાતી (FL)', en: 'Gujarati (FL)' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#E11D48', category: 'language' },
  { id: 'english', name: { gu: 'અંગ્રેજી (SL)', en: 'English (SL)' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#059669', category: 'language' },
  { id: 'hindi', name: { gu: 'હિન્દી (SL)', en: 'Hindi (SL)' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#EA580C', category: 'language' },
  { id: 'sanskrit', name: { gu: 'સંસ્કૃત (SL)', en: 'Sanskrit (SL)' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#9333EA', category: 'language' },
  { id: 'computer', name: { gu: 'કમ્પ્યુટર / ICT', en: 'Computer Studies' }, standards: [6, 7, 8, 9, 10], stream: 'general', accentColor: '#0F766E', category: 'elective' },

  // Std 11–12 Science (ALL Core + Compulsory Languages + Computer)
  { id: 'physics', name: { gu: 'ભૌતિક વિજ્ઞાન (Physics)', en: 'Physics' }, standards: [11, 12], stream: 'science', accentColor: '#1D4ED8', category: 'stream' },
  { id: 'chemistry', name: { gu: 'રસાયણ વિજ્ઞાન (Chemistry)', en: 'Chemistry' }, standards: [11, 12], stream: 'science', accentColor: '#0D9488', category: 'stream' },
  { id: 'biology', name: { gu: 'જીવવિજ્ઞાન (Biology)', en: 'Biology' }, standards: [11, 12], stream: 'science', accentColor: '#16A34A', category: 'stream' },
  { id: 'sci_maths', name: { gu: 'ગણિત (Mathematics)', en: 'Mathematics' }, standards: [11, 12], stream: 'science', accentColor: '#7C3AED', category: 'stream' },
  { id: 'sci_gujarati', name: { gu: 'ગુજરાતી (ફરજિયાત)', en: 'Gujarati (Compulsory)' }, standards: [11, 12], stream: 'science', accentColor: '#E11D48', category: 'language' },
  { id: 'sci_english', name: { gu: 'અંગ્રેજી (ફરજિયાત)', en: 'English (Compulsory)' }, standards: [11, 12], stream: 'science', accentColor: '#059669', category: 'language' },
  { id: 'sci_computer', name: { gu: 'કમ્પ્યુટર અભ્યાસ', en: 'Computer Studies' }, standards: [11, 12], stream: 'science', accentColor: '#0F766E', category: 'elective' },

  // Std 11–12 Commerce (ALL Core + SPCC + Compulsory Languages + Computer)
  { id: 'accounts', name: { gu: 'નામાનાં મૂળતત્વો (Accounts)', en: 'Accountancy' }, standards: [11, 12], stream: 'commerce', accentColor: '#1E40AF', category: 'stream' },
  { id: 'statistics', name: { gu: 'આંકડાશાસ્ત્ર (Statistics)', en: 'Statistics' }, standards: [11, 12], stream: 'commerce', accentColor: '#0369A1', category: 'stream' },
  { id: 'economics', name: { gu: 'અર્થશાસ્ત્ર (Economics)', en: 'Economics' }, standards: [11, 12], stream: 'commerce', accentColor: '#B45309', category: 'stream' },
  { id: 'ba', name: { gu: 'વાણિજ્ય વ્યવસ્થા (BA/OCM)', en: 'Business Admin (BA)' }, standards: [11, 12], stream: 'commerce', accentColor: '#BE123C', category: 'stream' },
  { id: 'spcc', name: { gu: 'SPCC (સેક્રેટરિયલ પ્રેક્ટિસ)', en: 'SP & CC' }, standards: [11, 12], stream: 'commerce', accentColor: '#0D9488', category: 'elective' },
  { id: 'com_gujarati', name: { gu: 'ગુજરાતી (ફરજિયાત)', en: 'Gujarati (Compulsory)' }, standards: [11, 12], stream: 'commerce', accentColor: '#E11D48', category: 'language' },
  { id: 'com_english', name: { gu: 'અંગ્રેજી (ફરજિયાત)', en: 'English (Compulsory)' }, standards: [11, 12], stream: 'commerce', accentColor: '#059669', category: 'language' },
  { id: 'com_computer', name: { gu: 'કમ્પ્યુટર અભ્યાસ', en: 'Computer Studies' }, standards: [11, 12], stream: 'commerce', accentColor: '#0F766E', category: 'elective' },

  // Std 11–12 Arts (ALL Core + Split Sociology & Psychology + Philosophy + Languages)
  { id: 'history', name: { gu: 'ઇતિહાસ (History)', en: 'History' }, standards: [11, 12], stream: 'arts', accentColor: '#B45309', category: 'stream' },
  { id: 'geography', name: { gu: 'ભૂગોળ (Geography)', en: 'Geography' }, standards: [11, 12], stream: 'arts', accentColor: '#0F766E', category: 'stream' },
  { id: 'polsci', name: { gu: 'રાજ્યશાસ્ત્ર (Political Sci.)', en: 'Political Science' }, standards: [11, 12], stream: 'arts', accentColor: '#1D4ED8', category: 'stream' },
  { id: 'sociology', name: { gu: 'સમાજશાસ્ત્ર (Sociology)', en: 'Sociology' }, standards: [11, 12], stream: 'arts', accentColor: '#7C3AED', category: 'stream' },
  { id: 'psychology', name: { gu: 'મનોવિજ્ઞાન (Psychology)', en: 'Psychology' }, standards: [11, 12], stream: 'arts', accentColor: '#DB2777', category: 'stream' },
  { id: 'philosophy', name: { gu: 'તત્વજ્ઞાન (Philosophy)', en: 'Philosophy' }, standards: [11, 12], stream: 'arts', accentColor: '#4F46E5', category: 'elective' },
  { id: 'arts_economics', name: { gu: 'અર્થશાસ્ત્ર (Economics)', en: 'Economics' }, standards: [11, 12], stream: 'arts', accentColor: '#D97706', category: 'elective' },
  { id: 'arts_gujarati', name: { gu: 'ગુજરાતી (ફરજિયાત)', en: 'Gujarati (Compulsory)' }, standards: [11, 12], stream: 'arts', accentColor: '#E11D48', category: 'language' },
  { id: 'arts_english', name: { gu: 'અંગ્રેજી (ફરજિયાત)', en: 'English (Compulsory)' }, standards: [11, 12], stream: 'arts', accentColor: '#059669', category: 'language' },
  { id: 'arts_sanskrit', name: { gu: 'સંસ્કૃત (વૈકલ્પિક)', en: 'Sanskrit (Elective)' }, standards: [11, 12], stream: 'arts', accentColor: '#9333EA', category: 'language' },
  { id: 'arts_hindi', name: { gu: 'હિન્દી (વૈકલ્પિક)', en: 'Hindi (Elective)' }, standards: [11, 12], stream: 'arts', accentColor: '#EA580C', category: 'language' },
];

export const STD_6_TO_10_CHAPTERS: BoardChapter[] = [
  // ===================== STD 6 =====================
  {
    id: 'std6-sci-1',
    slug: 'std6-science-components-of-food',
    standard: 6,
    stream: 'general',
    subjectId: 'science',
    chapterNo: 1,
    title: {
      gu: 'આહારના ઘટકો (Components of Food)',
      en: 'Components of Food',
    },
    quickBrief: {
      gu: 'આપણા આહારમાં મુખ્ય પોષક તત્વો કાર્બોદિત, પ્રોટીન, ચરબી, વિટામિન અને ખનિજ ક્ષાર છે. સંતુલિત આહાર તંદુરસ્ત શરીર માટે જરૂરી છે અને કોઈ એક પોષક તત્વની ઊણપથી ત્રુટિજન્ય રોગો થાય છે.',
      en: 'The major nutrients in our food are carbohydrates, proteins, fats, vitamins, and minerals. A balanced diet keeps the body healthy, while deficiency of nutrients causes deficiency diseases.',
    },
    keyConcepts: [
      { term: { gu: 'કાર્બોદિત અને ચરબી', en: 'Carbohydrates & Fats' }, detail: { gu: 'શરીરને ઊર્જા આપનારા ઘટકો (Energy-giving foods).', en: 'Energy-giving nutrients; fats give more energy than carbs.' } },
      { term: { gu: 'પ્રોટીન', en: 'Proteins' }, detail: { gu: 'શરીરની વૃદ્ધિ અને સમારકામ માટે (Body-building foods).', en: 'Body-building foods needed for growth and tissue repair.' } },
      { term: { gu: 'વિટામિન A ની ઊણપ', en: 'Vitamin A Deficiency' }, detail: { gu: 'રતાંધળાપણું (Night Blindness).', en: 'Loss of vision / poor night vision.' } },
      { term: { gu: 'આયોડિન અને આયર્ન', en: 'Iodine & Iron' }, detail: { gu: 'આયોડિનથી ગોઇટર; આયર્નથી એનીમિયા (પાંડુરોગ).', en: 'Iodine deficiency causes goitre; iron deficiency causes anaemia.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'પોષક તત્વોની કસોટી (Nutrient Tests)', en: 'Tests for Nutrients' },
        body: {
          gu: 'શાળાની પ્રયોગશાળામાં સરળ રાસાયણિક કસોટીઓથી આહારમાં રહેલા ઘટકો ઓળખી શકાય છે.',
          en: 'Simple laboratory tests identify nutrients present in raw or cooked food items.',
        },
        bullets: [
          { gu: 'સ્ટાર્ચ કસોટી: આયોડિનના દ્રાવણનાં 2–3 ટીપાં નાખતાં ભૂરો-કાળો રંગ આવે તો સ્ટાર્ચ હાજર છે.', en: 'Starch test: Blue-black color with dilute iodine solution indicates starch.' },
          { gu: 'પ્રોટીન કસોટી: કોપર સલ્ફેટ અને કોસ્ટિક સોડા ઉમેરતાં જાંબલી રંગ આવે છે.', en: 'Protein test: Copper sulphate + caustic soda produces a violet color.' },
          { gu: 'ચરબી કસોટી: કાગળ પર તેલનો ડાઘ પડવો એ ચરબીની હાજરી દર્શાવે છે.', en: 'Fat test: Translucent oily patch on paper confirms presence of fats.' },
        ],
      },
    ],
    impPoints: [
      { gu: 'વિટામિન C ની ઊણપથી સ્કર્વી (પેઢામાંથી લોહી નીકળવું) થાય છે.', en: 'Vitamin C deficiency causes scurvy (bleeding gums).' },
      { gu: 'વિટામિન D ની ઊણપથી સુકતાન (Rickets — હાડકાં નરમ પડવાં) થાય છે.', en: 'Vitamin D deficiency causes rickets (soft bent bones).' },
      { gu: 'પાણી અને પાચક રેસા (Roughage) પોષણ નથી આપતા, પણ પાચન માટે અત્યંત જરૂરી છે.', en: 'Roughage and water do not add nutrients but are essential for digestion.' },
    ],
    mcqs: [
      {
        id: 'std6-sci-1-q1',
        question: { gu: 'આયોડિનનું દ્રાવણ ઉમેરતાં ખોરાકનો રંગ ભૂરો-કાળો થાય તો તેમાં શું હાજર છે?', en: 'A blue-black color with iodine solution confirms the presence of which nutrient?' },
        options: [
          { gu: 'પ્રોટીન', en: 'Protein' },
          { gu: 'સ્ટાર્ચ (કાર્બોદિત)', en: 'Starch (Carbohydrate)' },
          { gu: 'ચરબી', en: 'Fat' },
          { gu: 'વિટામિન B1', en: 'Vitamin B1' },
        ],
        correctIndex: 1,
        explanation: { gu: 'સ્ટાર્ચ આયોડિન સાથે પ્રક્રિયા કરી ઘેરો ભૂરો-કાળો રંગ આપે છે.', en: 'Starch reacts with iodine to form a blue-black complex.' },
        pyqTag: 'GCERT Std 6 Model',
      },
      {
        id: 'std6-sci-1-q2',
        question: { gu: 'કયા વિટામિનની ઊણપથી બેરીબેરી રોગ થાય છે?', en: 'Deficiency of which vitamin causes Beriberi?' },
        options: [
          { gu: 'વિટામિન A', en: 'Vitamin A' },
          { gu: 'વિટામિન B1', en: 'Vitamin B1' },
          { gu: 'વિટામિન C', en: 'Vitamin C' },
          { gu: 'વિટામિન D', en: 'Vitamin D' },
        ],
        correctIndex: 1,
        explanation: { gu: 'વિટામિન B1 ની ઊણપથી બેરીબેરી (સ્નાયુઓ નબળા પડવા) થાય છે.', en: 'Vitamin B1 deficiency leads to Beriberi (weak muscles and low energy).' },
        pyqTag: 'IMP Board Base',
      },
    ],
    theoryQuestions: [
      {
        id: 'std6-sci-1-t1',
        marks: 2,
        question: { gu: 'સંતુલિત આહાર કોને કહેવાય?', en: 'What is a balanced diet?' },
        answer: { gu: 'જે આહારમાં શરીરની વૃદ્ધિ અને સારા સ્વાસ્થ્ય માટે જરૂરી બધા જ પોષક તત્વો (કાર્બોદિત, પ્રોટીન, ચરબી, વિટામિન, ખનિજ ક્ષાર), પાચક રેસા અને પાણી યોગ્ય પ્રમાણમાં હોય તેને સંતુલિત આહાર કહેવાય છે.', en: 'A diet containing all essential nutrients (carbohydrates, proteins, fats, vitamins, minerals), roughage, and water in the right proportions for good health and growth is called a balanced diet.' },
        pyqTag: 'Std 6 Annual Pattern',
      },
    ],
    themeNotes: [
      { id: 'std6-t1', theme: 'concept', title: { gu: 'વિટામિન → ત્રુટિજન્ય રોગ ચાર્ટ', en: 'Vitamin Deficiency Map' }, body: { gu: 'A → રતાંધળાપણું | B1 → બેરીબેરી | C → સ્કર્વી | D → સુકતાન (Rickets).', en: 'A → Night blindness | B1 → Beriberi | C → Scurvy | D → Rickets.' } },
      { id: 'std6-t2', theme: 'trap', title: { gu: 'પરીક્ષા ટ્રેપ', en: 'Exam Trap' }, body: { gu: 'વિટામિન C ગરમીથી સરળતાથી નષ્ટ થઈ જાય છે, તેથી લીંબુ/આમળા જેવા ખાટા ફળ કાચા ખાવા જોઈએ.', en: 'Vitamin C is easily destroyed by heat during cooking.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std6-ss-1',
    slug: 'std6-social-harappan-civilization',
    standard: 6,
    stream: 'general',
    subjectId: 'social',
    chapterNo: 3,
    title: {
      gu: 'પ્રાચીન નગરો અને ગ્રંથો — હડપ્પીય સભ્યતા',
      en: 'Ancient Towns — Harappan Civilization',
    },
    quickBrief: {
      gu: 'ઈ.સ. પૂર્વે 2500 આસપાસ સિંધુ નદીના કિનારે હડપ્પીય સભ્યતાનો વિકાસ થયો. ગુજરાતમાં લોથલ, ધોળાવીરા, રંગપુર અને સુરકોટડા તેના પ્રખ્યાત સ્થળો છે.',
      en: 'Around 2500 BCE, the Indus Valley (Harappan) Civilization flourished. Key Gujarat sites include Lothal, Dholavira, Rangpur, and Surkotada.',
    },
    keyConcepts: [
      { term: { gu: 'લોથલ (અમદાવાદ જિલ્લો)', en: 'Lothal (Ahmedabad)' }, detail: { gu: 'ભોગાવો નદી કિનારે પ્રાચીન ગોદીવાડો (Dockyard) અને વેપારી બંદર.', en: 'Ancient brick dockyard on the banks of Bhogavo river.' } },
      { term: { gu: 'ધોળાવીરા (કચ્છ)', en: 'Dholavira (Kutch)' }, detail: { gu: 'ત્રિ-સ્તરીય નગર રચના અને વરસાદી પાણી સંગ્રહ વ્યવસ્થા (UNESCO સાઇટ).', en: 'Three-part city layout and rainwater harvesting (UNESCO World Heritage).' } },
    ],
    theorySections: [
      {
        heading: { gu: 'નગર રચનાની વિશેષતાઓ', en: 'Town Planning Highlights' },
        body: { gu: 'હડપ્પીય નગરો આયોજનબદ્ધ કાટખૂણે મળતા રસ્તાઓ, પાકી ઈંટોના મકાનો અને ઢાંકેલી ગટર વ્યવસ્થા માટે વિશ્વભરમાં જાણીતા હતા.', en: 'Harappan cities featured grid-pattern streets, baked-brick houses, and covered underground drainage.' },
      },
    ],
    impPoints: [
      { gu: 'ધોળાવીરા ખદીરબેટ (ભચાઉ, કચ્છ) માં આવેલું છે અને UNESCO વર્લ્ડ હેરિટેજ સાઇટ છે.', en: 'Dholavira lies on Khadir Bet in Kutch and is a UNESCO site.' },
      { gu: 'ચાર વેદો: ઋગ્વેદ (સૌથી પ્રાચીન), યજુર્વેદ, સામવેદ અને અથર્વવેદ.', en: 'Four Vedas: Rigveda (oldest), Yajurveda, Samaveda, Atharvaveda.' },
    ],
    mcqs: [
      {
        id: 'std6-ss-1-q1',
        question: { gu: 'હડપ્પીય સભ્યતાનું પ્રાચીન બંદર (ગોદીવાડો) ગુજરાતમાં ક્યાંથી મળી આવ્યું છે?', en: 'Where in Gujarat was the ancient Harappan dockyard discovered?' },
        options: [
          { gu: 'રંગપુર', en: 'Rangpur' },
          { gu: 'લોથલ', en: 'Lothal' },
          { gu: 'રોજડી', en: 'Rojdi' },
          { gu: 'દેસલપર', en: 'Desalpar' },
        ],
        correctIndex: 1,
        explanation: { gu: 'અમદાવાદ જિલ્લાના ધોળકા તાલુકામાં ભોગાવો નદી કિનારે લોથલમાંથી ગોદીવાડો મળ્યો છે.', en: 'Lothal (Ahmedabad district) had the brick dockyard for maritime trade.' },
        pyqTag: 'GCERT & GPSC Base',
      },
    ],
    theoryQuestions: [
      {
        id: 'std6-ss-1-t1',
        marks: 3,
        question: { gu: 'ધોળાવીરાની નગર રચનાની મુખ્ય વિશેષતાઓ જણાવો.', en: 'Describe the main features of Dholavira town planning.' },
        answer: { gu: 'ધોળાવીરા અન્ય હડપ્પીય નગરો કરતાં અલગ ત્રિ-સ્તરીય (સીટાડેલ, ઉપલું નગર અને નીચલું નગર) રચના ધરાવે છે. અહીં વરસાદી પાણીના સંગ્રહ માટે અદ્યતન જળાશયો અને 10 અક્ષરોનું સાઇનબોર્ડ મળી આવ્યું છે.', en: 'Dholavira uniquely had a three-tier layout (Citadel, Middle Town, Lower Town), advanced rainwater reservoirs, and a 10-character signboard.' },
      },
    ],
    themeNotes: [
      { id: 'std6-ss-t1', theme: 'timeline', title: { gu: 'ગુજરાતના મુખ્ય હડપ્પીય સ્થળો', en: 'Gujarat Harappan Sites' }, body: { gu: 'લોથલ (ભોગાવો) · ધોળાવીરા (કચ્છ) · રંગપુર (સુરેન્દ્રનગર) · સુરકોટડા (ઘોડાના અવશેષ).', en: 'Lothal (Dockyard) · Dholavira (Kutch) · Rangpur · Surkotada (horse bones).' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 7 =====================
  {
    id: 'std7-maths-1',
    slug: 'std7-maths-integers-fractions',
    standard: 7,
    stream: 'general',
    subjectId: 'maths',
    chapterNo: 1,
    title: {
      gu: 'પૂર્ણાંક સંખ્યાઓ (Integers & Properties)',
      en: 'Integers and Operations',
    },
    quickBrief: {
      gu: 'ધન, ઋણ અને શૂન્ય મળીને પૂર્ણાંક સંખ્યાઓ બને છે. સરવાળા, બાદબાકી, ગુણાકાર અને ભાગાકારના ચિહ્ન નિયમો (Sign Rules) આગળના બધા ધોરણોનો પાયો છે.',
      en: 'Positive numbers, negative numbers, and zero form integers. Mastering sign rules for multiplication and division is essential for algebra in higher classes.',
    },
    keyConcepts: [
      { term: { gu: 'ગુણાકાર ચિહ્ન નિયમ', en: 'Multiplication Sign Rules' }, detail: { gu: '(+)×(+) = (+) · (-)×(-) = (+) · (+)×(-) = (-).', en: 'Same signs give positive; opposite signs give negative.' } },
      { term: { gu: 'વિભાજનનો ગુણધર્મ', en: 'Distributive Property' }, detail: { gu: 'a × (b + c) = (a × b) + (a × c).', en: 'a × (b + c) = a×b + a×c.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'સરવાળા માટે તટસ્થ ઘટક', en: 'Additive & Multiplicative Identity' },
        body: { gu: '0 એ સરવાળા માટે તટસ્થ ઘટક છે (a + 0 = a), જ્યારે 1 એ ગુણાકાર માટે તટસ્થ ઘટક છે (a × 1 = a).', en: '0 is the additive identity and 1 is the multiplicative identity for all integers.' },
      },
    ],
    impPoints: [
      { gu: 'કોઈપણ પૂર્ણાંકનો શૂન્ય વડે ભાગાકાર અવ્યાખ્યાયિત (Undefined) છે.', en: 'Division by zero is undefined.' },
      { gu: 'એકી સંખ્યામાં ઋણ પૂર્ણાંકોનો ગુણાકાર ઋણ અને બેકી સંખ્યામાં ધન આવે છે.', en: 'Product of odd number of negative integers is negative; even number is positive.' },
    ],
    mcqs: [
      {
        id: 'std7-m1-q1',
        question: { gu: '(-5) × (-4) × (-2) નું મૂલ્ય કેટલું થાય?', en: 'What is the value of (-5) × (-4) × (-2)?' },
        options: [
          { gu: '40', en: '40' },
          { gu: '-40', en: '-40' },
          { gu: '20', en: '20' },
          { gu: '-20', en: '-20' },
        ],
        correctIndex: 1,
        explanation: { gu: 'ત્રણ (એકી) ઋણ સંખ્યાઓનો ગુણાકાર ઋણ હોય: 20 × (-2) = -40.', en: 'Odd count (3) of negatives yields negative: (-5)(-4) = 20, then 20(-2) = -40.' },
        pyqTag: 'GCERT Std 7',
      },
    ],
    theoryQuestions: [
      {
        id: 'std7-m1-t1',
        marks: 2,
        question: { gu: 'વિભાજનના ગુણધર્મથી 18 × (-12) + 18 × (-8) ની ગણતરી કરો.', en: 'Evaluate 18 × (-12) + 18 × (-8) using the distributive property.' },
        answer: { gu: '= 18 × [(-12) + (-8)] = 18 × (-20) = -360.', en: '= 18 × [(-12) + (-8)] = 18 × (-20) = -360.' },
      },
    ],
    themeNotes: [
      { id: 'std7-m-t1', theme: 'formula', title: { gu: 'ઝડપી ચિહ્ન સૂત્ર', en: 'Quick Sign Formula' }, highlight: '(-) × (-) = (+)', body: { gu: 'સમાન ચિહ્ન → ધન (+) | વિરુદ્ધ ચિહ્ન → ઋણ (-).', en: 'Like signs → + | Unlike signs → −.' } },
    ],
    readMinutes: 3,
    isImp: false,
  },

  // ===================== STD 8 =====================
  {
    id: 'std8-sci-1',
    slug: 'std8-science-force-and-pressure',
    standard: 8,
    stream: 'general',
    subjectId: 'science',
    chapterNo: 8,
    title: {
      gu: 'બળ અને દબાણ (Force and Pressure)',
      en: 'Force and Pressure',
    },
    quickBrief: {
      gu: 'ધક્કો કે ખેંચાણને બળ કહેવાય છે. એકમ ક્ષેત્રફળ દીઠ લાગતા બળને દબાણ (P = F/A) કહે છે. તેનો SI એકમ પાસ્કલ (Pa = N/m²) છે.',
      en: 'A push or pull on an object is force. Force per unit area is pressure (P = F/A), measured in Pascal (N/m²).',
    },
    keyConcepts: [
      { term: { gu: 'દબાણનું સૂત્ર', en: 'Pressure Formula' }, detail: { gu: 'દબાણ (P) = બળ (F) / ક્ષેત્રફળ (A).', en: 'Pressure (P) = Force (F) / Area (A).' } },
      { term: { gu: 'SI એકમો', en: 'SI Units' }, detail: { gu: 'બળ: ન્યૂટન (N) | દબાણ: પાસ્કલ (Pa).', en: 'Force: Newton (N) | Pressure: Pascal (Pa).' } },
    ],
    theorySections: [
      {
        heading: { gu: 'સંપર્ક અને બિન-સંપર્ક બળો', en: 'Contact & Non-Contact Forces' },
        body: { gu: 'સ્નાયુબળ અને ઘર્ષણબળ સંપર્ક બળો છે, જ્યારે ગુરુત્વાકર્ષણ, સ્થિતવિદ્યુત અને ચુંબકીય બળ બિન-સંપર્ક બળો છે.', en: 'Muscular & friction are contact forces; gravitational, electrostatic & magnetic are non-contact forces.' },
      },
    ],
    impPoints: [
      { gu: 'ક્ષેત્રફળ ઘટે તેમ દબાણ વધે — તેથી જ ચપ્પુની ધાર તીક્ષ્ણ રાખવામાં આવે છે.', en: 'Smaller contact area produces greater pressure (sharp knife cuts easily).' },
      { gu: 'વાતાવરણીય દબાણ બેરોમીટરથી માપવામાં આવે છે.', en: 'Atmospheric pressure is measured by a barometer.' },
    ],
    mcqs: [
      {
        id: 'std8-sci-1-q1',
        question: { gu: 'દબાણનો SI એકમ કયો છે?', en: 'What is the SI unit of pressure?' },
        options: [
          { gu: 'ન્યૂટન', en: 'Newton' },
          { gu: 'પાસ્કલ', en: 'Pascal' },
          { gu: 'જૂલ', en: 'Joule' },
          { gu: 'વોટ', en: 'Watt' },
        ],
        correctIndex: 1,
        explanation: { gu: 'દબાણ = બળ/ક્ષેત્રફળ = N/m², જેને પાસ્કલ (Pa) કહેવાય છે.', en: '1 Pascal = 1 N/m².' },
        pyqTag: 'GCERT Std 8 & NMMS',
      },
    ],
    theoryQuestions: [
      {
        id: 'std8-sci-1-t1',
        marks: 2,
        question: { gu: 'કુલીઓ માથા પર ભારે બોજ ઉપાડતી વખતે કપડાનું ગોળ ટોપું (Indhoni) કેમ મૂકે છે?', en: 'Why do porters place a round piece of cloth on their heads when carrying heavy loads?' },
        answer: { gu: 'કપડાનું ગોળ ટોપું મૂકવાથી બોજનો સંપર્ક ક્ષેત્રફળ વધે છે. સૂત્ર P = F/A મુજબ ક્ષેત્રફળ વધતાં માથા પર લાગતું દબાણ ઘટે છે અને ભાર ઉપાડવો સરળ બને છે.', en: 'The cloth increases the contact area between the load and the head, reducing pressure (P = F/A) and making it easier to carry.' },
      },
    ],
    themeNotes: [
      { id: 'std8-s-t1', theme: 'formula', title: { gu: 'દબાણ સૂત્ર બેંક', en: 'Pressure Formula' }, highlight: 'P = F / A (Pa)', body: { gu: 'જો બળ 100 N અને ક્ષેત્રફળ 2 m² હોય તો P = 50 Pa.', en: 'If F = 100 N and A = 2 m², then P = 50 Pa.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 9 =====================
  {
    id: 'std9-ss-1',
    slug: 'std9-social-framing-of-constitution',
    standard: 9,
    stream: 'general',
    subjectId: 'social',
    chapterNo: 8,
    title: {
      gu: 'ભારતના રાજ્યબંધારણનું ઘડતર અને લક્ષણો',
      en: 'Framing of the Indian Constitution & Features',
    },
    quickBrief: {
      gu: 'ભારતનું બંધારણ 26 નવેમ્બર 1949ના રોજ પસાર થયું અને 26 જાન્યુઆરી 1950થી અમલમાં આવ્યું. બંધારણ સભાના અધ્યક્ષ ડૉ. રાજેન્દ્ર પ્રસાદ અને ખરડા સમિતિના અધ્યક્ષ ડૉ. બી. આર. આંબેડકર હતા.',
      en: 'Adopted on 26 November 1949 and enforced on 26 January 1950, the Constitution was drafted in 2 years, 11 months, and 18 days.',
    },
    keyConcepts: [
      { term: { gu: 'બંધારણ ઘડતરનો સમય', en: 'Time Taken' }, detail: { gu: '2 વર્ષ, 11 માસ અને 18 દિવસ (166 બેઠકો).', en: '2 years, 11 months, and 18 days (166 sessions).' } },
      { term: { gu: 'આમુખ (Preamble)', en: 'Preamble' }, detail: { gu: 'બંધારણનો આત્મા — 42મા સુધારા (1976) દ્વારા સમાજવાદી, બિનસાંપ્રદાયિક અને અખંડિતતા ઉમેરાયા.', en: '42nd Amendment (1976) added Socialist, Secular, and Integrity.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'મુખ્ય લક્ષણો', en: 'Salient Features' },
        body: { gu: 'ભારતનું બંધારણ વિશ્વનું સૌથી લાંબું લેખિત બંધારણ છે, જેમાં સંસદીય લોકશાહી, સંઘીય વ્યવસ્થા અને સ્વતંત્ર ન્યાયતંત્રની જોગવાઈ છે.', en: 'World’s longest written constitution with parliamentary democracy, secularism, federal structure, and independent judiciary.' },
      },
    ],
    impPoints: [
      { gu: '26 નવેમ્બરને સમગ્ર દેશમાં “બંધારણ દિવસ” તરીકે ઉજવવામાં આવે છે.', en: '26 November is celebrated as Constitution Day (Samvidhan Diwas).' },
      { gu: 'સંપૂર્ણ બંધારણ 26 જાન્યુઆરી 1950 થી અમલમાં આવ્યું (પ્રજાસત્તાક દિન).', en: 'Enforced on 26 January 1950 (Republic Day).' },
    ],
    mcqs: [
      {
        id: 'std9-ss-1-q1',
        question: { gu: 'બંધારણની ખરડા સમિતિ (Drafting Committee) ના અધ્યક્ષ કોણ હતા?', en: 'Who was the Chairman of the Drafting Committee of the Indian Constitution?' },
        options: [
          { gu: 'ડૉ. રાજેન્દ્ર પ્રસાદ', en: 'Dr. Rajendra Prasad' },
          { gu: 'ડૉ. બી. આર. આંબેડકર', en: 'Dr. B. R. Ambedkar' },
          { gu: 'જવાહરલાલ નેહરુ', en: 'Jawaharlal Nehru' },
          { gu: 'સરદાર પટેલ', en: 'Sardar Patel' },
        ],
        correctIndex: 1,
        explanation: { gu: 'ડૉ. બી. આર. આંબેડકર ખરડા સમિતિના અધ્યક્ષ હતા; ડૉ. રાજેન્દ્ર પ્રસાદ બંધારણ સભાના કાયમી અધ્યક્ષ હતા.', en: 'Dr. B. R. Ambedkar chaired the Drafting Committee; Dr. Rajendra Prasad was President of the Constituent Assembly.' },
        pyqTag: 'GSEB Std 9 & GPSC',
      },
    ],
    theoryQuestions: [
      {
        id: 'std9-ss-1-t1',
        marks: 3,
        question: { gu: '42મા બંધારણીય સુધારા (1976) થી આમુખમાં કયા ત્રણ શબ્દો ઉમેરાયા?', en: 'Which three words were added to the Preamble by the 42nd Amendment (1976)?' },
        answer: { gu: 'સમાજવાદી (Socialist), બિનસાંપ્રદાયિક (Secular) અને રાષ્ટ્રીય અખંડિતતા (Integrity).', en: 'Socialist, Secular, and Integrity.' },
      },
    ],
    themeNotes: [
      { id: 'std9-ss-t1', theme: 'timeline', title: { gu: 'બંધારણની 3 મહત્વની તારીખો', en: '3 Crucial Constitution Dates' }, body: { gu: '9 ડિસે. 1946: પ્રથમ બેઠક | 26 નવે. 1949: પસાર | 26 જાન્યુ. 1950: અમલ.', en: '9 Dec 1946: First sitting | 26 Nov 1949: Adopted | 26 Jan 1950: Enforced.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 10 (SSC BOARD) =====================
  {
    id: 'std10-sci-1',
    slug: 'std10-science-chemical-reactions-equations',
    standard: 10,
    stream: 'general',
    subjectId: 'science',
    chapterNo: 1,
    title: {
      gu: 'રાસાયણિક પ્રક્રિયાઓ અને સમીકરણો',
      en: 'Chemical Reactions and Equations',
    },
    quickBrief: {
      gu: 'GSEB ધો. 10 બોર્ડ માટે અતિ મહત્વનું પ્રકરણ: સંયોગીકરણ, વિઘટન, વિસ્થાપન, દ્વિ-વિસ્થાપન અને રેડોક્ષ પ્રક્રિયાઓ, સમીકરણ સંતુલન, ક્ષારણ અને ખોરાપણું.',
      en: 'High-weightage SSC Board chapter covering combination, decomposition, displacement, double displacement, redox reactions, balancing equations, corrosion & rancidity.',
    },
    keyConcepts: [
      { term: { gu: 'ઉષ્માક્ષેપક પ્રક્રિયા', en: 'Exothermic Reaction' }, detail: { gu: 'નીપજ સાથે ઉષ્મા મુક્ત થાય છે — દા.ત. શ્વસન, કળીચૂનામાં પાણી ઉમેરવું.', en: 'Releases heat along with products (e.g., respiration, slaking of lime).' } },
      { term: { gu: 'ઉષ્માશોષક પ્રક્રિયા', en: 'Endothermic Reaction' }, detail: { gu: 'પ્રક્રિયા માટે ઉષ્માનું શોષણ થાય છે — દા.ત. CaCO₃ નું વિઘટન.', en: 'Absorbs heat/energy (e.g., thermal decomposition of CaCO₃).' } },
      { term: { gu: 'ઓક્સિડેશન / રિડક્શન', en: 'Oxidation / Reduction' }, detail: { gu: 'O₂ ઉમેરાય કે H₂ દૂર થાય → ઓક્સિડેશન; ઊલટું → રિડક્શન.', en: 'Gain of O₂ / loss of H₂ = Oxidation; vice versa = Reduction.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'પ્રક્રિયાના 5 મુખ્ય પ્રકારો', en: '5 Core Types of Reactions' },
        body: { gu: 'બોર્ડ પરીક્ષામાં ઉદાહરણ સાથે પ્રકાર ઓળખવાના 2–3 માર્ક્સના પ્રશ્નો દર વર્ષે પૂછાય છે.', en: 'Identifying reaction types with balanced chemical equations carries 2–4 marks every year.' },
        bullets: [
          { gu: 'સંયોગીકરણ: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + ઉષ્મા', en: 'Combination: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat' },
          { gu: 'વિઘટન: 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃ (લીલાથી કથ્થાઈ રંગ)', en: 'Thermal Decomposition: 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃' },
          { gu: 'વિસ્થાપન: Fe + CuSO₄ → FeSO₄ + Cu (ખીલી કથ્થાઈ થાય)', en: 'Displacement: Fe + CuSO₄ → FeSO₄ + Cu' },
          { gu: 'દ્વિ-વિસ્થાપન: Na₂SO₄ + BaCl₂ → BaSO₄↓ (સફેદ અવક્ષેપ) + 2NaCl', en: 'Double Displacement: Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl' },
        ],
      },
    ],
    impPoints: [
      { gu: 'શ્વસન એ ઉષ્માક્ષેપક પ્રક્રિયા છે — GSEB બોર્ડમાં વારંવાર પૂછાતો MCQ!', en: 'Respiration is an exothermic process (repeated SSC Board MCQ).' },
      { gu: 'સિલ્વર ક્લોરાઇડ (AgCl) સૂર્યપ્રકાશમાં ભૂખરો (Grey) બને છે — બ્લેક-એન્ડ-વ્હાઇટ ફોટોગ્રાફીમાં ઉપયોગી.', en: 'AgCl turns grey in sunlight; used in black-and-white photography.' },
      { gu: 'ચિપ્સના પેકેટમાં ઓક્સિડેશન (ખોરાપણું) અટકાવવા નાઇટ્રોજન (N₂) ગેસ ભરાય છે.', en: 'Nitrogen gas is flushed in chips packets to prevent rancidity.' },
    ],
    mcqs: [
      {
        id: 'std10-sci-1-q1',
        question: { gu: 'ચીપ્સના પેકેટમાં ખોરાપણું અટકાવવા માટે કયો નિષ્ક્રિય વાયુ ભરવામાં આવે છે?', en: 'Which gas is flushed into bags of chips to prevent oxidation (rancidity)?' },
        options: [
          { gu: 'ઓક્સિજન (O₂)', en: 'Oxygen' },
          { gu: 'નાઇટ્રોજન (N₂)', en: 'Nitrogen' },
          { gu: 'હાઇડ્રોજન (H₂)', en: 'Hydrogen' },
          { gu: 'ક્લોરિન (Cl₂)', en: 'Chlorine' },
        ],
        correctIndex: 1,
        explanation: { gu: 'નાઇટ્રોજન ઓછો ક્રિયાશીલ વાયુ હોવાથી તેલ અને ચરબીનું ઓક્સિડેશન થતું અટકાવે છે.', en: 'Nitrogen prevents oxidation of fats and oils inside food packets.' },
        pyqTag: 'GSEB SSC 2023 Pattern',
      },
      {
        id: 'std10-sci-1-q2',
        question: { gu: 'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe એ કયા પ્રકારની પ્રક્રિયા છે?', en: 'The reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe is an example of:' },
        options: [
          { gu: 'સંયોગીકરણ', en: 'Combination' },
          { gu: 'દ્વિ-વિસ્થાપન', en: 'Double displacement' },
          { gu: 'વિઘટન', en: 'Decomposition' },
          { gu: 'વિસ્થાપન (Displacement)', en: 'Displacement' },
        ],
        correctIndex: 3,
        explanation: { gu: 'વધુ ક્રિયાશીલ એલ્યુમિનિયમ (Al) ઓછા ક્રિયાશીલ લોખંડ (Fe) ને વિસ્થાપિત કરે છે (થર્મિટ પ્રક્રિયા).', en: 'More reactive Al displaces Fe from Fe₂O₃ (Thermite reaction).' },
        pyqTag: 'GSEB SSC 2024 Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-sci-1-t1',
        marks: 2,
        question: { gu: 'શ્વસનને ઉષ્માક્ષેપક પ્રક્રિયા શા માટે ગણવામાં આવે છે? સમજાવો.', en: 'Why is respiration considered an exothermic reaction? Explain.' },
        answer: { gu: 'પાચન દરમિયાન ખોરાકમાંનો કાર્બોદિત ગ્લુકોઝમાં ફેરવાય છે. શ્વસન વખતે ગ્લુકોઝ શરીરના કોષોમાં ઓક્સિજન સાથે સંયોજાઈ CO₂, H₂O અને વિપુલ ઊર્જા (ઉષ્મા) મુક્ત કરે છે:\nC₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ઊર્જા.\nતેથી શ્વસન ઉષ્માક્ષેપક પ્રક્રિયા છે.', en: 'During respiration, glucose combines with oxygen in cells to produce CO₂, water, and energy (heat): C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy. Because energy is released, it is exothermic.' },
        pyqTag: 'GSEB SSC PYQ Pattern',
      },
    ],
    themeNotes: [
      { id: 'std10-s-t1', theme: 'formula', title: { gu: 'ચૂનાનું ત્રિ-સૂત્ર (બોર્ડ IMP)', en: 'Lime Trio Equations' }, highlight: 'CaO → Ca(OH)₂ → CaCO₃', body: { gu: 'કળીચૂનો (CaO) + પાણી → ફોડેલો ચૂનો Ca(OH)₂ + CO₂ → આરસપહાણ CaCO₃.', en: 'Quicklime (CaO) → Slaked lime Ca(OH)₂ → Limestone/Marble CaCO₃.' } },
      { id: 'std10-s-t2', theme: 'trap', title: { gu: 'રંગ પરિવર્તન ટ્રેપ', en: 'Color Change Alert' }, body: { gu: 'AgCl (સફેદ → ભૂખરો) | Cu (લાલ કથ્થાઈ → કાળો CuO) | FeSO₄ (લીલો → કથ્થાઈ Fe₂O₃).', en: 'AgCl (white→grey) | Cu (brown→black CuO) | FeSO₄ (green→red-brown).' } },
    ],
    readMinutes: 5,
    isImp: true,
  },
  {
    id: 'std10-maths-1',
    slug: 'std10-maths-quadratic-equations',
    standard: 10,
    stream: 'general',
    subjectId: 'maths',
    chapterNo: 4,
    title: {
      gu: 'દ્વિઘાત સમીકરણ (Quadratic Equations)',
      en: 'Quadratic Equations',
    },
    quickBrief: {
      gu: 'ax² + bx + c = 0 (a ≠ 0) એ દ્વિઘાત સમીકરણનું પ્રમાણિત સ્વરૂપ છે. વિવેચક D = b² − 4ac પરથી બીજનું સ્વરૂપ તરત નક્કી કરી શકાય છે.',
      en: 'Standard form: ax² + bx + c = 0 (a ≠ 0). Discriminant D = b² − 4ac determines the nature of roots immediately.',
    },
    keyConcepts: [
      { term: { gu: 'દ્વિઘાત સૂત્ર', en: 'Quadratic Formula' }, detail: { gu: 'x = (−b ± √(b² − 4ac)) / 2a', en: 'x = (−b ± √D) / 2a' } },
      { term: { gu: 'D > 0', en: 'D > 0' }, detail: { gu: 'બે ભિન્ન વાસ્તવિક બીજ મળે.', en: 'Two distinct real roots.' } },
      { term: { gu: 'D = 0', en: 'D = 0' }, detail: { gu: 'બે સમાન વાસ્તવિક બીજ (x = −b/2a).', en: 'Two equal real roots (x = −b/2a).' } },
      { term: { gu: 'D < 0', en: 'D < 0' }, detail: { gu: 'વાસ્તવિક બીજ ન મળે.', en: 'No real roots.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'બોર્ડ ઉકેલવાની રીતો', en: 'Board Solution Methods' },
        body: { gu: 'SSC બોર્ડ પરીક્ષામાં અવયવીકરણ અને દ્વિઘાત સૂત્ર બંને રીતથી 2 થી 4 માર્ક્સના દાખલા પૂછાય છે.', en: 'Both factorisation and the quadratic formula appear regularly for 2–4 marks.' },
      },
    ],
    impPoints: [
      { gu: 'જો D = 0 હોય તો k નું મૂલ્ય શોધવાના દાખલા (બોર્ડ પેપરમાં 100% ફેવરિટ) ખૂબ પ્રેક્ટિસ કરો.', en: 'Practice finding k when roots are equal (D = 0) — SSC Board favourite.' },
    ],
    mcqs: [
      {
        id: 'std10-m1-q1',
        question: { gu: 'સમીકરણ 2x² − 4x + 3 = 0 નો વિવેચક (D) કેટલો થાય?', en: 'Find the discriminant (D) of 2x² − 4x + 3 = 0.' },
        options: [
          { gu: '-8', en: '-8' },
          { gu: '8', en: '8' },
          { gu: '40', en: '40' },
          { gu: '0', en: '0' },
        ],
        correctIndex: 0,
        explanation: { gu: 'D = b² − 4ac = (−4)² − 4(2)(3) = 16 − 24 = −8 (< 0, તેથી વાસ્તવિક બીજ ન મળે).', en: 'D = (−4)² − 4(2)(3) = 16 − 24 = −8.' },
        pyqTag: 'GSEB SSC 2024 Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-m1-t1',
        marks: 3,
        question: { gu: 'દ્વિઘાત સમીકરણ 2x² + kx + 3 = 0 ના બંને બીજ સમાન હોય તો k નું મૂલ્ય શોધો.', en: 'Find k so that 2x² + kx + 3 = 0 has two equal real roots.' },
        answer: { gu: 'સમાન બીજ માટે D = b² − 4ac = 0.\na = 2, b = k, c = 3 મૂકતાં:\nk² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.', en: 'For equal roots, D = 0.\nk² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.' },
        pyqTag: 'GSEB SSC IMP',
      },
    ],
    themeNotes: [
      { id: 'std10-m-t1', theme: 'formula', title: { gu: 'દ્વિઘાત માસ્ટર કાર્ડ', en: 'Quadratic Formula Card' }, highlight: 'D = b² − 4ac', body: { gu: 'D > 0 (2 ભિન્ન બીજ) · D = 0 (2 સમાન બીજ) · D < 0 (બીજ નથી).', en: 'D > 0 (distinct) · D = 0 (equal) · D < 0 (no real roots).' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std10-ss-1',
    slug: 'std10-social-cultural-heritage-gujarat',
    standard: 10,
    stream: 'general',
    subjectId: 'social',
    chapterNo: 1,
    title: {
      gu: 'ભારતનો વારસો અને ગુજરાતની સાંસ્કૃતિક વિરાસત',
      en: 'Heritage of India & Cultural Legacy of Gujarat',
    },
    quickBrief: {
      gu: 'ભારતનો વારસો બે પ્રકારનો છે: પ્રાકૃતિક વારસો અને સાંસ્કૃતિક વારસો. ગુજરાતમાં મોઢેરાનું સૂર્યમંદિર, રાણકી વાવ, ચાંપાનેર અને ધોળાવીરા વિશ્વ પ્રસિદ્ધ છે.',
      en: 'India’s heritage is divided into Natural and Cultural heritage. Gujarat treasures include Rani ki Vav, Modhera Sun Temple, Champaner, and Dholavira.',
    },
    keyConcepts: [
      { term: { gu: 'રાણકી વાવ (પાટણ)', en: 'Rani ki Vav (Patan)' }, detail: { gu: 'રાણી ઉદયમતી દ્વારા બંધાવેલી 7 માળની વાવ (₹100 ની નોટ પર).', en: '7-storey stepwell by Queen Udayamati; UNESCO site on ₹100 note.' } },
      { term: { gu: 'મોઢેરા સૂર્યમંદિર (મહેસાણા)', en: 'Modhera Sun Temple' }, detail: { gu: 'સોલંકી રાજા ભીમદેવ પ્રથમ દ્વારા 1026માં નિર્મિત.', en: 'Built by Solanki King Bhimdev I in 1026 CE.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'ગુજરાતના મુખ્ય મેળાઓ', en: 'Famous Fairs of Gujarat' },
        body: { gu: 'જોડકાં જોડો (Match the following) માં મેળાઓ અને જિલ્લાઓ દર વર્ષે બોર્ડમાં પૂછાય છે.', en: 'Matching fairs with districts appears frequently in SSC board papers.' },
        bullets: [
          { gu: 'તરણેતરનો મેળો — સુરેન્દ્રનગર (ભાદરવા સુદ 4–6)', en: 'Tarnetar Fair — Surendranagar' },
          { gu: 'ભવનાથનો મેળો — ગિરનાર, જૂનાગઢ (મહા વદ 9–12)', en: 'Bhavnath Fair — Junagadh' },
          { gu: 'વૌઠાનો મેળો — ધોળકા, અમદાવાદ (કારતક સુદ પૂનમ)', en: 'Vautha Fair — Ahmedabad (seven rivers confluence)' },
        ],
      },
    ],
    impPoints: [
      { gu: 'ચાંપાનેર-પાવાગઢ, રાણકી વાવ, અમદાવાદ ઐતિહાસિક શહેર અને ધોળાવીરા — ગુજરાતની 4 UNESCO વર્લ્ડ હેરિટેજ સાઇટ્સ!', en: 'Gujarat’s 4 UNESCO sites: Champaner-Pavagadh, Rani ki Vav, Historic City of Ahmedabad, Dholavira.' },
    ],
    mcqs: [
      {
        id: 'std10-ss-1-q1',
        question: { gu: 'ગુજરાતમાં વૌઠાનો મેળો કયા જિલ્લામાં ભરાય છે?', en: 'In which district of Gujarat is the Vautha Fair held?' },
        options: [
          { gu: 'સુરેન્દ્રનગર', en: 'Surendranagar' },
          { gu: 'અમદાવાદ', en: 'Ahmedabad' },
          { gu: 'જૂનાગઢ', en: 'Junagadh' },
          { gu: 'બનાસકાંઠા', en: 'Banaskantha' },
        ],
        correctIndex: 1,
        explanation: { gu: 'અમદાવાદ જિલ્લાના ધોળકા તાલુકામાં સાત નદીઓના સંગમ સ્થળે વૌઠાનો મેળો ભરાય છે.', en: 'Vautha Fair is held at the confluence of 7 rivers in Dholka, Ahmedabad.' },
        pyqTag: 'GSEB SSC PYQ Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-ss-1-t1',
        marks: 3,
        question: { gu: 'પ્રાકૃતિક વારસો અને સાંસ્કૃતિક વારસા વચ્ચેનો તફાવત સમજાવો.', en: 'Distinguish between Natural Heritage and Cultural Heritage.' },
        answer: { gu: 'પ્રાકૃતિક વારસો એટલે પ્રકૃતિ, પર્યાવરણ અને માનવજીવનની આંતરક્રિયાનું પરિણામ (પર્વતો, નદીઓ, વનસ્પતિ, વન્યજીવો). સાંસ્કૃતિક વારસો એટલે માનવસર્જિત સર્જનો (મંદિરો, વાવ, કિલ્લા, શિલાલેખો, કલા અને સાહિત્ય).', en: 'Natural heritage is gifted by nature (mountains, rivers, flora, fauna). Cultural heritage is man-made (temples, stepwells, forts, art, literature, traditions).' },
      },
    ],
    themeNotes: [
      { id: 'std10-ss-t1', theme: 'oneliner', title: { gu: 'ગુજરાત 4 UNESCO સાઇટ્સ', en: '4 Gujarat UNESCO Sites' }, body: { gu: '2004: ચાંપાનેર | 2014: રાણકી વાવ | 2017: અમદાવાદ | 2021: ધોળાવીરા.', en: '2004: Champaner | 2014: Rani ki Vav | 2017: Ahmedabad | 2021: Dholavira.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
];
