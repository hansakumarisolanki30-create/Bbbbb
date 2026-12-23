import { LangModelPaper } from '../types/gcertLang';

const DISCLAIMER = {
  gu: 'નોંધ: આ ભારતજ્ઞાનપથ મોડેલ પેપર છે (સત્તાવાર GSEB/GCERT બોર્ડ પેપર નથી). તે નવીનતમ પરીક્ષા પદ્ધતિના અભ્યાસ માટે તૈયાર કરવામાં આવ્યું છે.',
  en: 'Disclaimer: This is a BharatGyanPath Model Paper for practice — NOT an official GSEB/GCERT board question paper.',
};

export const GCERT_MODEL_PAPERS: LangModelPaper[] = [
  {
    id: 'mp-a-mcq-gu',
    patternCode: 'A',
    patternLabel: { gu: 'A. MCQ પ્રશ્નપત્ર', en: 'A. MCQ Question Paper' },
    subject: 'gujarati',
    standard: 6,
    title: { gu: 'BharatGyanPath મોડેલ પેપર A — ગુજરાતી MCQ ટેસ્ટ', en: 'BharatGyanPath Model Paper A — Gujarati MCQ Test' },
    syllabusCoverage: { gu: 'ધોરણ 6: પર્વત તારા, લેખણ ઝાલી નો રહી અને મૂળભૂત વ્યાકરણ', en: 'Std 6 Chapters 1, 10 & Basic Grammar' },
    totalMarks: 10,
    durationMinutes: 15,
    instructions: [
      { gu: 'બધા પ્રશ્નો ફરજિયાત છે. દરેક પ્રશ્નનો 1 ગુણ છે.', en: 'All questions are compulsory (1 mark each).' },
    ],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'વિભાગ A: બહુવિકલ્પ પ્રશ્નો', en: 'Section A: Multiple Choice' },
        marks: 10,
        questions: [
          { number: '1', marks: 2, prompt: { gu: '‘પર્વત તારા’ કાવ્યના કવિ કોણ છે?', en: 'Poet of Parvat Tara?' }, options: ['સુરેશ દલાલ', 'નર્મદ', 'કલાપી', 'દલપતરામ'], answerKey: 'A', solution: { gu: '‘પર્વત તારા’ સુરેશ દલાલનું પ્રાર્થનાગીત છે.', en: 'Written by Suresh Dalal.' } },
          { number: '2', marks: 2, prompt: { gu: '‘લેખણ ઝાલી નો રહી’ કયા પંથકની લોકકથા છે?', en: 'Region of Lekhan Zali No Rahi?' }, options: ['કચ્છ', 'ભાલ પંથક', 'ડાંગ', 'સોરઠ'], answerKey: 'B', solution: { gu: 'જોરાવરસિંહ જાદવની ભાલ પંથકની લોકકથા.', en: 'Bhal region.' } },
          { number: '3', marks: 2, prompt: { gu: '‘સરવર’ એટલે શું?', en: 'Meaning of Sarvar?' }, options: ['પર્વત', 'સરોવર', 'દરિયો', 'પવન'], answerKey: 'B', solution: { gu: 'સરવર = સરોવર / તળાવ.', en: 'Lake.' } },
          { number: '4', marks: 2, prompt: { gu: '‘ઈમાનદારી’ કઈ સંજ્ઞા છે?', en: 'Type of noun: ઈમાનદારી?' }, options: ['જાતિવાચક', 'વ્યક્તિવાચક', 'ભાવવાચક', 'સમૂહવાચક'], answerKey: 'C', solution: { gu: 'ગુણ/ભાવ દર્શાવતી સંજ્ઞા.', en: 'Abstract noun.' } },
          { number: '5', marks: 2, prompt: { gu: '‘સૂર્ય’ શબ્દ ઉત્પત્તિની દૃષ્ટિએ કયો છે?', en: 'Origin of Surya?' }, options: ['તત્સમ', 'તદ્ભવ', 'દેશ્ય', 'વિદેશી'], answerKey: 'A', solution: { gu: 'સંસ્કૃત જેવો જ શબ્દ = તત્સમ.', en: 'Tatsama.' } },
        ],
      },
    ],
  },
  {
    id: 'mp-b-short-gu',
    patternCode: 'B',
    patternLabel: { gu: 'B. ટૂંકા પ્રશ્નો', en: 'B. Short Answer Paper' },
    subject: 'gujarati',
    standard: 6,
    title: { gu: 'BharatGyanPath મોડેલ પેપર B — ટૂંકા ઉત્તર', en: 'BharatGyanPath Model Paper B — Short Answers' },
    syllabusCoverage: { gu: 'ધોરણ 6 ગુજરાતી ગદ્ય અને પદ્ય', en: 'Std 6 Gujarati Prose & Poetry' },
    totalMarks: 12,
    durationMinutes: 25,
    instructions: [{ gu: 'દરેક પ્રશ્નનો જવાબ 2–3 વાક્યોમાં લખો.', en: 'Answer in 2–3 crisp sentences.' }],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'ટૂંકા પ્રશ્નો (દરેકના 3 ગુણ)', en: 'Short Questions (3 Marks Each)' },
        marks: 12,
        questions: [
          { number: '1', marks: 3, prompt: { gu: 'કવિએ પર્વત, સરોવર અને દરિયાને ઈશ્વરના કયા અંગ/ભાવ સાથે સરખાવ્યા છે?', en: 'How are mountain, lake & sea compared to God?' }, answerKey: 'ખભા · આંખ · દિલ', solution: { gu: 'પર્વત = પહોળા ખભા, સરોવર = આંખ, દરિયો = વિશાળ દિલ.', en: 'Shoulders, eyes, and vast heart.' } },
          { number: '2', marks: 3, prompt: { gu: 'કહળસંગે હરખચંદ શેઠનું કપાસિયાનું પોટકું ગાડામાં કેમ ન લીધું?', en: 'Why did Kahalsang refuse the sack?' }, answerKey: 'બળદ થાકવાનું બહાનું', solution: { gu: 'વજન વધુ હોવાનું અને બળદ ખેંચી નહીં શકે તેવું કારણ આપીને ના પાડી.', en: 'Said bullocks could not pull extra load.' } },
          { number: '3', marks: 3, prompt: { gu: '‘કાળોતરી’ અને ‘હટાણું’ નો અર્થ સ્પષ્ટ કરો.', en: 'Define Kalotari and Hatanu.' }, answerKey: 'મરણનો કાગળ & બજારની ખરીદી', solution: { gu: 'કાળોતરી = અવસાનની જાણ કરતો પત્ર; હટાણું = ઘરવપરાશની ખરીદી.', en: 'Condolence letter & shopping.' } },
          { number: '4', marks: 3, prompt: { gu: '‘પર્વત તારા’ કાવ્યનો મુખ્ય સંદેશ લખો.', en: 'Central message of Parvat Tara.' }, answerKey: 'સર્વવ્યાપી ઈશ્વર & શ્રદ્ધા', solution: { gu: 'ઈશ્વર પ્રકૃતિના દરેક કણમાં વસે છે; તેથી શ્રદ્ધા અને પ્રકૃતિપ્રેમ રાખવો જોઈએ.', en: 'Omnipresence & gratitude.' } },
        ],
      },
    ],
  },
  {
    id: 'mp-c-long-en',
    patternCode: 'C',
    patternLabel: { gu: 'C. વિસ્તૃત પ્રશ્નો', en: 'C. Long Answer Paper' },
    subject: 'english',
    standard: 6,
    title: { gu: 'BharatGyanPath મોડેલ પેપર C — વિસ્તૃત ઉત્તરો', en: 'BharatGyanPath Model Paper C — Long Answers' },
    syllabusCoverage: { gu: 'Std 6 English Units 1 & 2', en: 'Std 6 English Units 1 & 2' },
    totalMarks: 15,
    durationMinutes: 30,
    instructions: [{ gu: 'Write neat, grammatically correct answers (5–6 sentences each).', en: 'Write 5–6 complete sentences per answer.' }],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'Descriptive Responses', en: 'Descriptive Responses' },
        marks: 15,
        questions: [
          { number: '1', marks: 5, prompt: { gu: 'Describe where you were last Sunday using “was” and “were”.', en: 'Describe where you were last Sunday using “was” and “were”.' }, answerKey: 'Model 5 lines', solution: { gu: 'Last Sunday, I was at home in the morning. My parents were busy. At 11 a.m., I was in the library. In the evening, we were on the playground.', en: 'Check singular/plural agreement.' } },
          { number: '2', marks: 5, prompt: { gu: 'Describe your best friend using at least 5 adjectives.', en: 'Describe your best friend using at least 5 adjectives.' }, answerKey: 'Model 5 lines', solution: { gu: 'Use positive adjectives: clever, helpful, polite, short/tall, cheerful.', en: 'Underline each adjective for neatness.' } },
          { number: '3', marks: 5, prompt: { gu: 'Write 5 sentences in Simple Past Tense about what you did yesterday.', en: 'Write 5 sentences in Simple Past Tense about yesterday.' }, answerKey: 'V2 verbs', solution: { gu: 'Yesterday I woke up early, brushed my teeth, studied Gujarati, played cricket, and slept at 9:30 p.m.', en: 'Use V2 consistently.' } },
        ],
      },
    ],
  },
  {
    id: 'mp-d-grammar',
    patternCode: 'D',
    patternLabel: { gu: 'D. વ્યાકરણ પેપર', en: 'D. Grammar Practice Paper' },
    subject: 'english',
    standard: 10,
    title: { gu: 'BharatGyanPath મોડેલ પેપર D — Grammar Practice', en: 'BharatGyanPath Model Paper D — Grammar Practice' },
    syllabusCoverage: { gu: 'Articles, Tenses, Voice, Narration, Question Tags & Conditionals', en: 'Core Grammar (Std 8–12)' },
    totalMarks: 15,
    durationMinutes: 20,
    instructions: [{ gu: 'Do as directed.', en: 'Do as directed.' }],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'Section D: Applied Grammar', en: 'Section D: Applied Grammar' },
        marks: 15,
        questions: [
          { number: '1', marks: 3, prompt: { gu: 'Fill articles: He is ___ honest MLA at ___ university.', en: 'He is ___ honest MLA at ___ university.' }, answerKey: 'an, a', solution: { gu: '“honest” starts with vowel sound (ઑ); “university” starts with consonant sound (યુ).', en: 'Sound rule.' } },
          { number: '2', marks: 3, prompt: { gu: 'Change voice: “Riya wrote a letter.”', en: 'Change into Passive: “Riya wrote a letter.”' }, answerKey: 'A letter was written by Riya.', solution: { gu: 'Simple Past → was/were + V3.', en: 'was + written.' } },
          { number: '3', marks: 3, prompt: { gu: 'Indirect speech: He said, “I am busy now.”', en: 'He said, “I am busy now.”' }, answerKey: 'He said that he was busy then.', solution: { gu: 'am→was, now→then.', en: 'Tense & adverb shift.' } },
          { number: '4', marks: 3, prompt: { gu: 'Add Question Tag: “Let’s revise grammar, ___?”', en: '“Let’s revise grammar, ___?”' }, answerKey: 'shall we?', solution: { gu: 'Suggestions with Let’s take “shall we?”.', en: 'shall we?' } },
          { number: '5', marks: 3, prompt: { gu: 'Complete conditional: If she had left early, she ___ the bus.', en: 'If she had left early, she ___ (catch) the bus.' }, answerKey: 'would have caught', solution: { gu: 'Type 3 Conditional: had + V3 → would have + V3.', en: 'Type 3.' } },
        ],
      },
    ],
  },
  {
    id: 'mp-e-comp',
    patternCode: 'E',
    patternLabel: { gu: 'E. અર્થગ્રહણ પેપર', en: 'E. Reading Comprehension' },
    subject: 'gujarati',
    standard: 9,
    title: { gu: 'BharatGyanPath મોડેલ પેપર E — ગદ્યાર્થગ્રહણ & સંક્ષેપીકરણ', en: 'BharatGyanPath Model Paper E — Comprehension & Summary' },
    syllabusCoverage: { gu: 'અપઠિત ગદ્યખંડ & સારાંશ લેખન', en: 'Unseen Prose & Précis' },
    totalMarks: 10,
    durationMinutes: 20,
    instructions: [{ gu: 'નીચેનો ફકરો ધ્યાનથી વાંચી પ્રશ્નોના જવાબ આપો અને 1/3 ભાગમાં સારાંશ લખો.', en: 'Read carefully, answer questions, and summarize in 1/3 length.' }],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'અપઠિત ગદ્યખંડ', en: 'Unseen Passage' },
        marks: 10,
        questions: [
          {
            number: '1',
            marks: 5,
            prompt: {
              gu: '“સમય એ જીવનનું સૌથી મૂલ્યવાન ધન છે. ગયેલું ધન પાછું મેળવી શકાય છે, પરંતુ વીતેલો સમય ક્યારેય પાછો આવતો નથી. જે વિદ્યાર્થી સમયનું આયોજન કરે છે, તે પરીક્ષામાં અને જીવનમાં અચૂક સફળ થાય છે.” — પ્રશ્ન: કયું ધન પાછું આવતું નથી? સફળતા માટે શું જરૂરી છે?',
              en: 'Read passage on Time Management and answer: What never returns? What brings success?',
            },
            answerKey: 'વીતેલો સમય · સમયનું આયોજન',
            solution: { gu: 'વીતેલો સમય ક્યારેય પાછો આવતો નથી. સફળતા માટે સમયનું યોગ્ય આયોજન જરૂરી છે.', en: 'Time never returns; planning ensures success.' },
          },
          {
            number: '2',
            marks: 5,
            prompt: { gu: 'ઉપરોક્ત ફકરાને યોગ્ય શીર્ષક આપી 1/3 ભાગમાં સારાંશ લખો.', en: 'Give title and 1/3 summary.' },
            answerKey: 'શીર્ષક: સમયનું મૂલ્ય',
            solution: { gu: 'શીર્ષક: સમયનું મૂલ્ય. સારાંશ: સમય સૌથી અમૂલ્ય છે; વીતેલો સમય પાછો મળતો નથી, તેથી સમયના આયોજનથી જ સફળતા મળે છે.', en: 'Title + crisp 1-sentence précis.' },
          },
        ],
      },
    ],
  },
  {
    id: 'mp-f-writing',
    patternCode: 'F',
    patternLabel: { gu: 'F. લેખન કૌશલ્ય', en: 'F. Writing Skills Paper' },
    subject: 'english',
    standard: 12,
    title: { gu: 'BharatGyanPath મોડેલ પેપર F — Writing Skills (HSC Pattern)', en: 'BharatGyanPath Model Paper F — Writing Skills' },
    syllabusCoverage: { gu: 'Essay, Email & Report Writing', en: 'Essay, Email & Report' },
    totalMarks: 20,
    durationMinutes: 40,
    instructions: [{ gu: 'Follow exact box/paragraph format for full presentation marks.', en: 'Follow official box/header formats.' }],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'Writing Section', en: 'Writing Section' },
        marks: 20,
        questions: [
          { number: '1', marks: 8, prompt: { gu: 'Write an Essay (200 words): “Save Water, Save Future”.', en: 'Essay: Save Water, Save Future.' }, answerKey: 'Intro + Body + Conclusion', solution: { gu: 'Cover: importance of water, causes of wastage, rainwater harvesting, citizen responsibility.', en: 'Balanced 4-paragraph structure.' } },
          { number: '2', marks: 6, prompt: { gu: 'Write an Email to your Principal requesting a science lab upgrade.', en: 'Formal Email to Principal.' }, answerKey: 'Box format + Subject + Body', solution: { gu: 'Include To, From, Date, Subject, polite salutation, reason, and sign-off.', en: 'Keep concise & formal.' } },
          { number: '3', marks: 6, prompt: { gu: 'Write a Report on “Environment Day Celebration” in your school.', en: 'Past-tense event report.' }, answerKey: 'Headline + Place/Date + Past tense', solution: { gu: 'Mention date, chief guest, tree plantation drive, oath, and closing.', en: 'Use Simple Past throughout.' } },
        ],
      },
    ],
  },
  {
    id: 'mp-g-full',
    patternCode: 'G',
    patternLabel: { gu: 'G. ફુલ-લેન્થ મોડેલ', en: 'G. Full-Length Model' },
    subject: 'gujarati',
    standard: 10,
    title: { gu: 'BharatGyanPath મોડેલ પેપર G — સંપૂર્ણ મોડેલ પ્રશ્નપત્ર (SSC બ્લુપ્રિન્ટ)', en: 'BharatGyanPath Model Paper G — Full-Length Blueprint' },
    syllabusCoverage: { gu: 'ગદ્ય + પદ્ય + વ્યાકરણ + અર્થગ્રહણ + લેખન સજ્જતા', en: 'Complete 5-Section Board Blueprint' },
    totalMarks: 80,
    durationMinutes: 180,
    instructions: [
      { gu: 'કુલ 5 વિભાગો (A: ગદ્ય 20, B: પદ્ય 20, C: વ્યાકરણ 16, D: અર્થગ્રહણ 12, E: લેખન 12).', en: '5 structured sections totaling 80 marks.' },
    ],
    disclaimer: DISCLAIMER,
    sections: [
      {
        heading: { gu: 'વિભાગ A–E: સંપૂર્ણ ગુણભાર અને નમૂના પ્રશ્નો', en: 'Sections A–E Blueprint & Key Items' },
        marks: 80,
        questions: [
          { number: 'A', marks: 20, prompt: { gu: 'ગદ્ય વિભાગ (રેસનો ઘોડો, વાયરલ ઇન્ફેક્શન વગેરે): જોડકાં, 1-વાક્ય & વિસ્તૃત ઉત્તર.', en: 'Prose section.' }, answerKey: '20 ગુણ', solution: { gu: 'પાઠ્યપુસ્તકના મુખ્ય પ્રસંગો, પાત્રો અને લેખક પરિચય પરથી તૈયારી કરો.', en: 'Cover authors, genres & themes.' } },
          { number: 'B', marks: 20, prompt: { gu: 'પદ્ય વિભાગ (વૈષ્ણવજન, શીલવંત સાધુને, દીકરો): કાવ્યપંક્તિનો ભાવાર્થ & પ્રશ્નોત્તરી.', en: 'Poetry section.' }, answerKey: '20 ગુણ', solution: { gu: 'કવિનો પરિચય, કાવ્યનો સંદેશ અને અઘરા શબ્દોના અર્થ ખાસ યાદ રાખો.', en: 'Memorize poet names & stanza meanings.' } },
          { number: 'C', marks: 16, prompt: { gu: 'વ્યાકરણ વિભાગ: સંધિ, સમાસ, અલંકાર, છંદ, જોડણી, રૂઢિપ્રયોગ, કહેવત અને વાક્ય રૂપાંતર.', en: 'Grammar section.' }, answerKey: '16 ગુણ', solution: { gu: 'ઉપરના વ્યાકરણ કોર્સમાંના ટેબલ અને શોર્ટ ટ્રિક્સથી 16/16 ગુણ સરળતાથી મેળવો.', en: 'Score full marks using grammar charts.' } },
          { number: 'D', marks: 12, prompt: { gu: 'અર્થગ્રહણ: ગદ્યાર્થગ્રહણ, પદ્યાર્થગ્રહણ અને સંક્ષેપીકરણ.', en: 'Comprehension & précis.' }, answerKey: '12 ગુણ', solution: { gu: 'સંક્ષેપીકરણમાં 1/3 લંબાઈ અને યોગ્ય શીર્ષક ફરજિયાત.', en: 'Title + 1/3 length rule.' } },
          { number: 'E', marks: 12, prompt: { gu: 'લેખન સજ્જતા: નિબંધ (આશરે 200 શબ્દો) + અરજી/અહેવાલ લેખન.', en: 'Essay + letter/report.' }, answerKey: '12 ગુણ', solution: { gu: 'શરૂઆતમાં સુવિચાર અને અંતે સકારાત્મક ઉપસંહારથી પ્રભાવશાળી રજૂઆત.', en: 'Structured formatting.' } },
        ],
      },
    ],
  },
];
