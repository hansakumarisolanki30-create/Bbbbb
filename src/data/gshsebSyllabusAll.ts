import { FULL_SYLLABUS_ROADMAP, SyllabusSubjectEntry } from './gshsebSyllabus';

export const ADDITIONAL_SYLLABUS_ROADMAP: SyllabusSubjectEntry[] = [
  // ============== STD 6–10: GUJARATI, ENGLISH, HINDI, SANSKRIT, COMPUTER ==============
  ...[6, 7, 8, 9, 10].map((std) => ({
    standard: std as 6 | 7 | 8 | 9 | 10,
    stream: 'general' as const,
    subjectId: 'gujarati',
    weightageNote: {
      gu: `GCERT ગુજરાતી (FL) — ગદ્ય, પદ્ય, વ્યાકરણ & લેખન કૌશલ્ય (ધો. ${std})`,
      en: `GCERT Gujarati (FL) — Prose, Poetry, Grammar & Writing (Std ${std})`,
    },
    chapters:
      std === 6
        ? [
            { no: 1, gu: 'રેલવે સ્ટેશન (ચિત્રપાઠ)', en: 'Railway Station (Picture Lesson)' },
            { no: 2, gu: 'હિંદમાતાને સંબોધન', en: 'Hindmatane Sambodhan', imp: true },
            { no: 3, gu: 'દ્વિદલ', en: 'Dvidal', imp: true },
            { no: 4, gu: 'રવિશંકર મહારાજ', en: 'Ravishankar Maharaj', imp: true },
            { no: 5, gu: 'મહેનતની મોસમ', en: 'Mehnatni Mosam', imp: true },
            { no: 6, gu: 'લેખણ ઝાલી નો રહી', en: 'Lekhan Zali No Rahi', imp: true },
            { no: 7, gu: 'પગલે પગલે', en: 'Pagle Pagle' },
            { no: 8, gu: 'બિરબલની યુક્તિ', en: 'Birbalni Yukti' },
            { no: 10, gu: 'આલાલીલા વાંસડિયા', en: 'Alalila Vansadiya', imp: true },
            { no: 12, gu: 'રાવણનું મિથ્યાભિમાન', en: 'Ravannu Mithyabhiman', imp: true },
            { no: 15, gu: 'ગુજરાત મોરી મોરી રે', en: 'Gujarat Mori Mori Re', imp: true },
          ]
        : [
            { no: 1, gu: `ધો. ${std} ગુજરાતી — પદ્ય વિભાગ (પ્રાર્થના અને ભક્તિગીત)`, en: `Std ${std} Gujarati — Poetry Unit 1`, imp: true },
            { no: 2, gu: `ધો. ${std} ગુજરાતી — ગદ્ય વિભાગ (જીવનચરિત્ર / નવલિકા)`, en: `Std ${std} Gujarati — Prose Unit 1`, imp: true },
            { no: 3, gu: 'વ્યાકરણ: સંજ્ઞા, સર્વનામ, વિશેષણ & ક્રિયાપદ', en: 'Grammar: Parts of Speech', imp: true },
            { no: 4, gu: 'વ્યાકરણ: સંધિ, સમાસ, અલંકાર & છંદ', en: 'Grammar: Sandhi, Samas, Alankar & Chhand', imp: true },
            { no: 5, gu: 'લેખન: નિબંધ, પત્રલેખન, અહેવાલ & સારાંશ લેખન', en: 'Writing: Essay, Letter, Report & Precis', imp: true },
          ],
  })),
  ...[6, 7, 8, 9, 10].map((std) => ({
    standard: std as 6 | 7 | 8 | 9 | 10,
    stream: 'general' as const,
    subjectId: 'english',
    weightageNote: {
      gu: `GCERT અંગ્રેજી (SL) — Literature, Grammar & Composition (ધો. ${std})`,
      en: `GCERT English (SL) — Literature, Grammar & Composition (Std ${std})`,
    },
    chapters:
      std === 6
        ? [
            { no: 1, gu: 'Unit 1: Where Were You?', en: 'Where Were You?', imp: true },
            { no: 2, gu: 'Unit 2: Two: Mo-Chho', en: 'Two: Mo-Chho', imp: true },
            { no: 3, gu: 'Unit 3: Fought and Won', en: 'Fought and Won', imp: true },
            { no: 4, gu: 'Unit 4: Will You Wake Up?', en: 'Will You Wake Up?' },
            { no: 5, gu: 'Grammar: Tenses, Articles, Prepositions & Conjunctions', en: 'Grammar: Core Structures', imp: true },
            { no: 6, gu: 'Writing: Paragraph, Picture Description & Letter', en: 'Writing Skills', imp: true },
          ]
        : [
            { no: 1, gu: `Unit 1–3: Prose Comprehension & Vocabulary (Std ${std})`, en: `Units 1–3: Prose & Vocabulary (Std ${std})`, imp: true },
            { no: 2, gu: `Unit 4–6: Poetry Appreciation & Central Idea`, en: `Units 4–6: Poetry Appreciation`, imp: true },
            { no: 3, gu: 'Grammar: Tenses, Active/Passive & Reported Speech', en: 'Grammar: Tenses, Voice & Speech', imp: true },
            { no: 4, gu: 'Grammar: Modals, Clauses, Degrees & Error Correction', en: 'Grammar: Modals, Clauses & Degrees', imp: true },
            { no: 5, gu: 'Writing: Essay, Email, Report, Dialogue & Application', en: 'Writing: Essay, Email, Report & Letter', imp: true },
          ],
  })),
  ...[6, 7, 8, 9, 10].map((std) => ({
    standard: std as 6 | 7 | 8 | 9 | 10,
    stream: 'general' as const,
    subjectId: 'hindi',
    weightageNote: {
      gu: `GCERT હિન્દી (SL) — ગદ્ય, પદ્ય, વ્યાકરણ & નિબંધ (ધો. ${std})`,
      en: `GCERT Hindi (SL) — Prose, Poetry, Grammar & Writing (Std ${std})`,
    },
    chapters: [
      { no: 1, gu: std <= 8 ? 'दयालु शिकारी / आराधना (काव्य & चित्रपाठ)' : 'आराधना / प्रभूजी तुम चंदन हम पानी (काव्य)', en: 'Unit 1: Poetry & Prayer Appreciation', imp: true },
      { no: 2, gu: std <= 8 ? 'अनुठे इंसान / बूढ़ी काकी (गद्य)' : 'बूढ़ी काकी / ईदगाह (प्रेमचंद कहानी)', en: 'Unit 2: Hindi Prose & Story', imp: true },
      { no: 3, gu: 'व्याकरण: संज्ञा, सर्वनाम, विशेषण, क्रिया एवं काल', en: 'Hindi Grammar: Parts of Speech & Tenses', imp: true },
      { no: 4, gu: 'व्याकरण: पर्यायवाची, विलोम, मुहावरे, कहावतें & संधि', en: 'Hindi Grammar: Synonyms, Antonyms, Idioms & Sandhi', imp: true },
      { no: 5, gu: 'लेखन: पत्र-लेखन, निबंध, कहानी & गद्यांश बोधन', en: 'Hindi Writing: Letter, Essay & Comprehension', imp: true },
    ],
  })),
  ...[6, 7, 8, 9, 10].map((std) => ({
    standard: std as 6 | 7 | 8 | 9 | 10,
    stream: 'general' as const,
    subjectId: 'sanskrit',
    weightageNote: {
      gu: `GCERT સંસ્કૃત (SL) — શ્લોક, ગદ્ય-પદ્ય અનુવાદ & વ્યાકરણ (ધો. ${std})`,
      en: `GCERT Sanskrit (SL) — Shlokas, Translation & Grammar (Std ${std})`,
    },
    chapters: [
      { no: 1, gu: 'वन्दना एवं सुभाषितानि (શ્લોક અર્થ & કંઠસ્થ)', en: 'Vandana & Subhashitani (Shlokas)', imp: true },
      { no: 2, gu: std <= 8 ? 'चित्रपदानि एवं आकाशः पतति (ગદ્ય)' : 'संवर्धयामः संस्कृतिम् / यद भविष्यः विनश्यति', en: 'Prose Comprehension & Translation', imp: true },
      { no: 3, gu: 'व्याकरण: नामरूप, सर्वनामरूप एवं धातुरूप (लट्/लृट्/लङ्)', en: 'Grammar: Noun/Pronoun & Verb Conjugations', imp: true },
      { no: 4, gu: 'व्याकरण: सन्धि, समास, कृदन्त एवं अव्यय', en: 'Grammar: Sandhi, Samas & Indeclinables', imp: true },
      { no: 5, gu: 'अनुवाद, निबन्ध & प्रश्न-निर्माण अभ्यास', en: 'Translation & Question Framing Practice', imp: true },
    ],
  })),
  ...[6, 7, 8, 9, 10].map((std) => ({
    standard: std as 6 | 7 | 8 | 9 | 10,
    stream: 'general' as const,
    subjectId: 'computer',
    weightageNote: {
      gu: `GCERT કમ્પ્યુટર પરિચય / ICT — થિયરી & પ્રેક્ટિકલ (ધો. ${std})`,
      en: `GCERT Computer Studies / ICT — Theory & Practical (Std ${std})`,
    },
    chapters: [
      { no: 1, gu: std <= 8 ? 'કમ્પ્યુટરનો પરિચય, હાર્ડવેર & સોફ્ટવેર' : 'કમ્પ્યુટર પરિચય અને મેમરી એકમો', en: 'Introduction to Computers, Hardware & Memory', imp: true },
      { no: 2, gu: std <= 8 ? 'ઓપરેટિંગ સિસ્ટમ (Windows / Ubuntu) & ફાઇલ મેનેજમેન્ટ' : 'ઓપરેટિંગ સિસ્ટમ & Ubuntu Linux', en: 'Operating System & File Management', imp: true },
      { no: 3, gu: 'LibreOffice Writer (Word Processing) & Formatting', en: 'Word Processing (Writer)', imp: true },
      { no: 4, gu: 'LibreOffice Calc (Spreadsheet, Formulas & Charts)', en: 'Spreadsheets & Formulas (Calc)', imp: true },
      { no: 5, gu: std >= 9 ? 'HTML વેબ ડિઝાઇન, C પ્રોગ્રામિંગ & સાયબર સુરક્ષા' : 'ઇન્ટરનેટ, ઈ-મેઇલ & સાયબર સેફ્ટી', en: std >= 9 ? 'HTML, C Programming Basics & Cyber Safety' : 'Internet, Email & Cyber Safety', imp: true },
    ],
  })),

  // ============== STD 7 & 8 SOCIAL SCIENCE, STD 9 MATHS ==============
  {
    standard: 7,
    stream: 'general',
    subjectId: 'social',
    weightageNote: { gu: 'GCERT ધો. 7 — રાજપૂત યુગ, દિલ્હી સલ્તનત, ભૂગોળ & નાગરિક', en: 'GCERT Std 7 — History, Geography & Civics' },
    chapters: [
      { no: 1, gu: 'રાજપૂત યુગ: નવા શાસકો અને રાજ્યો', en: 'Rajput Age: New Rulers & States', imp: true },
      { no: 2, gu: 'દિલ્હી સલ્તનત', en: 'Delhi Sultanate', imp: true },
      { no: 3, gu: 'મુઘલ સામ્રાજ્ય', en: 'Mughal Empire', imp: true },
      { no: 4, gu: 'મધ્યયુગીન સ્થાપત્યો, શહેરો, વેપારીઓ અને કારીગરો', en: 'Medieval Architecture & Trade' },
      { no: 9, gu: 'પૃથ્વીની આંતરિક રચના અને ભૂમિસ્વરૂપો', en: 'Inside Our Earth & Landforms', imp: true },
      { no: 10, gu: 'પર્યાવરણના ઘટકો અને આંતરસંબંધો', en: 'Components of Environment' },
      { no: 14, gu: 'લોકશાહીમાં સમાનતા', en: 'Equality in Democracy', imp: true },
      { no: 15, gu: 'રાજ્ય સરકાર', en: 'State Government', imp: true },
    ],
  },
  {
    standard: 8,
    stream: 'general',
    subjectId: 'social',
    weightageNote: { gu: 'GCERT ધો. 8 & NMMS — આધુનિક ભારત, સંસાધનો & બંધારણ', en: 'GCERT Std 8 & NMMS — Modern History, Resources & Civics' },
    chapters: [
      { no: 1, gu: 'ભારતમાં યુરોપિયનો અને અંગ્રેજી શાસનની સ્થાપના', en: 'Europeans & British Rule in India', imp: true },
      { no: 2, gu: 'ભારતમાં બ્રિટિશ શાસન (1757 થી 1857)', en: 'British Administration (1757–1857)', imp: true },
      { no: 3, gu: 'ભારતનો પ્રથમ સ્વાતંત્ર્ય સંગ્રામ (1857)', en: 'First War of Independence (1857)', imp: true },
      { no: 6, gu: 'સ્વાતંત્ર્ય ચળવળો (1870 થી 1947)', en: 'Freedom Movements (1870–1947)', imp: true },
      { no: 9, gu: 'સંસાધન', en: 'Resources', imp: true },
      { no: 10, gu: 'ખનિજ અને ઊર્જા-સંસાધન', en: 'Mineral & Power Resources', imp: true },
      { no: 14, gu: 'આપણું બંધારણ & સંસદ', en: 'Our Constitution & Parliament', imp: true },
      { no: 17, gu: 'ન્યાયતંત્ર', en: 'The Judiciary', imp: true },
    ],
  },
  {
    standard: 9,
    stream: 'general',
    subjectId: 'maths',
    weightageNote: { gu: 'GSEB ધો. 9 ગણિત — કુલ 12 પ્રકરણ', en: 'GSEB Std 9 Maths — 12 Chapters' },
    chapters: [
      { no: 1, gu: 'સંખ્યા પદ્ધતિ', en: 'Number Systems', imp: true },
      { no: 2, gu: 'બહુપદીઓ', en: 'Polynomials', imp: true },
      { no: 3, gu: 'યામ ભૂમિતિ', en: 'Coordinate Geometry' },
      { no: 4, gu: 'દ્વિચલ સુરેખ સમીકરણો', en: 'Linear Equations in Two Variables', imp: true },
      { no: 6, gu: 'રેખાઓ અને ખૂણાઓ', en: 'Lines and Angles', imp: true },
      { no: 7, gu: 'ત્રિકોણ', en: 'Triangles', imp: true },
      { no: 8, gu: 'ચતુષ્કોણ', en: 'Quadrilaterals', imp: true },
      { no: 9, gu: 'વર્તુળ', en: 'Circles', imp: true },
      { no: 10, gu: 'હેરોનનું સૂત્ર', en: 'Heron’s Formula' },
      { no: 11, gu: 'પૃષ્ઠફળ અને ઘનફળ', en: 'Surface Areas & Volumes', imp: true },
      { no: 12, gu: 'આંકડાશાસ્ત્ર', en: 'Statistics', imp: true },
    ],
  },

  // ============== STD 11 & 12 SCIENCE — ALL REMAINING SUBJECTS ==============
  {
    standard: 11,
    stream: 'science',
    subjectId: 'physics',
    weightageNote: { gu: 'GSHSEB ધો. 11 ભૌતિક વિજ્ઞાન — JEE / NEET / GUJCET બેઝ', en: 'GSHSEB Std 11 Physics' },
    chapters: [
      { no: 1, gu: 'એકમો અને માપન', en: 'Units and Measurements', imp: true },
      { no: 2, gu: 'સુરેખ પથ પર ગતિ', en: 'Motion in a Straight Line', imp: true },
      { no: 3, gu: 'સમતલમાં ગતિ', en: 'Motion in a Plane', imp: true },
      { no: 4, gu: 'ગતિના નિયમો', en: 'Laws of Motion', imp: true },
      { no: 5, gu: 'કાર્ય, ઊર્જા અને પાવર', en: 'Work, Energy and Power', imp: true },
      { no: 7, gu: 'ગુરુત્વાકર્ષણ', en: 'Gravitation', imp: true },
      { no: 11, gu: 'થર્મોડાયનેમિક્સ', en: 'Thermodynamics', imp: true },
      { no: 13, gu: 'દોલનો અને તરંગો', en: 'Oscillations and Waves', imp: true },
    ],
  },
  {
    standard: 11,
    stream: 'science',
    subjectId: 'chemistry',
    weightageNote: { gu: 'GSHSEB ધો. 11 રસાયણ વિજ્ઞાન — Part 1 & 2', en: 'GSHSEB Std 11 Chemistry' },
    chapters: [
      { no: 1, gu: 'રસાયણવિજ્ઞાનની કેટલીક પાયાની સંકલ્પનાઓ (મોલ)', en: 'Basic Concepts of Chemistry (Mole)', imp: true },
      { no: 2, gu: 'પરમાણુનું બંધારણ', en: 'Structure of Atom', imp: true },
      { no: 3, gu: 'તત્વોનું વર્ગીકરણ અને ગુણધર્મોમાં આવર્તિતા', en: 'Classification of Elements & Periodicity', imp: true },
      { no: 4, gu: 'રાસાયણિક બંધન અને આણ્વીય રચના', en: 'Chemical Bonding & Molecular Structure', imp: true },
      { no: 5, gu: 'ઉષ્માગતિશાસ્ત્ર', en: 'Thermodynamics', imp: true },
      { no: 6, gu: 'સંતુલન (Equilibrium)', en: 'Equilibrium', imp: true },
      { no: 8, gu: 'કાર્બનિક રસાયણવિજ્ઞાન: પાયાના સિદ્ધાંતો', en: 'Organic Chemistry: Basic Principles', imp: true },
      { no: 9, gu: 'હાઇડ્રોકાર્બન', en: 'Hydrocarbons', imp: true },
    ],
  },
  {
    standard: 11,
    stream: 'science',
    subjectId: 'biology',
    weightageNote: { gu: 'GSHSEB ધો. 11 જીવવિજ્ઞાન — NEET ફાઉન્ડેશન', en: 'GSHSEB Std 11 Biology' },
    chapters: [
      { no: 1, gu: 'સજીવ વિશ્વ અને જૈવિક વર્ગીકરણ', en: 'Living World & Biological Classification', imp: true },
      { no: 3, gu: 'વનસ્પતિ સૃષ્ટિ અને પ્રાણી સૃષ્ટિ', en: 'Plant & Animal Kingdom', imp: true },
      { no: 8, gu: 'કોષ: જીવનનો એકમ', en: 'Cell: The Unit of Life', imp: true },
      { no: 9, gu: 'જૈવઅણુઓ', en: 'Biomolecules', imp: true },
      { no: 11, gu: 'ઉચ્ચ વનસ્પતિઓમાં પ્રકાશસંશ્લેષણ', en: 'Photosynthesis in Higher Plants', imp: true },
      { no: 14, gu: 'શ્વાસોચ્છ્વાસ અને વાયુઓની આપ-લે', en: 'Breathing & Exchange of Gases', imp: true },
      { no: 15, gu: 'દેહજળ અને પરિવહન', en: 'Body Fluids and Circulation', imp: true },
    ],
  },
  {
    standard: 12,
    stream: 'science',
    subjectId: 'biology',
    weightageNote: { gu: 'HSC 100 ગુણ (50 MCQ + 50 વર્ણનાત્મક) — NEET Base', en: 'HSC Std 12 Biology — 100M' },
    chapters: [
      { no: 1, gu: 'સપુષ્પી વનસ્પતિઓમાં લિંગી પ્રજનન', en: 'Sexual Reproduction in Flowering Plants', imp: true },
      { no: 2, gu: 'માનવ પ્રજનન', en: 'Human Reproduction', imp: true },
      { no: 4, gu: 'આનુવંશિકતા અને ભિન્નતાના સિદ્ધાંતો', en: 'Principles of Inheritance & Variation', imp: true },
      { no: 5, gu: 'આનુવંશિકતાનો આણ્વીય આધાર (DNA/RNA)', en: 'Molecular Basis of Inheritance', imp: true },
      { no: 7, gu: 'માનવ સ્વાસ્થ્ય અને રોગો', en: 'Human Health and Disease', imp: true },
      { no: 9, gu: 'બાયોટેકનોલોજી: સિદ્ધાંતો અને પ્રક્રિયાઓ', en: 'Biotechnology: Principles & Processes', imp: true },
      { no: 11, gu: 'સજીવો અને વસ્તી / નિવસનતંત્ર', en: 'Organisms, Populations & Ecosystem', imp: true },
      { no: 13, gu: 'જૈવવિવિધતા અને સંરક્ષણ', en: 'Biodiversity and Conservation', imp: true },
    ],
  },
  ...[11, 12].map((std) => ({
    standard: std as 11 | 12,
    stream: 'science' as const,
    subjectId: 'sci_maths',
    weightageNote: { gu: `GSHSEB ધો. ${std} ગણિત (Group A) — JEE / GUJCET`, en: `GSHSEB Std ${std} Mathematics` },
    chapters:
      std === 11
        ? [
            { no: 1, gu: 'ગણ (Sets) & સંબંધ અને વિધેયો', en: 'Sets, Relations & Functions', imp: true },
            { no: 3, gu: 'ત્રિકોણમિતીય વિધેયો', en: 'Trigonometric Functions', imp: true },
            { no: 4, gu: 'સંકર સંખ્યાઓ અને દ્વિઘાત સમીકરણો', en: 'Complex Numbers & Quadratics', imp: true },
            { no: 7, gu: 'દ્વિપદી પ્રમેય & શ્રેણી-શ્રેઢી', en: 'Binomial Theorem & Sequences', imp: true },
            { no: 9, gu: 'સુરેખ રેખાઓ & શાંકવો', en: 'Straight Lines & Conic Sections', imp: true },
            { no: 12, gu: 'લક્ષ અને વિકલન', en: 'Limits and Derivatives', imp: true },
          ]
        : [
            { no: 1, gu: 'સંબંધ અને વિધેયો', en: 'Relations and Functions', imp: true },
            { no: 3, gu: 'શ્રેણિક અને નિશ્ચાયક', en: 'Matrices and Determinants', imp: true },
            { no: 5, gu: 'સાતત્ય અને વિકલનીયતા', en: 'Continuity & Differentiability', imp: true },
            { no: 6, gu: 'વિકલિતના ઉપયોગો', en: 'Applications of Derivatives', imp: true },
            { no: 7, gu: 'સંકલન (Integrals)', en: 'Integrals', imp: true },
            { no: 10, gu: 'સદિશ બીજગણિત & 3D ભૂમિતિ', en: 'Vector Algebra & 3D Geometry', imp: true },
            { no: 13, gu: 'સંભાવના', en: 'Probability', imp: true },
          ],
  })),
  ...[11, 12].flatMap((std) => [
    {
      standard: std as 11 | 12,
      stream: 'science' as const,
      subjectId: 'sci_gujarati',
      weightageNote: { gu: `ધો. ${std} સાયન્સ — ગુજરાતી (ફરજિયાત)`, en: `Std ${std} Science — Gujarati (Compulsory)` },
      chapters: [
        { no: 1, gu: 'ગદ્ય & પદ્ય વિભાગ (પાઠ્યપુસ્તક પ્રકરણો)', en: 'Textbook Prose & Poetry Units', imp: true },
        { no: 2, gu: 'વ્યાકરણ: છંદ, અલંકાર, સમાસ, સંધિ & વાક્યશુદ્ધિ', en: 'Grammar: Chhand, Alankar, Samas & Syntax', imp: true },
        { no: 3, gu: 'લેખન: નિબંધ, અરજી, સંક્ષેપીકરણ & અહેવાલ', en: 'Writing: Essay, Application & Precis', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'science' as const,
      subjectId: 'sci_english',
      weightageNote: { gu: `ધો. ${std} સાયન્સ — English (ફરજિયાત)`, en: `Std ${std} Science — English (Compulsory)` },
      chapters: [
        { no: 1, gu: 'Read 1–5: Literature Prose & Supplementary Reader', en: 'Prose & Supplementary Reader', imp: true },
        { no: 2, gu: 'Poetry Comprehension & Figures of Speech', en: 'Poetry & Figures of Speech', imp: true },
        { no: 3, gu: 'Grammar: Functions, Reporting, Voice & Synthesis', en: 'Grammar & Editing', imp: true },
        { no: 4, gu: 'Writing: Essay, Speech, Report, Email & Application', en: 'HSC Writing Skills', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'science' as const,
      subjectId: 'sci_computer',
      weightageNote: { gu: `ધો. ${std} સાયન્સ — કમ્પ્યુટર અભ્યાસ (50 MCQ + Practical)`, en: `Std ${std} Science — Computer Studies` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'મલ્ટિમીડિયા પરિચય & Synfig Animation', en: 'Multimedia & Synfig Animation', imp: true },
              { no: 2, gu: 'ડેટાબેઝ મેનેજમેન્ટ સિસ્ટમ (LibreOffice Base)', en: 'DBMS & SQL Basics (Base)', imp: true },
              { no: 3, gu: 'ક્વેરી, ફોર્મ, રિપોર્ટ & ઉભરતી ટેકનોલોજી', en: 'Queries, Reports & Emerging Tech', imp: true },
            ]
          : [
              { no: 1, gu: 'KompoZer થી HTML ફોર્મ & CSS ડિઝાઇન', en: 'HTML Forms, KompoZer & CSS', imp: true },
              { no: 2, gu: 'JavaScript અને E-Commerce / M-Commerce', en: 'JavaScript & E-Commerce', imp: true },
              { no: 3, gu: 'Java OOP, Arrays, Strings & Exception Handling', en: 'Java OOP & Core Programming', imp: true },
              { no: 4, gu: 'ફાઇલ હેન્ડલિંગ & LaTeX / R-Software', en: 'File Handling, LaTeX & R', imp: true },
            ],
    },
  ]),

  // ============== STD 11 & 12 COMMERCE — ALL SUBJECTS ==============
  {
    standard: 11,
    stream: 'commerce',
    subjectId: 'accounts',
    weightageNote: { gu: 'GSHSEB ધો. 11 નામાનાં મૂળતત્વો — Part 1 & 2', en: 'GSHSEB Std 11 Accountancy' },
    chapters: [
      { no: 1, gu: 'હિસાબી પદ્ધતિ અને તેના પારિભાષિક શબ્દો', en: 'Accounting & Its Terminology', imp: true },
      { no: 4, gu: 'આમનોંધ (Journal)', en: 'Journal Entries', imp: true },
      { no: 7, gu: 'રોકડમેળ (Cash Book) & પેટાનોંધો', en: 'Cash Book & Subsidiary Books', imp: true },
      { no: 9, gu: 'ખાતાવહી — ખતવણી (Ledger Posting)', en: 'Ledger Posting', imp: true },
      { no: 10, gu: 'કાચું સરવૈયું (Trial Balance)', en: 'Trial Balance', imp: true },
      { no: 11, gu: 'બેંક સિલકમેળ (BRS)', en: 'Bank Reconciliation Statement', imp: true },
      { no: 12, gu: 'ઘસારાના હિસાબો & વાર્ષિક હિસાબો', en: 'Depreciation & Final Accounts', imp: true },
    ],
  },
  ...[11, 12].flatMap((std) => [
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'statistics',
      weightageNote: { gu: `GSHSEB ધો. ${std} આંકડાશાસ્ત્ર — 100 ગુણ`, en: `GSHSEB Std ${std} Statistics` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'માહિતીનું એકત્રીકરણ & નિરૂપણ', en: 'Collection & Presentation of Data', imp: true },
              { no: 3, gu: 'મધ્યવર્તી સ્થિતિના માપ (Mean, Median, Mode)', en: 'Measures of Central Tendency', imp: true },
              { no: 4, gu: 'પ્રસારમાન (Dispersion) & વિષમતા', en: 'Dispersion & Skewness', imp: true },
              { no: 6, gu: 'ક્રમચય, સંચય અને દ્વિપદી વિસ્તરણ', en: 'Permutations & Combinations', imp: true },
            ]
          : [
              { no: 1, gu: 'સૂચક આંક (Index Number)', en: 'Index Numbers', imp: true },
              { no: 2, gu: 'સુરેખ સહસંબંધ (Linear Correlation)', en: 'Linear Correlation', imp: true },
              { no: 3, gu: 'સુરેખ નિયતસંબંધ (Linear Regression)', en: 'Linear Regression', imp: true },
              { no: 4, gu: 'સામયિક શ્રેણી (Time Series)', en: 'Time Series', imp: true },
              { no: 5, gu: 'સંભાવના & પ્રામાણ્ય વિતરણ', en: 'Probability & Normal Distribution', imp: true },
              { no: 6, gu: 'લક્ષ અને વિકલન (Limits & Differentiation)', en: 'Limits & Differentiation', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'ba',
      weightageNote: { gu: `GSHSEB ધો. ${std} વાણિજ્ય વ્યવસ્થા (BA/OCM) — 100 ગુણ`, en: `GSHSEB Std ${std} Business Admin (BA/OCM)` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'ધંધાનું સ્વરૂપ, હેતુ અને કાર્યક્ષેત્ર', en: 'Nature, Purpose & Scope of Business', imp: true },
              { no: 2, gu: 'ધંધાકીય સેવાઓ (બેંક, વીમો, વખાર)', en: 'Business Services (Bank, Insurance)', imp: true },
              { no: 5, gu: 'ધંધાકીય વ્યવસ્થાના સ્વરૂપો (ભાગીદારી & કંપની)', en: 'Forms of Business Organisation', imp: true },
              { no: 9, gu: 'આંતરિક & આંતરરાષ્ટ્રીય વેપાર', en: 'Internal & International Trade', imp: true },
            ]
          : [
              { no: 1, gu: 'સંચાલનનું સ્વરૂપ અને મહત્વ', en: 'Nature & Significance of Management', imp: true },
              { no: 2, gu: 'સંચાલનના સિદ્ધાંતો (હેન્રી ફેયોલ & ટેલર)', en: 'Principles of Management', imp: true },
              { no: 3, gu: 'આયોજન, વ્યવસ્થાતંત્ર & કર્મચારી વ્યવસ્થા', en: 'Planning, Organising & Staffing', imp: true },
              { no: 6, gu: 'દોરવણી (Directing) & અંકુશ (Controlling)', en: 'Directing & Controlling', imp: true },
              { no: 8, gu: 'નાણાકીય સંચાલન & નાણાકીય બજાર (SEBI)', en: 'Financial Management & Markets', imp: true },
              { no: 10, gu: 'બજાર પ્રક્રિયા & ગ્રાહક સુરક્ષા', en: 'Marketing & Consumer Protection', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'spcc',
      weightageNote: { gu: `GSHSEB ધો. ${std} SPCC — વાણિજ્ય પત્રવ્યવહાર & સેક્રેટરિયલ પ્રેક્ટિસ`, en: `GSHSEB Std ${std} SP & CC — 100M` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'માહિતી સંચારનો અર્થ અને પદ્ધતિઓ', en: 'Meaning & Methods of Communication', imp: true },
              { no: 2, gu: 'વાણિજ્યિક પત્રોના ભાગ અને દેખાવ', en: 'Parts & Layout of Business Letters', imp: true },
              { no: 3, gu: 'પૂછપરછ, ઓર્ડર અને ફરિયાદના પત્રો', en: 'Inquiry, Order & Complaint Letters', imp: true },
              { no: 4, gu: 'સેક્રેટરીનો અર્થ, પ્રકારો અને લાયકાતો', en: 'Role & Qualifications of a Secretary', imp: true },
              { no: 5, gu: 'કંપનીની સ્થાપના વિધિ & આવેદનપત્ર (MOA)', en: 'Company Formation & Memorandum', imp: true },
            ]
          : [
              { no: 1, gu: 'બેંક સાથે પત્રવ્યવહાર & સરકારી વિભાગો', en: 'Bank & Government Correspondence', imp: true },
              { no: 2, gu: 'ઈ-કોમ્યુનિકેશન અને આંતરવિભાગીય પત્રો', en: 'E-Communication & Inter-departmental Letters', imp: true },
              { no: 3, gu: 'શેર બહાર પાડવાની વિધિ અને શેર ફેરબદલી', en: 'Issue & Transfer of Shares', imp: true },
              { no: 4, gu: 'ડિબેન્ચર અને કંપનીના સંચાલકો (Directors)', en: 'Debentures & Board of Directors', imp: true },
              { no: 5, gu: 'કંપનીની સભાઓ (AGM/EGM) & વિસર્જન', en: 'Company Meetings & Winding Up', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'com_gujarati',
      weightageNote: { gu: `ધો. ${std} કોમર્સ — ગુજરાતી (ફરજિયાત)`, en: `Std ${std} Commerce — Gujarati (Compulsory)` },
      chapters: [
        { no: 1, gu: 'ગદ્ય & પદ્ય વિભાગ (સત્તાવાર પાઠ્યપુસ્તક)', en: 'Textbook Prose & Poetry Units', imp: true },
        { no: 2, gu: 'વ્યાકરણ: સંધિ, સમાસ, અલંકાર, છંદ & રૂઢિપ્રયોગ', en: 'Gujarati Grammar Essentials', imp: true },
        { no: 3, gu: 'લેખન: નિબંધ, પત્ર/અરજી & સંક્ષેપીકરણ', en: 'Writing & Composition', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'com_english',
      weightageNote: { gu: `ધો. ${std} કોમર્સ — English (ફરજિયાત)`, en: `Std ${std} Commerce — English (Compulsory)` },
      chapters: [
        { no: 1, gu: 'Literature Units: Prose & Poetry', en: 'Prose & Poetry Units', imp: true },
        { no: 2, gu: 'Grammar: Functions, Tenses, Voice & Speech', en: 'Grammar & Editing', imp: true },
        { no: 3, gu: 'Writing: Business Email, Application, Report & Essay', en: 'Business & Exam Writing Skills', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'commerce' as const,
      subjectId: 'com_computer',
      weightageNote: { gu: `ધો. ${std} કોમર્સ — કમ્પ્યુટર અભ્યાસ`, en: `Std ${std} Commerce — Computer Studies` },
      chapters: [
        { no: 1, gu: std === 11 ? 'મલ્ટિમીડિયા, Synfig & LibreOffice Base' : 'HTML, KompoZer, CSS & E-Commerce', en: std === 11 ? 'Multimedia & Base DBMS' : 'Web Design & E-Commerce', imp: true },
        { no: 2, gu: std === 11 ? 'SQL ક્વેરી & ફોર્મ્સ' : 'JavaScript & Java OOP', en: std === 11 ? 'SQL Queries & Forms' : 'JavaScript & Java OOP', imp: true },
      ],
    },
  ]),
  {
    standard: 11,
    stream: 'commerce',
    subjectId: 'economics',
    weightageNote: { gu: 'GSHSEB ધો. 11 અર્થશાસ્ત્ર — 100 ગુણ', en: 'GSHSEB Std 11 Economics' },
    chapters: [
      { no: 1, gu: 'અર્થશાસ્ત્ર: વિષય-પ્રવેશ', en: 'Introduction to Economics', imp: true },
      { no: 3, gu: 'માંગ (Demand) & પુરવઠો (Supply)', en: 'Demand and Supply', imp: true },
      { no: 5, gu: 'આવક અને ખર્ચના ખ્યાલો', en: 'Concepts of Cost & Revenue', imp: true },
      { no: 6, gu: 'બજાર (Market Structures)', en: 'Market Structures', imp: true },
      { no: 7, gu: 'ભારતીય અર્થતંત્ર & રાષ્ટ્રીય આવક', en: 'Indian Economy & National Income', imp: true },
      { no: 9, gu: 'બજેટ (Budget)', en: 'Government Budget', imp: true },
    ],
  },

  // ============== STD 11 & 12 ARTS — ALL SUBJECTS (SPLIT SOCIOLOGY & PSYCHOLOGY + PHILOSOPHY) ==============
  {
    standard: 11,
    stream: 'arts',
    subjectId: 'history',
    weightageNote: { gu: 'GSHSEB ધો. 11 ઇતિહાસ — વિશ્વ & પ્રાચીન ભારત', en: 'GSHSEB Std 11 History' },
    chapters: [
      { no: 1, gu: 'પ્રાચીન ભારતનો ઇતિહાસ & સ્ત્રોતો', en: 'Ancient India & Historical Sources', imp: true },
      { no: 2, gu: 'પુનર્જાગરણ અને ભૌગોલિક શોધો', en: 'Renaissance & Geographical Discoveries', imp: true },
      { no: 3, gu: 'અમેરિકન અને ફ્રાન્સની ક્રાંતિ', en: 'American & French Revolutions', imp: true },
      { no: 4, gu: 'ઔદ્યોગિક ક્રાંતિ અને વિશ્વયુદ્ધો', en: 'Industrial Revolution & World Wars', imp: true },
    ],
  },
  {
    standard: 11,
    stream: 'arts',
    subjectId: 'polsci',
    weightageNote: { gu: 'GSHSEB ધો. 11 રાજ્યશાસ્ત્ર — બંધારણ & સિદ્ધાંતો', en: 'GSHSEB Std 11 Political Science' },
    chapters: [
      { no: 1, gu: 'રાજ્યશાસ્ત્રનો અર્થ અને મહત્વ', en: 'Meaning & Scope of Political Science', imp: true },
      { no: 2, gu: 'રાજ્ય, સાર્વભૌમત્વ અને લોકશાહી', en: 'State, Sovereignty & Democracy', imp: true },
      { no: 3, gu: 'હકો, સમાનતા અને ન્યાય', en: 'Rights, Equality & Justice', imp: true },
      { no: 4, gu: 'ભારતીય સંઘરાજ્ય & બંધારણીય સંસ્થાઓ', en: 'Indian Federalism & Institutions', imp: true },
    ],
  },
  ...[11, 12].flatMap((std) => [
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'geography',
      weightageNote: { gu: `GSHSEB ધો. ${std} ભૂગોળ — 100 ગુણ (નકશાપૂર્તિ સહિત)`, en: `GSHSEB Std ${std} Geography` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'ભૂગોળ: એક વિષય તરીકે & પૃથ્વીનો ઉદ્ભવ', en: 'Geography as a Discipline & Earth Origin', imp: true },
              { no: 3, gu: 'ભૂમિસ્વરૂપો, વાતાવરણ & આબોહવા', en: 'Landforms, Atmosphere & Climate', imp: true },
              { no: 5, gu: 'મહાસાગરો & જૈવવિવિધતા', en: 'Oceans & Biodiversity', imp: true },
            ]
          : [
              { no: 1, gu: 'માનવ ભૂગોળ: પરિચય & વસ્તી', en: 'Human Geography & Population', imp: true },
              { no: 3, gu: 'પ્રાથમિક, દ્વિતીયક & તૃતીયક પ્રવૃત્તિઓ', en: 'Primary, Secondary & Tertiary Activities', imp: true },
              { no: 5, gu: 'પરિવહન, સંદેશાવ્યવહાર & આંતરરાષ્ટ્રીય વ્યાપાર', en: 'Transport, Communication & Trade', imp: true },
              { no: 7, gu: 'ભારતના કુદરતી સંસાધનો & નકશા અભ્યાસ', en: 'Indian Resources & Map Study', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'sociology',
      weightageNote: { gu: `GSHSEB ધો. ${std} સમાજશાસ્ત્ર — 100 ગુણ`, en: `GSHSEB Std ${std} Sociology` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'સમાજશાસ્ત્રનો પરિચય & પાયાની સંકલ્પનાઓ', en: 'Introduction to Sociology & Concepts', imp: true },
              { no: 2, gu: 'સામાજિક સંસ્થાઓ અને સામાજિકીકરણ', en: 'Social Institutions & Socialisation', imp: true },
              { no: 3, gu: 'સંસ્કૃતિ અને સામાજિક પરિવર્તન', en: 'Culture & Social Change', imp: true },
            ]
          : [
              { no: 1, gu: 'ભારતનું વસ્તીવૈવિધ્ય અને રાષ્ટ્રીય એકતા', en: 'Demographic Diversity & Unity', imp: true },
              { no: 2, gu: 'ભારતીય સંસ્કૃતિ અને સમુદાય', en: 'Indian Culture & Community', imp: true },
              { no: 3, gu: 'અનુસૂચિત જાતિ, જનજાતિ અને અન્ય પછાત વર્ગો', en: 'SC, ST & OBC in India', imp: true },
              { no: 4, gu: 'મહિલા સશક્તિકરણ અને સામાજિક આંદોલનો', en: 'Women Empowerment & Social Movements', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'psychology',
      weightageNote: { gu: `GSHSEB ધો. ${std} મનોવિજ્ઞાન — 100 ગુણ`, en: `GSHSEB Std ${std} Psychology` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'મનોવિજ્ઞાન: એક વિજ્ઞાન & અભ્યાસ પદ્ધતિઓ', en: 'Psychology as a Science & Methods', imp: true },
              { no: 2, gu: 'માનવ વિકાસ, પ્રત્યક્ષીકરણ & સ્મૃતિ', en: 'Development, Perception & Memory', imp: true },
              { no: 3, gu: 'પ્રેરણા, આવેગ અને વ્યક્તિત્વ', en: 'Motivation, Emotion & Personality', imp: true },
            ]
          : [
              { no: 1, gu: 'સંવેદન, ધ્યાન અને પ્રત્યક્ષીકરણ', en: 'Sensation, Attention & Perception', imp: true },
              { no: 2, gu: 'શીખવાની ક્રિયા (Learning)', en: 'Learning Theories', imp: true },
              { no: 3, gu: 'બુદ્ધિ (Intelligence) & IQ માપન', en: 'Intelligence & IQ Measurement', imp: true },
              { no: 4, gu: 'મનોવલણ અને પૂર્વગ્રહ', en: 'Attitude & Prejudice', imp: true },
              { no: 5, gu: 'મનોભાર (Stress) અને સ્વાસ્થ્ય / મનોવિકૃતિઓ', en: 'Stress, Health & Disorders', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'philosophy',
      weightageNote: { gu: `GSHSEB ધો. ${std} તત્વજ્ઞાન — તર્કશાસ્ત્ર & ભારતીય દર્શન`, en: `GSHSEB Std ${std} Philosophy & Logic` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'તત્વજ્ઞાન અને તર્કશાસ્ત્રનો પરિચય', en: 'Introduction to Philosophy & Logic', imp: true },
              { no: 2, gu: 'વિધાન, દલીલ & નિરૂપાધિક સંવિધાન', en: 'Propositions, Arguments & Syllogism', imp: true },
              { no: 3, gu: 'ભારતીય દર્શન (વેદાંત, બૌદ્ધ, જૈન)', en: 'Indian Philosophy (Vedanta, Buddhist, Jain)', imp: true },
            ]
          : [
              { no: 1, gu: 'વિધાનનું સ્વરૂપ અને પ્રકારો (સત્યતાકોષ્ટક)', en: 'Truth Tables & Symbolic Logic', imp: true },
              { no: 2, gu: 'દલીલનું પ્રામાણ્ય અને અનુમાનના નિયમો', en: 'Validity of Arguments & Inference Rules', imp: true },
              { no: 3, gu: 'ભારતીય દર્શનમાં નીતિશાસ્ત્ર & ધર્મ', en: 'Ethics & Indian Philosophical Systems', imp: true },
              { no: 4, gu: 'શ્રીમદ્ ભગવદ્ગીતા & ગાંધીદર્શન', en: 'Bhagavad Gita & Gandhian Philosophy', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'arts_economics',
      weightageNote: { gu: `GSHSEB ધો. ${std} આર્ટ્સ — અર્થશાસ્ત્ર`, en: `GSHSEB Std ${std} Arts — Economics` },
      chapters:
        std === 11
          ? [
              { no: 1, gu: 'અર્થશાસ્ત્રનો પરિચય, માંગ & પુરવઠો', en: 'Intro, Demand & Supply', imp: true },
              { no: 2, gu: 'બજાર, રાષ્ટ્રીય આવક & બજેટ', en: 'Markets, National Income & Budget', imp: true },
            ]
          : [
              { no: 1, gu: 'નાણું, ફુગાવો & બેંકિંગ નીતિ', en: 'Money, Inflation & Monetary Policy', imp: true },
              { no: 2, gu: 'ગરીબી, બેરોજગારી, વસ્તી & કૃષિ', en: 'Poverty, Unemployment & Agriculture', imp: true },
            ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'arts_gujarati',
      weightageNote: { gu: `ધો. ${std} આર્ટ્સ — ગુજરાતી (ફરજિયાત)`, en: `Std ${std} Arts — Gujarati (Compulsory)` },
      chapters: [
        { no: 1, gu: 'ગદ્ય & પદ્ય વિભાગ (સત્તાવાર પાઠ્યપુસ્તક)', en: 'Textbook Prose & Poetry', imp: true },
        { no: 2, gu: 'વ્યાકરણ: છંદ, અલંકાર, સમાસ & જોડણીશુદ્ધિ', en: 'Grammar & Usage', imp: true },
        { no: 3, gu: 'લેખન કૌશલ્ય: નિબંધ, પત્ર & સંક્ષેપીકરણ', en: 'Writing Skills', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'arts_english',
      weightageNote: { gu: `ધો. ${std} આર્ટ્સ — English (ફરજિયાત)`, en: `Std ${std} Arts — English (Compulsory)` },
      chapters: [
        { no: 1, gu: 'Prose & Poetry Literature Units', en: 'Prose & Poetry Units', imp: true },
        { no: 2, gu: 'Grammar: Functions, Tenses & Transformation', en: 'Grammar & Editing', imp: true },
        { no: 3, gu: 'Writing: Essay, Email, Report & Application', en: 'Writing Skills', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'arts_sanskrit',
      weightageNote: { gu: `ધો. ${std} આર્ટ્સ — સંસ્કૃત (વૈકલ્પિક)`, en: `Std ${std} Arts — Sanskrit (Elective)` },
      chapters: [
        { no: 1, gu: 'વેદમૃતમ્ & સુભાષિત રત્નો', en: 'Vedic Hymns & Subhashitas', imp: true },
        { no: 2, gu: 'સંસ્કૃત સાહિત્યનો ઇતિહાસ (કાલિદાસ, ભાસ, બાણભટ્ટ)', en: 'History of Sanskrit Literature', imp: true },
        { no: 3, gu: 'છંદ, અલંકાર, ન્યાય & અનુવાદ', en: 'Metre, Alankar, Nyaya & Translation', imp: true },
      ],
    },
    {
      standard: std as 11 | 12,
      stream: 'arts' as const,
      subjectId: 'arts_hindi',
      weightageNote: { gu: `ધો. ${std} આર્ટ્સ — હિન્દી (વૈકલ્પિક)`, en: `Std ${std} Arts — Hindi (Elective)` },
      chapters: [
        { no: 1, gu: 'गद्य एवं पद्य साहित्य परिचय', en: 'Hindi Prose & Poetry Literature', imp: true },
        { no: 2, gu: 'व्याकरण: रस, छंद, अलंकार & मुहावरे', en: 'Grammar: Ras, Chhand, Alankar & Idioms', imp: true },
        { no: 3, gu: 'निबंध, पत्र & प्रयोजनमूलक हिंदी', en: 'Essay, Letter & Functional Hindi', imp: true },
      ],
    },
  ]),
];

export const COMPLETE_SYLLABUS_ROADMAP: SyllabusSubjectEntry[] = [
  ...FULL_SYLLABUS_ROADMAP,
  ...ADDITIONAL_SYLLABUS_ROADMAP,
];
