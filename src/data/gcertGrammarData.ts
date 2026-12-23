import { GrammarTopicLesson } from '../types/gcertLang';

export const GUJARATI_GRAMMAR_LESSONS: GrammarTopicLesson[] = [
  {
    id: 'gu-g-1',
    subject: 'gujarati',
    orderNo: 1,
    title: { gu: 'વર્ણવિચાર અને ધ્વનિશ્રેણી (સ્વર-વ્યંજન)', en: 'Phonology & Varnas' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'ભાષાનો નાનામાં નાનો એકમ ધ્વનિ/વર્ણ છે. સ્વતંત્ર રીતે ઉચ્ચારાય તે સ્વર (અ, આ, ઇ, ઈ...) અને સ્વરની મદદથી ઉચ્ચારાય તે વ્યંજન (ક, ખ, ગ...).',
      en: 'Vowels (Swar) are pronounced independently; consonants (Vyanjan) need a vowel to form a syllable.',
    },
    explanation: {
      gu: 'ધ્વનિશ્રેણી છૂટી પાડતી વખતે જોડાક્ષરોને સ્વર-વ્યંજનમાં અલગ લખાય છે. જેમ કે ‘પ્ર’ = પ્ + ર્ + અ, ‘ક્ષ’ = ક્ + ષ્ + અ, ‘જ્ઞ’ = જ્ + ઞ્ + અ, ‘ત્ર’ = ત્ + ર્ + અ.',
      en: 'For Dhvani-Shreni, split conjuncts like ક્ષ (k+ṣ+a), જ્ઞ (j+ñ+a), ત્ર (t+r+a), પ્ર (p+r+a).',
    },
    examples: [
      { example: 'કમળ = ક્ + અ + મ્ + અ + ળ્ + અ', meaning: 'મૂળભૂત ધ્વનિશ્રેણી' },
      { example: 'જ્ઞાન = જ્ + ઞ્ + આ + ન્ + અ', meaning: 'જોડાક્ષર ‘જ્ઞ’ નું વિભાજન' },
      { example: 'ક્ષમા = ક્ + ષ્ + અ + મ્ + આ', meaning: 'જોડાક્ષર ‘ક્ષ’ નું વિભાજન' },
    ],
    table: {
      headers: ['પ્રકાર', 'મુખ્ય વર્ણો / ઉદાહરણ', 'ઓળખ'],
      rows: [
        ['હ્રસ્વ સ્વર', 'અ, ઇ, ઉ, ઋ', 'ઓછા સમયમાં ઉચ્ચારાય'],
        ['દીર્ઘ સ્વર', 'આ, ઈ, ઊ, એ, ઐ, ઓ, ઔ', 'લાંબા સમયમાં ઉચ્ચારાય'],
        ['અનુનાસિક વ્યંજન', 'ઙ, ఞ, ણ, ન, મ', 'નાકમાંથી ઉચ્ચાર'],
      ],
    },
    memoryTrick: {
      gu: 'ટ્રિક: “ક્ષ = ક+ષ”, “ત્ર = ત+ર”, “જ્ઞ = જ+ઞ”, “શ્ર = શ+ર” — બોર્ડમાં અડધો માર્ક પણ નહીં જાય!',
      en: 'Memorize the 4 key conjuncts: kṣ, tr, jñ, śr.',
    },
    commonMistake: {
      gu: '‘કમળ’ ના અંતે ‘અ’ મૂકવો ભૂલી જવો નહીં, સિવાય કે શબ્દ હલંત હોય.',
      en: 'Always mark virama (્) under every consonant in phonetic breakdown.',
    },
    practice: [
      {
        question: '‘જ્ઞ’ જોડાક્ષરની સાચી ધ્વનિશ્રેણી કઈ છે?',
        options: ['ગ્ + ન્ + અ', 'જ્ + ઞ્ + અ', 'જ્ + ન્ + અ', 'ઞ્ + જ્ + અ'],
        correctIndex: 1,
        explanation: '‘જ્ઞ’ એ જ્ અને ઞ્ ના જોડાણથી બને છે.',
      },
      {
        question: 'નીચેનામાંથી કયો હ્રસ્વ સ્વર છે?',
        options: ['ઈ', 'આ', 'ઉ', 'ઓ'],
        correctIndex: 2,
        explanation: 'અ, ઇ, ઉ, ઋ હ્રસ્વ સ્વરો છે.',
      },
    ],
  },
  {
    id: 'gu-g-2',
    subject: 'gujarati',
    orderNo: 2,
    title: { gu: 'શબ્દવિચાર (તત્સમ, તદ્ભવ, દેશ્ય, વિદેશી)', en: 'Word Origin & Formation' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'ઉત્પત્તિની દૃષ્ટિએ ગુજરાતી શબ્દો ચાર પ્રકારના છે: તત્સમ (સંસ્કૃત જેવા જ), તદ્ભવ (ફેરફાર થઈને આવેલા), દેશ્ય (લોકબોલીના) અને વિદેશી (અરબી/ફારસી/અંગ્રેજી).',
      en: 'Gujarati words originate as Tatsama, Tadbhava, Deshya, and Videshi.',
    },
    explanation: {
      gu: 'પરીક્ષામાં સીધા શબ્દનું વર્ગીકરણ પૂછાય છે. સંસ્કૃત ‘અગ્નિ’ → તત્સમ, તેનું ગુજરાતી રૂપ ‘આગ’ → તદ્ભવ, ‘લોટો/ખાટલો’ → દેશ્ય, ‘ટેબલ/અદાલત’ → વિદેશી.',
      en: 'Distinguish original Sanskrit forms from evolved Prakrit/Gujarati equivalents.',
    },
    examples: [
      { example: 'તત્સમ: અગ્નિ, સૂર્ય, માતા, દુગ્ધ', meaning: 'મૂળ સંસ્કૃત સ્વરૂપ' },
      { example: 'તદ્ભવ: આગ, સૂરજ, મા, દૂધ', meaning: 'સંસ્કૃતમાંથી બદલાયેલા' },
      { example: 'દેશ્ય: ખાટલો, ઢોલીયો, ડુંગર', meaning: 'મૂળ પ્રાદેશિક બોલીના' },
    ],
    memoryTrick: {
      gu: 'તત્ + સમ = તેના જેવું (સંસ્કૃત જેવું જ)! તદ્ + ભવ = તેમાંથી ઉત્પન્ન થયેલું!',
      en: 'Tat-sama = same as Sanskrit; Tad-bhava = born from Sanskrit.',
    },
    commonMistake: {
      gu: '‘દૂધ’ ને તત્સમ માનવાની ભૂલ થાય છે; ‘દુગ્ધ’ તત્સમ છે અને ‘દૂધ’ તદ્ભવ.',
      en: 'Don’t confuse common household Tadbhava words with Sanskrit Tatsama.',
    },
    practice: [
      {
        question: '‘સૂર્ય’ શબ્દ ઉત્પત્તિની દૃષ્ટિએ કયો છે?',
        options: ['તદ્ભવ', 'દેશ્ય', 'તત્સમ', 'વિદેશી'],
        correctIndex: 2,
        explanation: '‘સૂર્ય’ સંસ્કૃતમાંથી સીધો આવેલો તત્સમ શબ્દ છે.',
      },
    ],
  },
  {
    id: 'gu-g-3',
    subject: 'gujarati',
    orderNo: 3,
    title: { gu: 'સંજ્ઞા અને તેના પ્રકારો (5 મુખ્ય પ્રકાર)', en: 'Nouns & Types in Gujarati' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'કોઈ વ્યક્તિ, વસ્તુ, સ્થળ, ગુણ કે ભાવને ઓળખાવતા નામને સંજ્ઞા કહેવાય છે.',
      en: 'Nouns name persons, places, things, qualities, groups, or materials.',
    },
    explanation: {
      gu: 'ગુજરાતીમાં 5 મુખ્ય સંજ્ઞાઓ છે: (1) જાતિવાચક (ગાય, શહેર), (2) વ્યક્તિવાચક (અમદાવાદ, ગાંધીજી), (3) સમૂહવાચક (સૈન્ય, ટોળું), (4) દ્રવ્યવાચક (પાણી, સોનું), (5) ભાવવાચક (પ્રેમ, દયા, ગરીબી).',
      en: 'Five main types: Common, Proper, Collective, Material, and Abstract.',
    },
    examples: [
      { example: 'ગંગા પવિત્ર નદી છે.', meaning: 'ગંગા = વ્યક્તિવાચક, નદી = જાતિવાચક' },
      { example: 'સૈન્યએ બહાદુરી બતાવી.', meaning: 'સૈન્ય = સમૂહવાચક, બહાદુરી = ભાવવાચક' },
    ],
    memoryTrick: {
      gu: 'ટ્રિક: ‘વ્ય-જા-સ-દ્ર-ભા’ (વ્યક્તિ, જાતિ, સમૂહ, દ્રવ્ય, ભાવ).',
      en: 'Remember with the 5-letter Gujarati key: વ્ય-જા-સ-દ્ર-ભા.',
    },
    commonMistake: {
      gu: '‘ફૂલ’ જાતિવાચક છે, પરંતુ ‘ગુલાબ’ ચોક્કસ નામ હોવાથી વ્યક્તિવાચક બની શકે.',
      en: 'Check context before tagging proper vs common nouns.',
    },
    practice: [
      {
        question: '‘ઈમાનદારી’ કયા પ્રકારની સંજ્ઞા છે?',
        options: ['દ્રવ્યવાચક', 'જાતિવાચક', 'ભાવવાચક', 'સમૂહવાચક'],
        correctIndex: 2,
        explanation: 'જેને જોઈ કે સ્પર્શી ન શકાય પરંતુ અનુભવાય તે ભાવવાચક સંજ્ઞા.',
      },
    ],
  },
  {
    id: 'gu-g-4',
    subject: 'gujarati',
    orderNo: 4,
    title: { gu: 'સર્વનામ અને વિશેષણ', en: 'Pronouns & Adjectives' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'નામના બદલે વપરાતો શબ્દ = સર્વનામ (હું, તમે, તે, આપણે). નામના અર્થમાં વધારો કરે તે = વિશેષણ (સુંદર, મોટો, પાંચ).',
      en: 'Pronouns replace nouns; Adjectives modify/describe nouns.',
    },
    explanation: {
      gu: 'સર્વનામના પ્રકાર: પુરુષવાચક (હું, તું, તે), દર્શક (આ, પેલું), સાપેક્ષ (જે-તે), પ્રશ્નવાચક (કોણ, શું), અનિશ્ચિત (કોઈક). વિશેષણના પ્રકાર: ગુણવાચક, સંખ્યાવાચક, પરિમાણવાચક, દર્શક, પ્રશ્નવાચક.',
      en: 'Master personal, demonstrative, relative, interrogative pronouns and adjective subtypes.',
    },
    examples: [
      { example: 'તે હોશિયાર વિદ્યાર્થી છે.', meaning: 'તે = સર્વનામ, હોશિયાર = ગુણવાચક વિશેષણ' },
      { example: 'થોડું દૂધ આપો.', meaning: 'થોડું = પરિમાણવાચક વિશેષણ' },
    ],
    memoryTrick: {
      gu: 'સંખ્યા = ગણી શકાય (પાંચ પેન); પરિમાણ = માપી શકાય (થોડું પાણી)!',
      en: 'Countable = Sankhyavachak; Measurable quantity = Parimanvachak.',
    },
    commonMistake: {
      gu: '‘પેલું’ જો નામની પહેલાં આવે તો દર્શક વિશેષણ, એકલું વપરાય તો દર્શક સર્વનામ.',
      en: 'Word function depends on whether a noun immediately follows it.',
    },
    practice: [
      {
        question: '‘મને થોડું પાણી આપો’ — રેખાંકિત ‘થોડું’ કયું વિશેષણ છે?',
        options: ['સંખ્યાવાચક', 'પરિમાણવાચક', 'ગુણવાચક', 'દર્શક'],
        correctIndex: 1,
        explanation: 'પાણી ગણી ન શકાય, માપી શકાય — તેથી પરિમાણવાચક વિશેષણ.',
      },
    ],
  },
  {
    id: 'gu-g-5',
    subject: 'gujarati',
    orderNo: 5,
    title: { gu: 'ક્રિયાપદ, કાળ, લિંગ અને વચન', en: 'Verbs, Tenses, Gender & Number' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'ક્રિયા દર્શાવે તે ક્રિયાપદ; સમય દર્શાવે તે કાળ (વર્તમાન, ભૂત, ભવિષ્ય); જાતિ (પુલ્લિંગ, સ્ત્રીલિંગ, નપુંસકલિંગ); સંખ્યા (એકવચન, બહુવચન).',
      en: 'Core grammatical markers for verb tense, three genders, and singular/plural.',
    },
    explanation: {
      gu: 'ગુજરાતીમાં લિંગ ઓળખવાની સરળ રીત: ‘કેવો’ = પુલ્લિંગ (છોકરો), ‘કેવી’ = સ્ત્રીલિંગ (છોકરી), ‘કેવું’ = નપુંસકલિંગ (પુસ્તક).',
      en: 'Use Kevo/Kevi/Kevu to identify gender accurately in Gujarati.',
    },
    examples: [
      { example: 'કેવો? → પવન, સૂર્ય, ઘોડો', meaning: 'પુલ્લિંગ શબ્દો' },
      { example: 'કેવી? → નદી, રાત, માતા', meaning: 'સ્ત્રીલિંગ શબ્દો' },
      { example: 'કેવું? → પુસ્તક, પાણી, ફૂલ', meaning: 'નપુંસકલિંગ શબ્દો' },
    ],
    memoryTrick: {
      gu: '‘કેવો-કેવી-કેવું’ પૂછો અને તરત સાચું લિંગ પકડો!',
      en: 'Ask Kevo / Kevi / Kevu to eliminate gender guesswork.',
    },
    commonMistake: {
      gu: '‘દહીં’ કેવું? → નપુંસકલિંગ (ઘણા ‘દહીં’ ને પુલ્લિંગ માની લે છે).',
      en: 'Common exam trap: દહીં, પાણી, ઘી are neuter (નપુંસકલિંગ).',
    },
    practice: [
      {
        question: '‘પુસ્તક’ શબ્દનું લિંગ ઓળખાવો.',
        options: ['પુલ્લિંગ', 'સ્ત્રીલિંગ', 'નપુંસકલિંગ', 'ઉભયલિંગ'],
        correctIndex: 2,
        explanation: '‘પુસ્તક કેવું?’ — તેથી નપુંસકલિંગ.',
      },
    ],
  },
  {
    id: 'gu-g-6',
    subject: 'gujarati',
    orderNo: 6,
    title: { gu: 'વિભક્તિ (8 વિભક્તિઓ & પ્રત્યયો)', en: 'Cases (Vibhakti) & Markers' },
    standards: [7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'નામ અને ક્રિયાપદ વચ્ચેનો સંબંધ દર્શાવતા પ્રત્યયોને વિભક્તિ કહે છે. ગુજરાતીમાં કુલ 8 વિભક્તિઓ છે.',
      en: 'Eight Vibhaktis show syntactic relationship between nouns and verbs.',
    },
    explanation: {
      gu: 'પ્રત્યયો યાદ રાખી લેવાથી દરેક પરીક્ષામાં 100% ચોક્કસ જવાબ મળે.',
      en: 'Table below lists all 8 Vibhaktis and exact Gujarati postpositions.',
    },
    examples: [
      { example: 'રામે રાવણને બાણથી માર્યો.', meaning: 'રામે (કર્તા), રાવણને (કર્મ), બાણથી (કરણ)' },
    ],
    table: {
      headers: ['વિભક્તિ', 'નામ', 'પ્રત્યય'],
      rows: [
        ['પ્રથમા (1)', 'કર્તા', '— , એ'],
        ['દ્વિતીયા (2)', 'કર્મ', 'ને'],
        ['તૃતીયા (3)', 'કરણ', 'થી, વડે, દ્વારા'],
        ['ચતુર્થી (4)', 'સંપ્રદાન', 'ને, માટે, કાજે'],
        ['પંચમી (5)', 'અપાદાન (છૂટું પડવું)', 'થી, માંથી, પરથી'],
        ['ષષ્ઠી (6)', 'સંબંધ', 'નો, ની, નું, ના'],
        ['સપ્તમી (7)', 'અધિકરણ', 'માં, પર, ઉપર'],
        ['અષ્ટમી (8)', 'સંબોધન', 'હે, ઓ, અરે'],
      ],
    },
    memoryTrick: {
      gu: 'સાધન હોય તો ‘કરણ’ (તૃતીયા); છૂટું પડે તો ‘અપાદાન’ (પંચમી)! જેમ કે: ઝાડ પરથી પાંદડું પડ્યું = અપાદાન.',
      en: 'Instrument = Karan; Separation from source = Apadan.',
    },
    commonMistake: {
      gu: '‘થી’ પ્રત્યય તૃતીયા અને પંચમી બંનેમાં આવે — અર્થ (સાધન vs છૂટું પડવું) જોઈને પસંદ કરો.',
      en: 'Check meaning for થી: means/tool vs separation.',
    },
    practice: [
      {
        question: '‘ઝાડ પરથી ફળ પડ્યું’ — કઈ વિભક્તિ છે?',
        options: ['તૃતીયા (કરણ)', 'પંચમી (અપાદાન)', 'સપ્તમી (અધિકરણ)', 'ષષ્ઠી (સંબંધ)'],
        correctIndex: 1,
        explanation: 'ફળ ઝાડથી છૂટું પડે છે — તેથી પંચમી (અપાદાન) વિભક્તિ.',
      },
    ],
  },
  {
    id: 'gu-g-7',
    subject: 'gujarati',
    orderNo: 7,
    title: { gu: 'સંધિ (સ્વર, વ્યંજન અને વિસર્ગ સંધિ)', en: 'Sandhi Rules (Joining Words)' },
    standards: [7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'બે વર્ણોના જોડાણથી થતા ધ્વનિપરિવર્તનને સંધિ કહેવાય છે: સ્વર સંધિ, વ્યંજન સંધિ અને વિસર્ગ સંધિ.',
      en: 'Phonetic fusion of adjacent sounds in word combinations.',
    },
    explanation: {
      gu: 'સૌથી વધુ પૂછાતા નિયમો: અ/આ + અ/આ = આ (વિદ્યા + આલય = વિદ્યાલય), અ + ઇ = એ (સૂર્ય + ઉદય = સૂર્યોદય, મહા + ઇન્દ્ર = મહેન્દ્ર), ઇ + અ = ય (અતિ + અંત = અત્યંત).',
      en: 'Focus on Gun, Vriddhi, Yan, and Visarga Sandhi patterns.',
    },
    examples: [
      { example: 'વિદ્યા + આલય = વિદ્યાલય', meaning: 'દીર્ઘ સ્વર સંધિ' },
      { example: 'સૂર્ય + ઉદય = સૂર્યોદય', meaning: 'ગુણ સંધિ (અ + ઉ = ઓ)' },
      { example: 'નિઃ + ફળ = નિષ્ફળ', meaning: 'વિસર્ગ સંધિ' },
      { example: 'સત્ + જન = સજ્જન', meaning: 'વ્યંજન સંધિ' },
    ],
    memoryTrick: {
      gu: 'એક માત્રા (એ, ઓ) = ગુણ સંધિ; બે માત્રા (ઐ, ઔ) = વૃદ્ધિ સંધિ; અડધો અક્ષર + ય/વ = યણ સંધિ!',
      en: '1 matra = Gun; 2 matras = Vriddhi; half letter + y/v = Yan.',
    },
    commonMistake: {
      gu: '‘અતિ + અંત’ = ‘અત્યંત’ લખતી વખતે ‘અતિયંત’ ન લખવું.',
      en: 'Double-check spelling after Sandhi splitting.',
    },
    practice: [
      {
        question: '‘મહેશ’ ની સાચી સંધિ છોડો:',
        options: ['મહ + ઈશ', 'મહા + ઈશ', 'મહા + ઇશ', 'મહે + શ'],
        correctIndex: 1,
        explanation: 'મહા + ઈશ = મહેશ (આ + ઈ = એ).',
      },
    ],
  },
  {
    id: 'gu-g-8',
    subject: 'gujarati',
    orderNo: 8,
    title: { gu: 'સમાસ (8 પ્રકાર & વિગ્રહ)', en: 'Samas (Compound Words)' },
    standards: [8, 9, 10, 11, 12],
    level: 'advanced',
    ruleSummary: {
      gu: 'બે કે તેથી વધુ પદો જોડાઈને એક નવો અર્થપૂર્ણ શબ્દ બનાવે તેને સમાસ કહે છે.',
      en: 'Compounding two or more words into a single concise lexical unit.',
    },
    explanation: {
      gu: 'મુખ્ય પ્રકારો: દ્વંદ્વ (અને/અથવા), તત્પુરુષ (વિભક્તિ પ્રત્યય), કર્મધારય (જેવું/રૂપી વિશેષણ), દ્વિગુ (પ્રથમ પદ સંખ્યા), બહુવ્રીહિ (જેના/જેની — ત્રીજો અર્થ), મધ્યમપદલોપી (વચ્ચેનું પદ લોપ), અવ્યયીભાવ, ઉપપદ (નાર).',
      en: 'Identify Samas through Vigraha (expansion).',
    },
    examples: [
      { example: 'માતાપિતા (માતા અને પિતા)', meaning: 'દ્વંદ્વ સમાસ' },
      { example: 'નવરાત્રિ (નવ રાત્રીઓનો સમૂહ)', meaning: 'દ્વિગુ સમાસ' },
      { example: 'દશાનન (દશ છે આનન જેના — રાવણ)', meaning: 'બહુવ્રીહિ સમાસ' },
      { example: 'ઘોડાગાડી (ઘોડા વડે ચાલતી ગાડી)', meaning: 'મધ્યમપદલોપી સમાસ' },
    ],
    table: {
      headers: ['સમાસ', 'ઓળખની ચાવી', 'ઉદાહરણ'],
      rows: [
        ['દ્વંદ્વ', 'અને / અથવા', 'રાતદિવસ, હારજીત'],
        ['દ્વિગુ', 'પહેલું પદ સંખ્યાવાચક (સમૂહ)', 'પંચવટી, ત્રિકોણ'],
        ['તત્પુરુષ', 'વિભક્તિ પ્રત્યય (ને, થી, માટે, નો)', 'રાજમહેલ, દેશભક્તિ'],
        ['ઉપપદ', 'પાછળનું પદ ‘નાર’ અર્થ આપે', 'પંકજ, ગિરિધર'],
        ['બહુવ્રીહિ', 'જેના / જેની (ત્રીજો અર્થ)', 'ચક્રપાણિ, પીતાંબર'],
      ],
    },
    memoryTrick: {
      gu: 'સંખ્યા = દ્વિગુ; અને/કે = દ્વંદ્વ; નાર = ઉપપદ; ત્રીજું નામ = બહુવ્રીહિ!',
      en: 'Number = Dvigu; And/Or = Dvandva; Doer = Upapad; 3rd referent = Bahuvrihi.',
    },
    commonMistake: {
      gu: '‘દશાનન’ માં સંખ્યા જોઈને દ્વિગુ ન માની લેવું — તે રાવણનો અર્થ આપતો હોવાથી બહુવ્રીહિ છે!',
      en: 'Always check whether a compound points to a third entity before picking Dvigu.',
    },
    practice: [
      {
        question: '‘આગગાડી’ કયા પ્રકારનો સમાસ છે?',
        options: ['તત્પુરુષ', 'મધ્યમપદલોપી', 'દ્વંદ્વ', 'દ્વિગુ'],
        correctIndex: 1,
        explanation: '‘આગ વડે ચાલતી ગાડી’ — વચ્ચેનું પદ ‘ચાલતી’ લોપ થયું છે.',
      },
    ],
  },
  {
    id: 'gu-g-9',
    subject: 'gujarati',
    orderNo: 9,
    title: { gu: 'અલંકાર (શબ્દાલંકાર અને અર્થાલંકાર)', en: 'Figures of Speech (Alankar)' },
    standards: [8, 9, 10, 11, 12],
    level: 'advanced',
    ruleSummary: {
      gu: 'કાવ્ય કે ગદ્યની શોભા વધારતા ભાષાકીય ઘરેણાં એટલે અલંકાર.',
      en: 'Poetic devices enhancing sound (Shabdalankar) or meaning (Arthalankar).',
    },
    explanation: {
      gu: 'શબ્દાલંકાર: વર્ણાનુપ્રાસ, શબ્દાનુપ્રાસ (યમક), અંત્યાનુપ્રાસ. અર્થાલંકાર: ઉપમા (જેવું/સમું), રૂપક (બંને એક જ), ઉત્પ્રેક્ષા (જાણે, રખે, શકે), અનન્વય (પોતાની સરખામણી પોતાની સાથે), વ્યતિરેક (ઉપમેય ચડિયાતું), શ્લેષ (એક શબ્દના બે અર્થ), સજીવારોપણ.',
      en: 'Look for indicator words first to classify Arthalankar rapidly.',
    },
    examples: [
      { example: 'દમયંતીનું મુખ ચંદ્ર જેવું સુંદર છે.', meaning: 'ઉપમા (‘જેવું’)' },
      { example: 'દમયંતીનું મુખ તો ચંદ્ર છે.', meaning: 'રૂપક (એકરૂપતા)' },
      { example: 'હૈયું જાણે હિમાલય!', meaning: 'ઉત્પ્રેક્ષા (‘જાણે’)' },
      { example: 'ગાંધીજી એટલે ગાંધીજી.', meaning: 'અનન્વય' },
    ],
    memoryTrick: {
      gu: 'જેવું/સમું = ઉપમા | જાણે/રખે/શકે = ઉત્પ્રેક્ષા | એકરૂપ = રૂપક | મા તે મા = અનન્વય!',
      en: 'Spot signal words: જેવું (Upama), જાણે (Utpreksha), એ જ (Rupak).',
    },
    commonMistake: {
      gu: 'વ્યતિરેકમાં ઉપમેયને ઉપમાન કરતાં ચડિયાતું બતાવાય છે (જેમ કે: કમળ કરતાંય કોમળ મુખ).',
      en: 'Vyatirek elevates the subject above the comparison object.',
    },
    practice: [
      {
        question: '‘મા તે મા’ — આ કયો અલંકાર છે?',
        options: ['ઉપમા', 'અનન્વય', 'રૂપક', 'શ્લેષ'],
        correctIndex: 1,
        explanation: 'જ્યારે ઉપમેયની સરખામણી ઉપમેય સાથે જ થાય ત્યારે અનન્વય અલંકાર.',
      },
    ],
  },
  {
    id: 'gu-g-10',
    subject: 'gujarati',
    orderNo: 10,
    title: { gu: 'છંદ (અક્ષરમેળ અને માત્રામેળ છંદ)', en: 'Poetic Meters (Chhand)' },
    standards: [10, 11, 12],
    level: 'advanced',
    ruleSummary: {
      gu: 'કાવ્યમાં અક્ષરો કે માત્રાઓની નિશ્ચિત ગોઠવણી એટલે છંદ.',
      en: 'Quantitative and syllabic meter patterns used in GSEB SSC/HSC poetry.',
    },
    explanation: {
      gu: 'મુખ્ય અક્ષરમેળ છંદો (લઘુ-ગુરુ બંધારણ): શિખરિણી (17, યમનસભલગા), મંદાક્રાન્તા (17, મભનતતગાગા), પૃથ્વી (17, જસજસયલગા), હરિણી (17, નસમરસલગા), શાર્દૂલવિક્રીડિત (19, મસજસતતગા), અનુષ્ટુપ (32, ચાર ચરણ × 8 અક્ષર). માત્રામેળ: દોહરો (13-11), ચોપાઈ (15).',
      en: 'Count total syllables first, then verify the first three letters (Yamatara-jabhana-salagam).',
    },
    examples: [
      { example: 'યમાતારાજભાનસલગા', meaning: 'લઘુ (U) અને ગુરુ (–) ગણનું માસ્ટર સૂત્ર' },
    ],
    table: {
      headers: ['છંદ', 'કુલ અક્ષર', 'યતિ / બંધારણ'],
      rows: [
        ['શિખરિણી', '17', '6, 12 · યમનસભલગા'],
        ['મંદાક્રાન્તા', '17', '4, 10 · મભનતતગાગા'],
        ['પૃથ્વી', '17', '8 · જસજસયલગા'],
        ['શાર્દૂલવિક્રીડિત', '19', '12 · મસજસતતગા'],
        ['અનુષ્ટુપ', '32 (8×4)', 'દરેક ચરણમાં 8 અક્ષર'],
      ],
    },
    memoryTrick: {
      gu: 'પહેલા 3 અક્ષરો જુઓ: U–– (ય)=શિખરિણી | ––– (મ)=મંદાક્રાન્તા | U–U (જ)=પૃથ્વી!',
      en: 'Check just the first 3 syllables to distinguish 17-letter meters in seconds.',
    },
    commonMistake: {
      gu: 'જોડાક્ષરની આગળનો લઘુ અક્ષર ગુરુ ગણાય છે — આ નિયમ ન ભૂલવો.',
      en: 'Remember the Guru-before-conjunct rule while scanning.',
    },
    practice: [
      {
        question: '‘શાર્દૂલવિક્રીડિત’ છંદના એક ચરણમાં કુલ કેટલા અક્ષરો હોય છે?',
        options: ['17', '19', '21', '15'],
        correctIndex: 1,
        explanation: 'શાર્દૂલવિક્રીડિત 19 અક્ષરોનો અક્ષરમેળ છંદ છે.',
      },
    ],
  },
  {
    id: 'gu-g-11',
    subject: 'gujarati',
    orderNo: 11,
    title: { gu: 'ઉપસર્ગ-પ્રત્યય, જોડણીશુદ્ધિ, વિરામચિહ્નો અને વાક્યપ્રકાર', en: 'Affixes, Spelling, Punctuation & Sentence Types' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'શબ્દની આગળ લાગે તે ઉપસર્ગ (પ્ર-, અ-, નિ-), પાછળ લાગે તે પ્રત્યય (-પણું, -દાર). વાક્યપ્રકાર: સાદું, સંયુક્ત (અને/પણ), સંકુલ (જે-તે, જ્યારે-ત્યારે).',
      en: 'Prefixes, suffixes, standard Gujarati spelling (Jodni), punctuation & clause structure.',
    },
    explanation: {
      gu: 'વાક્ય રૂપાંતર (SSC/HSC): કર્તરિ (કર્તા પ્રધાન), કર્મણિ (કર્મ પ્રધાન + ‘થી/વડે’), ભાવે (અકર્મક ક્રિયા), પ્રેરક (કોઈની પાસે ક્રિયા કરાવવી). સાથે જ રૂઢિપ્રયોગ, કહેવતો, સમાનાર્થી, વિરુદ્ધાર્થી, અનેકાર્થી અને શબ્દસમૂહ માટે એક શબ્દની નિયમિત પ્રેક્ટિસ જરૂરી છે.',
      en: 'Master active/passive/causative transformations and standard punctuation marks.',
    },
    examples: [
      { example: 'કર્તરિ: શિક્ષકે પાઠ ભણાવ્યો.', meaning: 'કર્મણિ: શિક્ષકથી પાઠ ભણાવાયો.' },
      { example: 'શબ્દસમૂહ: જેનો કોઈ અંત નથી = અનંત', meaning: 'બોર્ડ & સ્પર્ધાત્મક પરીક્ષા IMP' },
      { example: 'જોડણી: આશીર્વાદ, પરિસ્થિતિ, કવયિત્રી', meaning: 'વારંવાર પૂછાતી સાચી જોડણી' },
    ],
    memoryTrick: {
      gu: 'સાચા જોડણી નિયમ: ‘અક્ષરની પહેલાં જોડાક્ષર હોય તો હ્રસ્વ ઇ/ઉ’ — જેમ કે ‘નિશ્ચિત’, ‘શિક્ષણ’, ‘વિદ્યા’!',
      en: 'Before a conjunct consonant, use short i/u (નિશ્ચિત, શિક્ષણ).',
    },
    commonMistake: {
      gu: '‘આશિર્વાદ’ અને ‘કવિયત્રી’ ખોટી જોડણી છે; સાચી જોડણી: આશીર્વાદ, કવયિત્રી.',
      en: 'Memorize frequently tested Gujarat Board spellings carefully.',
    },
    practice: [
      {
        question: 'નીચેનામાંથી કઈ જોડણી સાચી છે?',
        options: ['આશિર્વાદ', 'આશીર્વાદ', 'આશિરવાદ', 'આસીર્વાદ'],
        correctIndex: 1,
        explanation: '‘આશીર્વાદ’ (દીર્ઘ ઈ અને વ ઉપર રેફ) સાચી જોડણી છે.',
      },
    ],
  },
];

export const ENGLISH_GRAMMAR_LESSONS: GrammarTopicLesson[] = [
  {
    id: 'en-g-1',
    subject: 'english',
    orderNo: 1,
    title: { gu: 'Parts of Speech (શબ્દના 8 પ્રકાર)', en: 'Parts of Speech (Noun to Interjection)' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'અંગ્રેજીમાં દરેક શબ્દની ભૂમિકા 8 વિભાગમાં વહેંચાયેલી છે: Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection.',
      en: 'Every English word serves one of 8 core grammatical functions.',
    },
    explanation: {
      gu: 'Noun = નામ, Pronoun = સર્વનામ, Adjective = નામનું વર્ણન, Verb = ક્રિયા, Adverb = ક્રિયાની રીત/સમય (મોટે ભાગે -ly), Preposition = સ્થળ/સમયનો સંબંધ (in, on, at), Conjunction = જોડાણ (and, but, because), Interjection = લાગણી (Oh!, Wow!).',
      en: 'Understanding parts of speech makes Tenses, Voice, and Error Detection easy.',
    },
    examples: [
      { example: 'She runs quickly to school.', meaning: 'She (Pronoun), runs (Verb), quickly (Adverb), to (Preposition)' },
      { example: 'Honesty is the best policy.', meaning: 'Honesty (Abstract Noun), best (Adjective)' },
    ],
    memoryTrick: {
      gu: '‘N-P-A-V-A-P-C-I’ — દરેક વાક્યમાં પહેલા Verb (ક્રિયાપદ) શોધો, પછી બાકીના શબ્દો આપોઆપ મળી જશે.',
      en: 'Always spot the Verb first; it unlocks the subject, object, and modifiers.',
    },
    commonMistake: {
      gu: '‘fast’ એ Adjective અને Adverb બંને છે — ‘fastly’ જેવો કોઈ અંગ્રેજી શબ્દ નથી!',
      en: 'Never write “fastly” or “goodly”; use fast / well as adverbs.',
    },
    practice: [
      {
        question: 'Identify the part of speech of “bravely” in: The soldier fought bravely.',
        options: ['Adjective', 'Adverb', 'Noun', 'Conjunction'],
        correctIndex: 1,
        explanation: '“Bravely” modifies the verb “fought”, so it is an Adverb (ક્રિયાવિશેષણ).',
      },
    ],
  },
  {
    id: 'en-g-2',
    subject: 'english',
    orderNo: 2,
    title: { gu: 'Articles (A, An, The — નિયમો અને અપવાદ)', en: 'Articles (A, An, The)' },
    standards: [6, 7, 8, 9, 10],
    level: 'basic',
    ruleSummary: {
      gu: 'અક્ષર નહીં પણ ‘ઉચ્ચાર (Sound)’ જોઈને A/An મૂકો! સ્વર ધ્વનિ = An, વ્યંજન ધ્વનિ = A, ચોક્કસ/વિશેષ/અનન્ય = The.',
      en: 'Choose A/An strictly by initial sound, not spelling.',
    },
    explanation: {
      gu: '‘hour’ (આવર - સ્વર ધ્વનિ) → an hour; ‘university’ (યુનિવર્સિટી - ‘ય’ વ્યંજન ધ્વનિ) → a university; ‘honest man’ → an honest man; ‘the Ganga, the Himalayas, the Sun, the best’.',
      en: 'Use “the” with unique objects, rivers, mountain ranges, superlatives, and previously mentioned nouns.',
    },
    examples: [
      { example: 'She is an honest officer.', meaning: 'તે પ્રામાણિક અધિકારી છે (h સાયલન્ટ).' },
      { example: 'He studies at a university.', meaning: 'તે યુનિવર્સિટીમાં અભ્યાસ કરે છે (‘યુ’ ધ્વનિ).' },
      { example: 'The Himalayas protect India.', meaning: 'પર્વતમાળા માટે ‘the’ વપરાય.' },
    ],
    memoryTrick: {
      gu: 'ગુજરાતી સ્વર (અ આ ઇ ઈ ઉ ઊ એ ઐ ઓ ઔ) થી ઉચ્ચાર શરૂ થાય → An, નહીંતર A!',
      en: 'Listen to the sound when read aloud in Gujarati script.',
    },
    commonMistake: {
      gu: '‘an university’ કે ‘a hour’ લખવાની ભૂલ ગુજરાત બોર્ડમાં સૌથી વધુ થાય છે.',
      en: 'Avoid choosing articles purely by vowels A, E, I, O, U.',
    },
    practice: [
      {
        question: 'My father is ___ MLA and ___ honest leader.',
        options: ['a, a', 'an, an', 'a, an', 'the, a'],
        correctIndex: 1,
        explanation: '“MLA” starts with ‘એમ’ (vowel sound) and “honest” starts with ‘ઑ’ (vowel sound).',
      },
    ],
  },
  {
    id: 'en-g-3',
    subject: 'english',
    orderNo: 3,
    title: { gu: 'Tenses — તમામ 12 કાળનો માસ્ટર ચાર્ટ', en: 'All 12 Tenses (Complete Chart)' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'Present (વર્તમાન), Past (ભૂત), Future (ભવિષ્ય) — દરેકના 4 પ્રકાર: Simple, Continuous, Perfect, Perfect Continuous.',
      en: 'Master signal words + verb formulas for instant tense selection.',
    },
    explanation: {
      gu: 'વાક્યમાં આવતા ઓળખશબ્દો (daily → Simple Present, now → Present Continuous, yesterday → Simple Past, since/for → Perfect Continuous) પકડો.',
      en: 'Pair time expressions accurately with verb auxiliary forms.',
    },
    table: {
      headers: ['Tense', 'Structure', 'Signal Words'],
      rows: [
        ['Simple Present', 'S + V1 / V(s/es)', 'always, daily, usually'],
        ['Present Continuous', 'S + am/is/are + V-ing', 'now, look!, at present'],
        ['Present Perfect', 'S + have/has + V3', 'just, already, yet, ever'],
        ['Simple Past', 'S + V2', 'yesterday, ago, last year'],
        ['Past Continuous', 'S + was/were + V-ing', 'while, when (interrupted)'],
        ['Simple Future', 'S + will/shall + V1', 'tomorrow, next week'],
      ],
    },
    examples: [
      { example: 'She has already finished her homework.', meaning: 'તેણે હોમવર્ક પહેલેથી જ પૂરું કરી દીધું છે.' },
      { example: 'When I arrived, they were playing cricket.', meaning: 'જ્યારે હું પહોંચ્યો, તેઓ ક્રિકેટ રમી રહ્યા હતા.' },
    ],
    memoryTrick: {
      gu: 'Continuous = V-ing | Perfect = V3 (have/has/had) | Simple Past માં did આવે તો ક્રિયાપદ V1 થઈ જાય!',
      en: 'After did/didn’t/does/doesn’t, always revert to base verb V1.',
    },
    commonMistake: {
      gu: '“I didn’t went there” ખોટું છે; સાચું: “I didn’t go there.”',
      en: 'Never use V2 after did/didn’t.',
    },
    practice: [
      {
        question: 'Look! The children ___ in the garden.',
        options: ['play', 'are playing', 'played', 'have played'],
        correctIndex: 1,
        explanation: '“Look!” indicates an action happening right now → Present Continuous.',
      },
    ],
  },
  {
    id: 'en-g-4',
    subject: 'english',
    orderNo: 4,
    title: { gu: 'Prepositions & Conjunctions', en: 'Prepositions & Conjunctions' },
    standards: [6, 7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'Prepositions: IN (મહિનો/વર્ષ/મોટું સ્થળ), ON (તારીખ/વાર/સપાટી), AT (ચોક્કસ સમય/નાનું સ્થળ). Conjunctions: and, but, or, because, although, unless.',
      en: 'Use AT (exact time/point), ON (days/dates), IN (months/years/spaces).',
    },
    explanation: {
      gu: 'between = બે વ્યક્તિ/વસ્તુ વચ્ચે; among = બેથી વધુ વચ્ચે; beside = બાજુમાં; besides = ઉપરાંત; since = ચોક્કસ શરૂઆતનો સમય (since 2020); for = સમયગાળો (for 5 years).',
      en: 'Distinguish confusing pairs tested regularly in SSC/HSC editing.',
    },
    examples: [
      { example: 'The train arrives at 7:30 a.m. on Monday in May.', meaning: 'સમય = at, વાર = on, મહિનો = in.' },
      { example: 'He worked hard, yet he missed the medal.', meaning: 'વિરોધાભાસ દર્શાવવા ‘yet/but’.' },
    ],
    memoryTrick: {
      gu: '‘AT’ (સૌથી નાનું: સમય) → ‘ON’ (દિવસ/તારીખ) → ‘IN’ (મોટું: મહિનો/વર્ષ)!',
      en: 'Triangle trick: AT (smallest), ON (medium), IN (largest).',
    },
    commonMistake: {
      gu: '“Unless you don’t study” ખોટું છે — Unless માં પહેલેથી જ not છુપાયેલું છે!',
      en: 'Never use a double negative with “unless”.',
    },
    practice: [
      {
        question: 'She has been living in Surat ___ 2019.',
        options: ['for', 'since', 'from', 'by'],
        correctIndex: 1,
        explanation: '2019 is a specific starting point of time → “since”.',
      },
    ],
  },
  {
    id: 'en-g-5',
    subject: 'english',
    orderNo: 5,
    title: { gu: 'Active & Passive Voice (કર્તરિ-કર્મણિ)', en: 'Active & Passive Voice' },
    standards: [8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'Passive Formula: Object + (be-form according to tense) + V3 + by + Subject.',
      en: 'Keep the tense unchanged; always use past participle (V3).',
    },
    explanation: {
      gu: 'Simple Present: is/am/are + V3 | Simple Past: was/were + V3 | Continuous: being + V3 | Perfect: been + V3 | Modals: modal + be + V3.',
      en: 'Change subject pronouns cleanly: I→me, He→him, She→her, We→us, They→them.',
    },
    examples: [
      { example: 'Active: Riya wrote a letter. → Passive: A letter was written by Riya.', meaning: 'Simple Past → was + V3' },
      { example: 'Active: They are cleaning the hall. → Passive: The hall is being cleaned by them.', meaning: 'Continuous → being + V3' },
    ],
    memoryTrick: {
      gu: 'Continuous માં ‘being’ અને Perfect માં ‘been’ — બસ આ બે શબ્દ યાદ રાખો!',
      en: 'Continuous → being + V3; Perfect → been + V3.',
    },
    commonMistake: {
      gu: 'કાળ બદલી નાખવો નહીં (was written ને is written કરી દેવું નહીં).',
      en: 'Never shift the original tense when converting to Passive.',
    },
    practice: [
      {
        question: 'Choose the passive voice: “She sings a song.”',
        options: ['A song was sung by her.', 'A song is sung by her.', 'A song is singing by her.', 'A song has sung by her.'],
        correctIndex: 1,
        explanation: 'Simple Present active converts to “is + V3 (sung)”.',
      },
    ],
  },
  {
    id: 'en-g-6',
    subject: 'english',
    orderNo: 6,
    title: { gu: 'Direct & Indirect Speech (Narration)', en: 'Direct & Indirect Speech' },
    standards: [8, 9, 10, 11, 12],
    level: 'advanced',
    ruleSummary: {
      gu: 'બોલનારના શબ્દો બીજાને જણાવતી વખતે: (1) Reporting Verb બદલો, (2) Conjunction (that/if/to) મૂકો, (3) Pronoun અને Tense બદલો.',
      en: 'Adjust reporting verb, connector, pronouns, tense, and time adverbs.',
    },
    explanation: {
      gu: 'નિયમો: said to → told (વિધાન), asked (પ્રશ્ન), requested/ordered/advised (આજ્ઞાર્થ). Tense shift: am/is/are → was/were, V1 → V2, will → would, can → could, now → then, today → that day, tomorrow → the next day.',
      en: 'Universal truths stay in Simple Present even when reporting verb is in past tense.',
    },
    examples: [
      { example: 'He said, “I am busy now.” → He said that he was busy then.', meaning: 'am → was, now → then' },
      { example: 'Teacher said, “The Earth moves round the Sun.” → Teacher said that the Earth moves round the Sun.', meaning: 'સનાતન સત્ય બદલાતું નથી' },
    ],
    memoryTrick: {
      gu: 'S-O-N Rule: 1st person → Subject | 2nd person → Object | 3rd person → No change!',
      en: '1-2-3 = S-O-N pronoun conversion rule.',
    },
    commonMistake: {
      gu: 'Indirect પ્રશ્નવાક્યમાં હંમેશાં વિધાન ક્રમ (Subject + Verb) રાખો, “asked where was he” ખોટું છે!',
      en: 'Always write “asked where he was” (statement word order).',
    },
    practice: [
      {
        question: 'He said to me, “Do you like tea?” → Indirect:',
        options: ['He asked me if I liked tea.', 'He told me that if I liked tea.', 'He asked me did I like tea.', 'He asked me if I like tea.'],
        correctIndex: 0,
        explanation: 'Yes/No question takes “asked + if/whether + Subject + Past verb”.',
      },
    ],
  },
  {
    id: 'en-g-7',
    subject: 'english',
    orderNo: 7,
    title: { gu: 'Modals, Question Tags & Degrees of Comparison', en: 'Modals, Question Tags & Degrees' },
    standards: [7, 8, 9, 10, 11, 12],
    level: 'intermediate',
    ruleSummary: {
      gu: 'Modals (can, could, may, might, must, should) પછી હંમેશાં V1. Question Tag: હકાર વાક્ય → નકાર ટૅગ; નકાર વાક્ય → હકાર ટૅગ.',
      en: 'Degrees: Positive (as...as), Comparative (-er than / more...than), Superlative (the -est / the most).',
    },
    explanation: {
      gu: 'ઉદાહરણો: She is smart, isn’t she? | You don’t smoke, do you? | No other metal is as useful as iron (Positive) → Iron is more useful than any other metal (Comparative) → Iron is the most useful metal (Superlative).',
      en: 'Check polarity strictly for Question Tags; “I am” takes “aren’t I?”.',
    },
    examples: [
      { example: 'I am your friend, aren’t I?', meaning: 'I am નો ખાસ અપવાદ ટૅગ' },
      { example: 'You must obey traffic rules.', meaning: 'ફરજ / નિયમ = must' },
    ],
    memoryTrick: {
      gu: '“I am → aren’t I?” અને “Let’s → shall we?” — બોર્ડના 2 સૌથી ફેવરિટ ટૅગ!',
      en: 'Memorize special tags: aren’t I?, shall we?, will you? (imperative).',
    },
    commonMistake: {
      gu: '“more taller” કે “most tallest” ક્યારેય ન લખો (double comparative/superlative error).',
      en: 'Never stack “more” with “-er” or “most” with “-est”.',
    },
    practice: [
      {
        question: 'Select the correct Question Tag: “Let’s start studying, ___?”',
        options: ['don’t we', 'shall we', 'will you', 'aren’t we'],
        correctIndex: 1,
        explanation: 'Suggestions starting with “Let’s” always take “shall we?”.',
      },
    ],
  },
  {
    id: 'en-g-8',
    subject: 'english',
    orderNo: 8,
    title: { gu: 'Clauses, Conditionals, Synthesis & Error Detection', en: 'Clauses, Conditionals & Error Detection' },
    standards: [9, 10, 11, 12],
    level: 'advanced',
    ruleSummary: {
      gu: 'Simple (1 finite verb), Compound (FANBOYS: for, and, nor, but, or, yet, so), Complex (subordinating clause: who, which, because, although).',
      en: 'Master 3 Conditional Types + Subject-Verb Agreement rules for editing tasks.',
    },
    explanation: {
      gu: 'Conditionals: Type 1 (If + Present, will + V1) | Type 2 (If + Past/were, would + V1) | Type 3 (If + had + V3, would have + V3). Agreement: Each/Everyone/Neither takes singular verb (is/was/has).',
      en: 'These rules directly cover SSC/HSC “Do as Directed”, “Editing” and “Language Functions”.',
    },
    examples: [
      { example: 'If you study hard, you will score well.', meaning: 'Type 1 Conditional (શક્ય શરત)' },
      { example: 'Neither of the boys was present.', meaning: 'Neither + plural noun → singular verb (was)' },
    ],
    memoryTrick: {
      gu: '‘If’ વાળા ભાગમાં ‘will/would’ ન આવે! (If he will come ❌ → If he comes ✅).',
      en: 'Never put “will” inside the “if” clause of Type 1 conditionals.',
    },
    commonMistake: {
      gu: '“One of my friend” ખોટું છે — હંમેશાં “One of my friends is...” (બહુવચન નામ + એકવચન ક્રિયાપદ).',
      en: '“One of + plural noun + singular verb” is an exam classic.',
    },
    practice: [
      {
        question: 'If she had left earlier, she ___ the bus.',
        options: ['will catch', 'would catch', 'would have caught', 'caught'],
        correctIndex: 2,
        explanation: 'Type 3 Conditional: If + had + V3 → would have + V3.',
      },
    ],
  },
];
