import { BoardChapter, BoardExamPaper } from '../types/gshseb';

export const STD_11_12_CHAPTERS: BoardChapter[] = [
  // ===================== STD 11 SCIENCE =====================
  {
    id: 'std11-sci-phy-1',
    slug: 'std11-physics-laws-of-motion',
    standard: 11,
    stream: 'science',
    subjectId: 'physics',
    chapterNo: 4,
    title: { gu: 'ગતિના નિયમો (Laws of Motion)', en: 'Laws of Motion' },
    quickBrief: {
      gu: 'ન્યૂટનના ગતિના ત્રણ નિયમો, વેગમાન સંરક્ષણનો નિયમ (p = mv), આઘાત (Impulse) અને ઘર્ષણબળ (f = μN) એ Std 11 Science અને JEE/NEET/GUJCET નો મુખ્ય આધાર છે.',
      en: 'Newton’s three laws of motion, conservation of linear momentum (p = mv), impulse, and friction (f = μN) form the backbone of Class 11 Physics, JEE, NEET, and GUJCET.',
    },
    keyConcepts: [
      { term: { gu: 'પ્રથમ નિયમ (જડત્વ)', en: 'First Law (Inertia)' }, detail: { gu: 'બાહ્ય બળની ગેરહાજરીમાં પદાર્થ સ્થિર કે અચળ વેગથી ગતિ ચાલુ રાખે છે.', en: 'Defines inertia and force qualitatively.' } },
      { term: { gu: 'દ્વિતીય નિયમ', en: 'Second Law' }, detail: { gu: 'F = dp/dt = ma (SI એકમ: ન્યૂટન N = kg·m/s²).', en: 'F = ma; rate of change of momentum equals net force.' } },
      { term: { gu: 'આઘાત (Impulse)', en: 'Impulse (J)' }, detail: { gu: 'J = F × Δt = Δp (વેગમાનમાં ફેરફાર).', en: 'J = F·Δt = Δp.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'રેખીય વેગમાન સંરક્ષણ', en: 'Conservation of Linear Momentum' },
        body: { gu: 'જો તંત્ર પર લાગતું પરિણામી બાહ્ય બળ શૂન્ય હોય, તો તંત્રનું કુલ રેખીય વેગમાન અચળ રહે છે: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.', en: 'If net external force is zero, total linear momentum remains conserved.' },
      },
    ],
    impPoints: [
      { gu: 'ક્રિયા અને પ્રતિક્રિયા બળ હંમેશાં બે અલગ પદાર્થો પર લાગે છે — તેથી તેઓ એકબીજાને રદ કરતા નથી.', en: 'Action and reaction act on two different bodies, so they never cancel.' },
      { gu: 'સ્થિત ઘર્ષણબળ: f_s ≤ μ_s N; ગતિક ઘર્ષણબળ: f_k = μ_k N (μ_s > μ_k).', en: 'Static friction ≤ μ_s N; kinetic friction = μ_k N (typically μ_s > μ_k).' },
    ],
    mcqs: [
      {
        id: 'std11-phy-q1',
        question: { gu: '2 kg દળના પદાર્થમાં 5 m/s² નો પ્રવેગ ઉત્પન્ન કરવા કેટલું બળ જોઈએ?', en: 'What net force accelerates a 2 kg body at 5 m/s²?' },
        options: [
          { gu: '2.5 N', en: '2.5 N' },
          { gu: '7 N', en: '7 N' },
          { gu: '10 N', en: '10 N' },
          { gu: '20 N', en: '20 N' },
        ],
        correctIndex: 2,
        explanation: { gu: 'F = m × a = 2 × 5 = 10 N.', en: 'Using Newton’s second law: F = ma = 2 × 5 = 10 N.' },
        pyqTag: 'Std 11 & GUJCET Base',
      },
    ],
    theoryQuestions: [
      {
        id: 'std11-phy-t1',
        marks: 3,
        question: { gu: 'ન્યૂટનનો દ્વિતીય નિયમ લખી F = ma સૂત્ર તારવો.', en: 'State Newton’s second law and derive F = ma.' },
        answer: { gu: 'પદાર્થના વેગમાનના ફેરફારનો સમય દર લાગુ પાડેલ પરિણામી બાહ્ય બળના સમપ્રમાણમાં હોય છે.\nF ∝ dp/dt = d(mv)/dt.\nજો દળ m અચળ હોય તો F = k·m(dv/dt) = k·ma. SI એકમમાં k = 1, તેથી F = ma.', en: 'F ∝ dp/dt. For constant mass m, F = k·m(dv/dt) = k·ma. In SI units k = 1, hence F = ma.' },
      },
    ],
    themeNotes: [
      { id: 'std11-phy-tn1', theme: 'formula', title: { gu: 'બળ & ઘર્ષણ સૂત્ર બેંક', en: 'Force & Friction Bank' }, highlight: 'F = ma · f = μN', body: { gu: 'આઘાત J = Δp | ઢળતા સમતલ પર મહત્તમ સ્થિર ઘર્ષણ કોણ: tan θ = μ_s.', en: 'Impulse J = Δp | Angle of repose: tan θ = μ_s.' } },
    ],
    readMinutes: 5,
    isImp: true,
  },
  {
    id: 'std11-sci-chem-1',
    slug: 'std11-chemistry-some-basic-concepts',
    standard: 11,
    stream: 'science',
    subjectId: 'chemistry',
    chapterNo: 1,
    title: { gu: 'રસાયણવિજ્ઞાનની કેટલીક પાયાની સંકલ્પનાઓ (Mole Concept)', en: 'Mole Concept & Stoichiometry' },
    quickBrief: {
      gu: '1 મોલ = 6.022 × 10²³ કણો (એવોગેડ્રો અંક N_A). મોલારીટી (M), મોલાલિટી (m) અને સીમિત પ્રક્રિયક (Limiting Reagent) રસાયણવિજ્ઞાનના બધા દાખલાઓનો પાયો છે.',
      en: '1 mole = 6.022 × 10²³ entities (Avogadro’s number N_A). Molarity, molality, and limiting reagent are fundamental to all chemistry calculations.',
    },
    keyConcepts: [
      { term: { gu: 'મોલ સંખ્યા (n)', en: 'Number of Moles' }, detail: { gu: 'n = દળ (g) / મોલર દળ (g/mol).', en: 'n = Given mass / Molar mass.' } },
      { term: { gu: 'મોલારીટી (M)', en: 'Molarity (M)' }, detail: { gu: '1 લિટર દ્રાવણમાં દ્રાવ્યના મોલ (તાપમાન આધારિત).', en: 'Moles of solute per litre of solution (temp dependent).' } },
      { term: { gu: 'મોલાલિટી (m)', en: 'Molality (m)' }, detail: { gu: '1 kg દ્રાવકમાં દ્રાવ્યના મોલ (તાપમાનથી સ્વતંત્ર).', en: 'Moles of solute per kg of solvent (temp independent).' } },
    ],
    theorySections: [
      {
        heading: { gu: 'STP પર વાયુનું કદ', en: 'Molar Volume at STP' },
        body: { gu: 'પ્રમાણભૂત તાપમાન અને દબાણ (STP) એ કોઈપણ આદર્શ વાયુના 1 મોલનું કદ 22.4 L હોય છે.', en: 'At STP (0°C, 1 atm), 1 mole of any ideal gas occupies 22.4 L.' },
      },
    ],
    impPoints: [
      { gu: 'મોલાલિટી (m) અને મોલ-અંશ (x) તાપમાન બદલાતા બદલાતા નથી — GUJCET/NEET IMP!', en: 'Molality and mole fraction are independent of temperature.' },
    ],
    mcqs: [
      {
        id: 'std11-chem-q1',
        question: { gu: '36 g પાણી (H₂O) માં કેટલા મોલ પાણી હોય? (મોલર દળ = 18 g/mol)', en: 'How many moles are present in 36 g of H₂O?' },
        options: [{ gu: '1 મોલ', en: '1 mole' }, { gu: '2 મોલ', en: '2 moles' }, { gu: '3 મોલ', en: '3 moles' }, { gu: '18 મોલ', en: '18 moles' }],
        correctIndex: 1,
        explanation: { gu: 'n = 36 / 18 = 2 મોલ.', en: 'n = Mass / Molar mass = 36 / 18 = 2 moles.' },
        pyqTag: 'Std 11 IMP',
      },
    ],
    theoryQuestions: [
      {
        id: 'std11-chem-t1',
        marks: 2,
        question: { gu: 'મોલારીટી અને મોલાલિટી વચ્ચે કયો સાંદ્રતા એકમ તાપમાનથી સ્વતંત્ર છે? શા માટે?', en: 'Between molarity and molality, which is independent of temperature and why?' },
        answer: { gu: 'મોલાલિટી (m) તાપમાનથી સ્વતંત્ર છે કારણ કે તેમાં દળ (kg) વપરાય છે જે તાપમાન સાથે બદલાતું નથી; જ્યારે મોલારીટીમાં કદ (L) વપરાય છે.', en: 'Molality depends only on mass (unchanged with temperature), whereas molarity depends on volume (changes with temperature).' },
      },
    ],
    themeNotes: [
      { id: 'std11-chem-tn1', theme: 'formula', title: { gu: 'મોલ શોર્ટકટ', en: 'Mole Shortcut' }, highlight: 'N_A = 6.022 × 10²³', body: { gu: 'n = m/M = N/N_A = V(STP)/22.4 L.', en: 'n = m/M = N/N_A = V(STP)/22.4 L.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 11 COMMERCE =====================
  {
    id: 'std11-com-acc-1',
    slug: 'std11-commerce-accounting-equations-journal',
    standard: 11,
    stream: 'commerce',
    subjectId: 'accounts',
    chapterNo: 1,
    title: { gu: 'નામાની પારિભાષિક સમજ અને આમનોંધના નિયમો', en: 'Accounting Terms & Rules of Debit/Credit' },
    quickBrief: {
      gu: 'હિસાબી સમીકરણ A = C + L (મિલકતો = મૂડી + દેવા). ઉધાર-જમાના ત્રણ સુવર્ણ નિયમો (Golden Rules of Accounting) સમગ્ર Commerce નું મૂળ છે.',
      en: 'Accounting Equation: Assets = Capital + Liabilities (A = C + L). The 3 Golden Rules of Personal, Real, and Nominal accounts govern all journal entries.',
    },
    keyConcepts: [
      { term: { gu: 'વ્યક્તિ ખાતાનો નિયમ', en: 'Personal Account' }, detail: { gu: 'લેનાર ખાતે ઉધાર, આપનાર ખાતે જમા.', en: 'Debit the receiver, Credit the giver.' } },
      { term: { gu: 'માલ-મિલકત ખાતાનો નિયમ', en: 'Real Account' }, detail: { gu: 'આવે તે ઉધાર, જાય તે જમા.', en: 'Debit what comes in, Credit what goes out.' } },
      { term: { gu: 'ઊપજ-ખર્ચ ખાતાનો નિયમ', en: 'Nominal Account' }, detail: { gu: 'ખર્ચ કે નુકસાન ઉધાર, આવક કે લાભ જમા.', en: 'Debit expenses & losses, Credit incomes & gains.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'મૂળભૂત હિસાબી સમીકરણ', en: 'Fundamental Accounting Equation' },
        body: { gu: 'ધંધાના દરેક આર્થિક વ્યવહારની બેવડી અસર પડે છે: મિલકતો (Assets) = મૂડી (Capital) + દેવા (Liabilities).', en: 'Every transaction has a dual effect keeping A = C + L always balanced.' },
      },
    ],
    impPoints: [
      { gu: 'ધંધાના માલિક દ્વારા ધંધામાં લાવેલી રકમ = મૂડી (Capital); અંગત વપરાશ માટે ઉપાડેલ = ઉપાડ (Drawings).', en: 'Owner’s investment is Capital; personal withdrawal is Drawings.' },
    ],
    mcqs: [
      {
        id: 'std11-acc-q1',
        question: { gu: '“આવે તે ઉધાર, જાય તે જમા” એ કયા ખાતાનો નિયમ છે?', en: '“Debit what comes in, Credit what goes out” applies to which account?' },
        options: [{ gu: 'વ્યક્તિ ખાતું', en: 'Personal Account' }, { gu: 'માલ-મિલકત ખાતું', en: 'Real Account' }, { gu: 'ઊપજ-ખર્ચ ખાતું', en: 'Nominal Account' }, { gu: 'કાચું સરવૈયું', en: 'Trial Balance' }],
        correctIndex: 1,
        explanation: { gu: 'રોકડ, ફર્નિચર, માલ જેવી મિલકતો માટે માલ-મિલકત ખાતાનો નિયમ લાગે છે.', en: 'Real Account rule covers tangible/intangible assets.' },
        pyqTag: 'Std 11 Commerce Base',
      },
    ],
    theoryQuestions: [
      {
        id: 'std11-acc-t1',
        marks: 3,
        question: { gu: 'ઉધાર-જમાના ત્રણેય નિયમો ઉદાહરણ સહિત લખો.', en: 'State the three golden rules of accounting with one example each.' },
        answer: { gu: '1) વ્યક્તિ ખાતું: લેનાર ઉધાર, આપનાર જમા (દા.ત. રામ ખાતું).\n2) માલ-મિલકત ખાતું: આવે તે ઉધાર, જાય તે જમા (દા.ત. રોકડ, મશીનરી).\n3) ઊપજ-ખર્ચ ખાતું: ખર્ચ/નુકસાન ઉધાર, આવક/લાભ જમા (દા.ત. પગાર, ભાડું).', en: 'Personal (Debit receiver, Credit giver — Ram A/c); Real (Debit what comes in, Credit what goes out — Cash); Nominal (Debit expenses/losses, Credit incomes/gains — Salary).' },
      },
    ],
    themeNotes: [
      { id: 'std11-acc-tn1', theme: 'formula', title: { gu: 'હિસાબી સમીકરણ', en: 'Accounting Equation' }, highlight: 'A = C + L', body: { gu: 'મિલકતો (₹1,00,000) = મૂડી (₹70,000) + દેવા (₹30,000).', en: 'Assets always equal Capital plus Liabilities.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 11 ARTS =====================
  {
    id: 'std11-arts-his-1',
    slug: 'std11-arts-indian-national-movement',
    standard: 11,
    stream: 'arts',
    subjectId: 'history',
    chapterNo: 10,
    title: { gu: '1857 નો સ્વાતંત્ર્ય સંગ્રામ અને તેના પરિણામો', en: 'Revolt of 1857 — Causes & Consequences' },
    quickBrief: {
      gu: '10 મે 1857ના રોજ મેરઠથી શરૂ થયેલા સંગ્રામમાં મંગલ પાંડે, રાણી લક્ષ્મીબાઈ, તાત્યા ટોપે અને કુંવરસિંહે મહત્વની ભૂમિકા ભજવી. પરિણામે ભારતનું શાસન કંપની પાસેથી બ્રિટિશ તાજ (Crown) હસ્તક ગયું.',
      en: 'Beginning on 10 May 1857 at Meerut, the revolt led to the Government of India Act 1858, ending East India Company rule in India.',
    },
    keyConcepts: [
      { term: { gu: 'તાત્કાલિક કારણ', en: 'Immediate Cause' }, detail: { gu: 'એનફિલ્ડ રાઇફલના ચરબીવાળા કારતૂસ (ગાય અને ડુક્કરની ચરબી).', en: 'Greased cartridges of the new Enfield rifle.' } },
      { term: { gu: '1858 નો કાયદો', en: 'Act of 1858' }, detail: { gu: 'ઈસ્ટ ઇન્ડિયા કંપનીનું શાસન પૂરું; ભારત બ્રિટિશ રાણી હસ્તક.', en: 'Power transferred from Company to British Crown; Viceroy post created.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'ગુજરાતમાં સંગ્રામની અસર', en: 'Impact in Gujarat' },
        body: { gu: 'પંચમહાલ, ખેડા, દાહોદ અને અમદાવાદ વિસ્તારોમાં પણ બ્રિટિશ શાસન વિરુદ્ધ બળવા થયા; તાત્યા ટોપે ગુજરાતમાં આવ્યા હતા.', en: 'Key uprisings occurred in Panchmahal, Kheda, Dahod, and Vadodara regions.' },
      },
    ],
    impPoints: [
      { gu: 'ભારતના પ્રથમ વાઈસરોય લોર્ડ કેનિંગ બન્યા (1858).', en: 'Lord Canning became the first Viceroy of India in 1858.' },
    ],
    mcqs: [
      {
        id: 'std11-his-q1',
        question: { gu: '1857 નો સ્વાતંત્ર્ય સંગ્રામ કયા સ્થળેથી 10 મે 1857 ના રોજ શરૂ થયો હતો?', en: 'From which city did the Revolt of 1857 begin on 10 May 1857?' },
        options: [{ gu: 'દિલ્હી', en: 'Delhi' }, { gu: 'મેરઠ', en: 'Meerut' }, { gu: 'ઝાંસી', en: 'Jhansi' }, { gu: 'કાનપુર', en: 'Kanpur' }],
        correctIndex: 1,
        explanation: { gu: '10 મે 1857ના રોજ મેરઠ છાવણીના સૈનિકોએ બળવો કરી દિલ્હી તરફ કૂચ કરી હતી.', en: 'Sepoys revolted at Meerut cantonment on 10 May 1857.' },
        pyqTag: 'Std 11 Arts Model',
      },
    ],
    theoryQuestions: [
      {
        id: 'std11-his-t1',
        marks: 4,
        question: { gu: '1857 ના સંગ્રામના મુખ્ય પરિણામો જણાવો.', en: 'Describe the major consequences of the Revolt of 1857.' },
        answer: { gu: 'ઈસ્ટ ઇન્ડિયા કંપનીનું શાસન સમાપ્ત થયું, બ્રિટિશ તાજનું સીધું શાસન આવ્યું, ગવર્નર જનરલનું પદ વાઈસરોય બન્યું, લશ્કરનું પુનર્ગઠન થયું અને દેશી રાજ્યોને ખાલસા કરવાની નીતિ બંધ કરાઈ.', en: 'End of Company rule, direct British Crown governance, creation of Viceroy post, reorganisation of army, and end of Doctrine of Lapse.' },
      },
    ],
    themeNotes: [
      { id: 'std11-his-tn1', theme: 'timeline', title: { gu: '1857 સંગ્રામની ટાઇમલાઇન', en: '1857 Revolt Timeline' }, body: { gu: '29 માર્ચ: મંગલ પાંડે (બેરકપુર) · 10 મે: મેરઠ · 1858: ભારત સરકાર કાયદો.', en: '29 Mar: Barrackpore · 10 May: Meerut · 1858: GoI Act.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 12 SCIENCE (HSC BOARD) =====================
  {
    id: 'std12-sci-phy-1',
    slug: 'std12-physics-electric-charges-and-fields',
    standard: 12,
    stream: 'science',
    subjectId: 'physics',
    chapterNo: 1,
    title: { gu: 'વિદ્યુતભારો અને ક્ષેત્રો (Electrostatics & Gauss Law)', en: 'Electric Charges, Coulomb’s Law & Gauss’s Law' },
    quickBrief: {
      gu: 'GSHSEB ધો. 12 Science બોર્ડ માટે ઉચ્ચ ભારાંક ધરાવતું પ્રકરણ: કુલંબનો નિયમ, વિદ્યુતક્ષેત્ર (E = F/q), વિદ્યુત ડાયપોલ (p = q·2a) અને ગાઉસનો નિયમ (Φ = q/ε₀).',
      en: 'High-weightage HSC Board Physics chapter covering Coulomb’s Law, Electric Field, Dipole, Flux, and Gauss’s Law with applications.',
    },
    keyConcepts: [
      { term: { gu: 'કુલંબનો નિયમ', en: 'Coulomb’s Law' }, detail: { gu: 'F = k·|q₁q₂|/r², જ્યાં k = 9 × 10⁹ N·m²/C².', en: 'F = (1/4πε₀) · |q₁q₂|/r².' } },
      { term: { gu: 'ગાઉસનો નિયમ', en: 'Gauss’s Law' }, detail: { gu: 'Φ = ∮ E·dA = q_in / ε₀ (ε₀ = 8.854 × 10⁻¹² C²/N·m²).', en: 'Total electric flux through a closed surface equals q_enclosed / ε₀.' } },
      { term: { gu: 'ડાયપોલ ચાકમાત્રા', en: 'Electric Dipole Moment' }, detail: { gu: 'p = q × 2a (એકમ: C·m; દિશા −q થી +q).', en: 'p = q × 2a; SI unit C·m, directed from −q to +q.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'બોર્ડ માટે 3 મુખ્ય ગાઉસના ઉપયોગો', en: '3 Must-Do Gauss Law Applications' },
        body: { gu: 'Part B માં 3 અથવા 4 માર્ક્સના થીયરી પ્રશ્નમાં નીચેનામાંથી એક નિયમિત પૂછાય છે.', en: 'One of these derivations routinely appears for 3–4 marks in HSC Part B.' },
        bullets: [
          { gu: 'અનંત લંબાઈના સુરેખ વિદ્યુતભારિત તારનું વિદ્યુતક્ષેત્ર: E = λ / (2πε₀r)', en: 'Infinite straight wire: E = λ / (2πε₀r)' },
          { gu: 'અનંત સમતલ આવરણનું વિદ્યુતક્ષેત્ર: E = σ / (2ε₀)', en: 'Infinite plane sheet: E = σ / (2ε₀)' },
          { gu: 'પાતળા ગોળાકાર કવચની બહાર E = kq/r² અને અંદર E = 0.', en: 'Thin spherical shell: E = kq/r² outside, E = 0 inside.' },
        ],
      },
    ],
    impPoints: [
      { gu: 'બે વિદ્યુતક્ષેત્ર રેખાઓ ક્યારેય એકબીજાને છેદતી નથી — GSEB 2 માર્ક્સનું વારંવાર પૂછાતું કારણ!', en: 'Two electric field lines never intersect (classic 2-mark board question).' },
      { gu: 'વિદ્યુત ડાયપોલ પર સમાન વિદ્યુતક્ષેત્રમાં લાગતું ટોર્ક τ = pE sinθ (મહત્તમ θ = 90° એ).', en: 'Torque on dipole in uniform field: τ = pE sinθ (max at 90°).' },
    ],
    mcqs: [
      {
        id: 'std12-phy-q1',
        question: { gu: 'વિદ્યુત ફ્લક્સ (Electric Flux) નો SI એકમ કયો છે?', en: 'What is the SI unit of electric flux?' },
        options: [{ gu: 'N·m/C', en: 'N·m/C' }, { gu: 'N·m²/C', en: 'N·m²/C' }, { gu: 'N/C²', en: 'N/C²' }, { gu: 'C/m²', en: 'C/m²' }],
        correctIndex: 1,
        explanation: { gu: 'Φ = E × A = (N/C) × m² = N·m²/C (અથવા V·m).', en: 'Φ = E·A = (N/C)·m² = N·m²/C (or Volt·metre).' },
        pyqTag: 'GSHSEB HSC 2024 Pattern',
      },
      {
        id: 'std12-phy-q2',
        question: { gu: 'પાતળા સમાન રીતે વિદ્યુતભારિત ગોળાકાર કવચની અંદર કોઈપણ બિંદુએ વિદ્યુતક્ષેત્ર કેટલું હોય?', en: 'What is the electric field inside a uniformly charged thin spherical shell?' },
        options: [{ gu: 'અનંત', en: 'Infinite' }, { gu: 'kq/R²', en: 'kq/R²' }, { gu: 'શૂન્ય (0)', en: 'Zero (0)' }, { gu: 'σ/ε₀', en: 'σ/ε₀' }],
        correctIndex: 2,
        explanation: { gu: 'કવચની અંદર બંધ ગાઉસિયન પૃષ્ઠ વડે ઘેરાતો વિદ્યુતભાર q_in = 0 હોવાથી E = 0.', en: 'Enclosed charge inside the shell is zero, so E = 0.' },
        pyqTag: 'GSHSEB HSC 2023 Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-phy-t1',
        marks: 4,
        question: { gu: 'ગાઉસનો નિયમ લખો અને અનંત લંબાઈના સુરેખ વિદ્યુતભારિત તાર વડે r અંતરે વિદ્યુતક્ષેત્રનું સૂત્ર તારવો.', en: 'State Gauss’s Law and derive the electric field due to an infinitely long straight uniformly charged wire.' },
        answer: { gu: 'ગાઉસનો નિયમ: બંધ પૃષ્ઠમાંથી પસાર થતું કુલ વિદ્યુત ફ્લક્સ Φ = q_in / ε₀.\nલંબાઈ l અને ત્રિજ્યા r નો નળાકાર ગાઉસિયન પૃષ્ઠ લેતાં, માત્ર વક્ર સપાટીમાંથી ફ્લક્સ મળે:\nΦ = E × (2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r).', en: 'Using a coaxial cylindrical Gaussian surface of radius r and length l: Φ = E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r).' },
        pyqTag: 'HSC Board PYQ Pattern',
      },
    ],
    themeNotes: [
      { id: 'std12-phy-tn1', theme: 'formula', title: { gu: 'ઇલેક્ટ્રોસ્ટેટિક્સ ફોર્મ્યુલા શીટ', en: 'Electrostatics Formula Sheet' }, highlight: 'Φ = q/ε₀ · τ = pE sinθ', body: { gu: 'k = 9×10⁹ | e = 1.6×10⁻¹⁹ C | E_axis = 2kp/r³ | E_eq = kp/r³.', en: 'E_axial = 2 × E_equatorial (for short dipole).' } },
      { id: 'std12-phy-tn2', theme: 'trap', title: { gu: 'GUJCET & HSC ટ્રેપ', en: 'HSC/GUJCET Trap' }, body: { gu: 'વિદ્યુત ડાયપોલ માટે E ∝ 1/r³ થાય છે (બિંદુવત વિદ્યુતભાર માટે E ∝ 1/r²).', en: 'Point charge E ∝ 1/r², Dipole E ∝ 1/r³!' } },
    ],
    readMinutes: 5,
    isImp: true,
  },
  {
    id: 'std12-sci-bio-1',
    slug: 'std12-biology-molecular-basis-inheritance',
    standard: 12,
    stream: 'science',
    subjectId: 'biology',
    chapterNo: 5,
    title: { gu: 'આનુવંશિકતાનો આણ્વિય આધાર (DNA & RNA)', en: 'Molecular Basis of Inheritance (DNA, Transcription)' },
    quickBrief: {
      gu: 'DNA બેવડા કુંતલ (Double Helix — Watson & Crick) ની રચના, ચાર્ગાફનો નિયમ (A=T, G=C), અર્ધ-સંરક્ષિત સ્વયંજનન અને જનીન સંકેત (64 Codons).',
      en: 'Watson & Crick DNA double helix, Chargaff’s rule (A=T, G=C), semi-conservative replication (Meselson-Stahl), and Genetic Code (64 codons, 61 coding + 3 stop).',
    },
    keyConcepts: [
      { term: { gu: 'બેઝ પેરિંગ', en: 'Base Pairing' }, detail: { gu: 'A = T (2 H-બંધ), G ≡ C (3 H-બંધ). RNA માં T ને બદલે U.', en: 'A=T (2 H-bonds), G≡C (3 H-bonds). RNA has Uracil (U).' } },
      { term: { gu: 'પ્રારંભિક અને સમાપ્તિ સંકેત', en: 'Start & Stop Codons' }, detail: { gu: 'પ્રારંભ: AUG (મિથિઓનિન) | સમાપ્તિ: UAA, UAG, UGA.', en: 'Start: AUG (Met) | Stop: UAA, UAG, UGA.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'મેસેલ્સન અને સ્ટાહલ પ્રયોગ (1958)', en: 'Meselson & Stahl Experiment' },
        body: { gu: '¹⁵N ભારે નાઇટ્રોજન આઇસોટોપ અને E. coli દ્વારા સાબિત કર્યું કે DNA સ્વયંજનન અર્ધ-સંરક્ષિત (Semi-conservative) છે.', en: 'Using heavy ¹⁵N isotope in E. coli, they proved semi-conservative DNA replication.' },
      },
    ],
    impPoints: [
      { gu: 'કુલ 64 કોડોનમાંથી 61 એમિનો એસિડ માટે કોડ કરે છે અને 3 સ્ટોપ કોડોન (UAA, UAG, UGA) છે.', en: 'Out of 64 codons, 61 code for amino acids and 3 are stop codons.' },
    ],
    mcqs: [
      {
        id: 'std12-bio-q1',
        question: { gu: 'નીચેનામાંથી કયો પ્રારંભિક સંકેત (Start Codon) છે?', en: 'Which of the following is the start codon during translation?' },
        options: [{ gu: 'UAA', en: 'UAA' }, { gu: 'UAG', en: 'UAG' }, { gu: 'AUG', en: 'AUG' }, { gu: 'UGA', en: 'UGA' }],
        correctIndex: 2,
        explanation: { gu: 'AUG મિથિઓનિન એમિનો એસિડ માટે કોડ કરે છે અને પ્રારંભિક સંકેત તરીકે કાર્ય કરે છે.', en: 'AUG acts as the initiator codon and codes for methionine.' },
        pyqTag: 'GSHSEB & NEET PYQ',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-bio-t1',
        marks: 3,
        question: { gu: 'ચાર્ગાફનો નિયમ સમજાવો.', en: 'State Chargaff’s base-pairing rule.' },
        answer: { gu: 'બેવડા કુંતલવાળા DNA માં એડેનિન (A) નું પ્રમાણ થાઈમિન (T) જેટલું અને ગ્વાનિન (G) નું પ્રમાણ સાયટોસીન (C) જેટલું હોય છે. એટલે કે (A+G)/(T+C) = 1.', en: 'In double-stranded DNA, molar ratio of A = T and G = C; thus Purines (A+G) = Pyrimidines (T+C).' },
      },
    ],
    themeNotes: [
      { id: 'std12-bio-tn1', theme: 'concept', title: { gu: 'DNA vs RNA ઝડપી તફાવત', en: 'DNA vs RNA Quick Compare' }, body: { gu: 'DNA: ડિઓક્સિરાઈબોઝ, A/T/G/C, સ્થિર | RNA: રાઈબોઝ, A/U/G/C, ક્રિયાશીલ.', en: 'DNA has Thymine (stable); RNA has Uracil (2’-OH reactive).' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 12 COMMERCE (HSC BOARD) =====================
  {
    id: 'std12-com-acc-1',
    slug: 'std12-accountancy-partnership-final-accounts',
    standard: 12,
    stream: 'commerce',
    subjectId: 'accounts',
    chapterNo: 2,
    title: { gu: 'ભાગીદારી પેઢીના વાર્ષિક હિસાબો (Final Accounts)', en: 'Final Accounts of a Partnership Firm' },
    quickBrief: {
      gu: 'GSHSEB ધો. 12 Commerce માં 11 માર્ક્સનો ફરજિયાત દાખલો! વેપાર ખાતું, નફા-નુકસાન ખાતું, નફા-નુકસાન ફાળવણી ખાતું, ભાગીદારોના મૂડી/ચાલુ ખાતા અને પાકું સરવૈયું.',
      en: 'Mandatory 11-mark HSC Board sum: Trading A/c, P&L A/c, P&L Appropriation A/c, Partners’ Capital/Current A/c, and Balance Sheet.',
    },
    keyConcepts: [
      { term: { gu: 'નફા-નુકસાન ફાળવણી ખાતું', en: 'P&L Appropriation A/c' }, detail: { gu: 'મૂડી પર વ્યાજ, ઉપાડ પર વ્યાજ, ભાગીદારનો પગાર/કમિશન અને વહેંચણીપાત્ર નફો.', en: 'Records interest on capital/drawings, partner salary, and divisible profit.' } },
      { term: { gu: 'કરારનામાના અભાવે (1932)', en: 'Absence of Deed (1932 Act)' }, detail: { gu: 'નફો-નુકસાન સરખા હિસ્સે; ભાગીદારની લોન પર 6% વાર્ષિક વ્યાજ; મૂડી/ઉપાડ પર કોઈ વ્યાજ નહીં.', en: 'Equal profit ratio; 6% p.a. interest on partner’s loan; no salary or interest on capital.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'વાર્ષિક હિસાબમાં 11/11 માર્ક્સની ટ્રિક્સ', en: 'Scoring Full 11/11 Tips' },
        body: { gu: 'દરેક હવાલાની હંમેશાં બે અસર આપો — એક પરિણામલક્ષી ખાતામાં અને બીજી પાકા સરવૈયામાં.', en: 'Always give dual effect of every adjustment cleanly and tally both Balance Sheet columns.' },
      },
    ],
    impPoints: [
      { gu: 'ભાગીદારની લોન પર વ્યાજ હંમેશાં નફા-નુકસાન ખાતે (ફાળવણીમાં નહીં) ઉધારાય છે — બોર્ડની સૌથી મોટી ટ્રેપ!', en: 'Interest on partner’s loan is debited to Profit & Loss A/c (NOT Appropriation A/c).' },
    ],
    mcqs: [
      {
        id: 'std12-acc-q1',
        question: { gu: 'ભાગીદારી કરારનામામાં લોનના વ્યાજનો ઉલ્લેખ ન હોય ત્યારે ભાગીદારે આપેલ લોન પર વાર્ષિક કેટલું વ્યાજ અપાય?', en: 'In the absence of a partnership deed, what rate of interest is allowed on a partner’s loan?' },
        options: [{ gu: '0%', en: '0%' }, { gu: '6%', en: '6%' }, { gu: '9%', en: '9%' }, { gu: '12%', en: '12%' }],
        correctIndex: 1,
        explanation: { gu: 'ભારતીય ભાગીદારી કાયદો 1932 મુજબ કરારના અભાવે ભાગીદારની લોન પર 6% વાર્ષિક વ્યાજ આપવું ફરજિયાત છે.', en: 'Under the Indian Partnership Act 1932, 6% p.a. interest applies.' },
        pyqTag: 'GSHSEB HSC 2024 Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-acc-t1',
        marks: 3,
        question: { gu: 'સ્થિર મૂડી ખાતા પદ્ધતિ અને અસ્થિર મૂડી ખાતા પદ્ધતિ વચ્ચેનો તફાવત સમજાવો.', en: 'Differentiate between Fixed Capital and Fluctuating Capital methods.' },
        answer: { gu: 'સ્થિર મૂડી પદ્ધતિમાં મૂડી ખાતું અને ચાલુ ખાતું એમ બે ખાતા રાખવામાં આવે છે (મૂડીની બાકી અચળ રહે). અસ્થિર મૂડી પદ્ધતિમાં ફક્ત મૂડી ખાતું જ રાખવામાં આવે છે અને બધા વ્યવહારો તેમાં નોંધાય છે.', en: 'Fixed method keeps two accounts (Capital & Current); Fluctuating method maintains a single Capital account reflecting all adjustments.' },
      },
    ],
    themeNotes: [
      { id: 'std12-acc-tn1', theme: 'trap', title: { gu: '11-માર્ક્સ બોર્ડ ટ્રેપ', en: '11-Mark Board Trap' }, body: { gu: 'કાચા સરવૈયાની વિગતની 1 અસર; હવાલાની 2 અસરો. ચૂકવવાનો બાકી ખર્ચ = દેવું (મૂડી-દેવા બાજુ).', en: 'Trial balance = 1 effect; Adjustments = 2 effects.' } },
    ],
    readMinutes: 5,
    isImp: true,
  },
  {
    id: 'std12-com-eco-1',
    slug: 'std12-economics-money-and-inflation',
    standard: 12,
    stream: 'commerce',
    subjectId: 'economics',
    chapterNo: 3,
    title: { gu: 'નાણું અને ફુગાવો (Money & Inflation)', en: 'Money and Inflation' },
    quickBrief: {
      gu: 'નાણાના મુખ્ય કાર્યો, સાટા પદ્ધતિની મર્યાદાઓ, ફુગાવાની વ્યાખ્યા (ભાવસ્તરમાં સતત વધારો) અને ફુગાવાના મુખ્ય કારણો: માંગ-પ્રેરિત (Demand-Pull) અને ખર્ચ-પ્રેરિત (Cost-Push).',
      en: 'Barter system limitations, functions of money, meaning of inflation, and Demand-Pull vs Cost-Push inflation causes.',
    },
    keyConcepts: [
      { term: { gu: 'ફુગાવો (Inflation)', en: 'Inflation' }, detail: { gu: 'અર્થતંત્રમાં વસ્તુઓ અને સેવાઓના સરેરાશ ભાવસ્તરમાં સતત વધારો અને નાણાની ખરીદશક્તિમાં ઘટાડો.', en: 'Continuous rise in general price level reducing purchasing power of money.' } },
      { term: { gu: 'RBI નાણાકીય નીતિ', en: 'RBI Monetary Tools' }, detail: { gu: 'રેપો રેટ, રિવર્સ રેપો રેટ, CRR, SLR અને ખુલ્લા બજારના કાર્યો.', en: 'Repo Rate, Reverse Repo, CRR, SLR, and Open Market Operations.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'માંગ-પ્રેરિત અને ખર્ચ-પ્રેરિત ફુગાવો', en: 'Demand-Pull vs Cost-Push' },
        body: { gu: 'નાણાના પુરવઠામાં વધારો કે સરકારી ખર્ચમાં વધારાથી માંગ વધે → માંગ-પ્રેરિત ફુગાવો. કાચા માલ, વેતન કે ઈંધણનો ખર્ચ વધે → ખર્ચ-પ્રેરિત ફુગાવો.', en: 'Excess aggregate demand drives Demand-Pull inflation; rising input/wage costs drive Cost-Push inflation.' },
      },
    ],
    impPoints: [
      { gu: 'એકદમ સાદો અને 5 માર્ક્સનો ફેવરિટ પ્રશ્ન: સાટા પદ્ધતિની મર્યાદાઓ અને નાણાના કાર્યો!', en: 'Barter system limitations and functions of money are frequent 5-mark questions.' },
    ],
    mcqs: [
      {
        id: 'std12-eco-q1',
        question: { gu: 'ફુગાવાની સ્થિતિમાં નાણાનું મૂલ્ય (ખરીદશક્તિ) કેવું થાય છે?', en: 'During inflation, what happens to the purchasing power (value) of money?' },
        options: [{ gu: 'વધે છે', en: 'Increases' }, { gu: 'ઘટે છે', en: 'Decreases' }, { gu: 'સ્થિર રહે છે', en: 'Remains constant' }, { gu: 'શૂન્ય થાય છે', en: 'Becomes zero' }],
        correctIndex: 1,
        explanation: { gu: 'ભાવસ્તર વધતાં તેટલા જ રૂપિયામાં ઓછી વસ્તુ ખરીદી શકાય, તેથી નાણાની ખરીદશક્તિ ઘટે છે.', en: 'Rising prices mean each rupee buys fewer goods — purchasing power falls.' },
        pyqTag: 'GSHSEB HSC 2023 Pattern',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-eco-t1',
        marks: 5,
        question: { gu: 'ફુગાવાનો અર્થ આપી તેના મુખ્ય કારણોની વિગતવાર ચર્ચા કરો.', en: 'Define inflation and explain its main causes.' },
        answer: { gu: 'સામાન્ય ભાવસ્તરમાં સતત વધારો એટલે ફુગાવો.\nમુખ્ય કારણો: (1) માંગમાં વધારો — નાણાના પુરવઠામાં વધારો, સરકારી ખર્ચ, વસ્તી વધારો. (2) ખર્ચમાં વધારો — કાચા માલ, મજૂરી, વીજળી, કરવેરાના દરોમાં વધારો.', en: 'Continuous increase in general price level. Causes: Demand-pull (money supply, govt spending, population) and Cost-push (wages, raw materials, indirect taxes).' },
      },
    ],
    themeNotes: [
      { id: 'std12-eco-tn1', theme: 'concept', title: { gu: 'ફુગાવાનું સૂત્ર', en: 'Inflation Core Logic' }, body: { gu: 'ભાવ ↑ = નાણાનું મૂલ્ય ↓ | ફુગાવો નિયંત્રણ → RBI રેપો રેટ ↑.', en: 'Prices ↑ → Value of money ↓ | RBI hikes Repo Rate to curb inflation.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ===================== STD 12 ARTS (HSC BOARD) =====================
  {
    id: 'std12-arts-pol-1',
    slug: 'std12-arts-political-science-fundamental-rights',
    standard: 12,
    stream: 'arts',
    subjectId: 'polsci',
    chapterNo: 3,
    title: { gu: 'મૂળભૂત અધિકારો અને રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો', en: 'Fundamental Rights & Directive Principles (DPSP)' },
    quickBrief: {
      gu: 'ભારતીય બંધારણના ભાગ-3 (અનુચ્છેદ 12–35) માં 6 મૂળભૂત અધિકારો આપવામાં આવ્યા છે. અનુચ્છેદ 32 ને ડૉ. આંબેડકરે “બંધારણનો આત્મા” કહ્યો છે.',
      en: 'Part III (Articles 12–35) guarantees 6 Fundamental Rights; Article 32 (Constitutional Remedies) was termed the Heart & Soul of the Constitution by Dr. Ambedkar.',
    },
    keyConcepts: [
      { term: { gu: 'સમાનતાનો અધિકાર', en: 'Right to Equality' }, detail: { gu: 'અનુચ્છેદ 14 થી 18 (અસ્પૃશ્યતા નાબૂદી: અનુ. 17).', en: 'Articles 14–18 (Abolition of Untouchability: Art. 17).' } },
      { term: { gu: 'શિક્ષણનો અધિકાર (RTE)', en: 'Right to Education' }, detail: { gu: 'અનુચ્છેદ 21-A (86મો સુધારો, 2002; 6–14 વર્ષ).', en: 'Article 21-A (86th Amendment, 2002).' } },
      { term: { gu: 'બંધારણીય ઈલાજો', en: 'Constitutional Remedies' }, detail: { gu: 'અનુચ્છેદ 32 (સુપ્રીમ કોર્ટ) અને અનુચ્છેદ 226 (હાઈકોર્ટ).', en: 'Art. 32 (SC) & Art. 226 (HC) writs.' } },
    ],
    theorySections: [
      {
        heading: { gu: '6 મૂળભૂત અધિકારો', en: 'The 6 Fundamental Rights' },
        body: { gu: 'મૂળ બંધારણમાં 7 અધિકારો હતા; 44મા સુધારા (1978) થી મિલકતનો અધિકાર કાયદાકીય અધિકાર (અનુ. 300-A) બનાવાયો.', en: '44th Amendment (1978) shifted Right to Property from Part III to Article 300-A.' },
      },
    ],
    impPoints: [
      { gu: 'મૂળભૂત અધિકારો ન્યાયપ્રવર્તક (Justiciable) છે, જ્યારે માર્ગદર્શક સિદ્ધાંતો (ભાગ-4, અનુ. 36–51) બિન-ન્યાયપ્રવર્તક છે.', en: 'Fundamental Rights are enforceable in courts; DPSPs (Part IV) are non-justiciable.' },
    ],
    mcqs: [
      {
        id: 'std12-pol-q1',
        question: { gu: 'અસ્પૃશ્યતા નાબૂદીની જોગવાઈ બંધારણના કયા અનુચ્છેદમાં છે?', en: 'Which Article abolishes Untouchability in the Indian Constitution?' },
        options: [{ gu: 'અનુચ્છેદ 14', en: 'Article 14' }, { gu: 'અનુચ્છેદ 17', en: 'Article 17' }, { gu: 'અનુચ્છેદ 21', en: 'Article 21' }, { gu: 'અનુચ્છેદ 32', en: 'Article 32' }],
        correctIndex: 1,
        explanation: { gu: 'અનુચ્છેદ 17 મુજબ અસ્પૃશ્યતાનો અંત આણવામાં આવ્યો છે અને તેનું આચરણ ગુનો ગણાય છે.', en: 'Article 17 abolishes untouchability and forbids its practice in any form.' },
        pyqTag: 'GSHSEB Arts & GPSC',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-pol-t1',
        marks: 4,
        question: { gu: 'મૂળભૂત અધિકારો અને રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો વચ્ચેનો તફાવત જણાવો.', en: 'Distinguish between Fundamental Rights and Directive Principles of State Policy.' },
        answer: { gu: 'મૂળભૂત અધિકારો ભાગ-3 (અનુ. 12–35) માં છે, ન્યાયપ્રવર્તક છે અને વ્યક્તિગત સ્વતંત્રતાનું રક્ષણ કરે છે. DPSP ભાગ-4 (અનુ. 36–51) માં છે, બિન-ન્યાયપ્રવર્તક છે અને કલ્યાણકારી રાજ્યની સ્થાપના કરે છે.', en: 'FRs (Part III) are justiciable and protect individual liberty; DPSPs (Part IV) are non-justiciable guidelines aiming at a welfare state.' },
      },
    ],
    themeNotes: [
      { id: 'std12-pol-tn1', theme: 'oneliner', title: { gu: 'અનુચ્છેદ મેમરી ટ્રિક', en: 'Key Article Cheat Sheet' }, body: { gu: '14: સમાનતા · 17: અસ્પૃશ્યતા · 19: સ્વતંત્રતા · 21A: શિક્ષણ · 32: બંધારણીય ઈલાજ.', en: '14: Equality · 17: Untouchability · 21A: Education · 32: Writs.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
];

export const BOARD_EXAM_PAPERS: BoardExamPaper[] = [
  {
    id: 'paper-std10-sci-2026',
    standard: 10,
    stream: 'general',
    subjectId: 'science',
    title: {
      gu: 'ધોરણ 10 (SSC) વિજ્ઞાન — બોર્ડ બ્લુપ્રિન્ટ મોડેલ પ્રશ્નપત્ર',
      en: 'Std 10 (SSC) Science — Board Blueprint Model Paper',
    },
    yearLabel: 'GSHSEB Pattern 2026',
    totalMarks: 80,
    durationMinutes: 180,
    blueprintNote: {
      gu: 'વિભાગ A (24 માર્ક્સ — હેતુલક્ષી/MCQs), વિભાગ B (18 માર્ક્સ — 2 માર્ક્સ), વિભાગ C (18 માર્ક્સ — 3 માર્ક્સ), વિભાગ D (20 માર્ક્સ — 4 માર્ક્સ).',
      en: 'Section A (24M Objective/MCQs), Section B (18M × 2 Marks), Section C (18M × 3 Marks), Section D (20M × 4 Marks).',
    },
    sections: [
      {
        code: 'A',
        title: { gu: 'વિભાગ A — હેતુલક્ષી પ્રશ્નો (MCQs)', en: 'Section A — Objective Questions (MCQs)' },
        instructions: { gu: 'દરેક પ્રશ્નનો 1 ગુણ છે. સાચો વિકલ્પ પસંદ કરો.', en: 'Each question carries 1 mark. Choose the correct option.' },
        items: [
          {
            number: '1',
            marks: 1,
            pyqTag: 'GSEB 2024 Pattern',
            question: { gu: 'ચીપ્સના પેકેટમાં ખોરાપણું અટકાવવા કયો વાયુ ભરવામાં આવે છે?', en: 'Which gas is flushed in chips packets to prevent rancidity?' },
            options: [{ gu: 'O₂', en: 'O₂' }, { gu: 'N₂', en: 'N₂' }, { gu: 'H₂', en: 'H₂' }, { gu: 'CO₂', en: 'CO₂' }],
            correctIndex: 1,
            answer: { gu: 'N₂ (નાઇટ્રોજન)', en: 'N₂ (Nitrogen)' },
          },
          {
            number: '2',
            marks: 1,
            pyqTag: 'GSEB 2023 Pattern',
            question: { gu: 'તંદુરસ્ત માનવીની આંખ માટે સ્પષ્ટ દૃષ્ટિનું લઘુતમ અંતર કેટલું હોય છે?', en: 'What is the least distance of distinct vision for a normal young adult eye?' },
            options: [{ gu: '2.5 cm', en: '2.5 cm' }, { gu: '25 cm', en: '25 cm' }, { gu: '25 m', en: '25 m' }, { gu: 'અનંત', en: 'Infinity' }],
            correctIndex: 1,
            answer: { gu: '25 cm', en: '25 cm' },
          },
          {
            number: '3',
            marks: 1,
            pyqTag: 'IMP',
            question: { gu: 'વિદ્યુત અવરોધ (Resistance) નો SI એકમ કયો છે?', en: 'What is the SI unit of electrical resistance?' },
            options: [{ gu: 'એમ્પિયર', en: 'Ampere' }, { gu: 'વોલ્ટ', en: 'Volt' }, { gu: 'ઓહ્મ (Ω)', en: 'Ohm (Ω)' }, { gu: 'વોટ', en: 'Watt' }],
            correctIndex: 2,
            answer: { gu: 'ઓહ્મ (Ω)', en: 'Ohm (Ω)' },
          },
        ],
      },
      {
        code: 'B',
        title: { gu: 'વિભાગ B — ટૂંક જવાબી પ્રશ્નો', en: 'Section B — Short Answer Questions' },
        instructions: { gu: 'દરેક પ્રશ્નના 2 ગુણ છે.', en: 'Each question carries 2 marks.' },
        items: [
          {
            number: '4',
            marks: 2,
            pyqTag: 'GSEB PYQ Pattern',
            question: { gu: 'શ્વસનને ઉષ્માક્ષેપક પ્રક્રિયા શા માટે ગણવામાં આવે છે? સમીકરણ આપો.', en: 'Why is respiration considered an exothermic reaction? Give equation.' },
            answer: { gu: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ઊર્જા. ઊર્જા મુક્ત થતી હોવાથી શ્વસન ઉષ્માક્ષેપક છે.', en: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy. Since energy is released, it is exothermic.' },
          },
          {
            number: '5',
            marks: 2,
            question: { gu: 'ઓહ્મનો નિયમ લખો અને તેનું ગાણિતિક સૂત્ર આપો.', en: 'State Ohm’s Law and write its formula.' },
            answer: { gu: 'અચળ તાપમાને વાહકમાંથી વહેતો વિદ્યુતપ્રવાહ તેના બે છેડા વચ્ચેના વિદ્યુતસ્થિતિમાનના તફાવતના સમપ્રમાણમાં હોય છે: V = IR.', en: 'At constant temperature, current through a conductor is proportional to potential difference: V = IR.' },
          },
        ],
      },
      {
        code: 'D',
        title: { gu: 'વિભાગ D — નિબંધલક્ષી / વિસ્તૃત પ્રશ્નો', en: 'Section D — Long Answer Questions' },
        instructions: { gu: 'દરેક પ્રશ્નના 4 ગુણ છે.', en: 'Each question carries 4 marks.' },
        items: [
          {
            number: '6',
            marks: 4,
            question: { gu: 'માનવ હૃદયની રચના અને બેવડું રુધિરાભિસરણ સમજાવો.', en: 'Explain the structure of the human heart and double circulation.' },
            answer: { gu: 'માનવ હૃદય 4 ખંડોનું (2 કર્ણક, 2 ક્ષેપક) બનેલું છે. રુધિર દરેક ચક્રમાં હૃદયમાંથી બે વાર પસાર થાય છે: ફુપ્ફુસીય અને દૈહિક પરિવહન — જેનાથી O₂ અને CO₂ વાળું રુધિર અલગ રહે છે.', en: 'Four-chambered heart (2 atria, 2 ventricles). Blood passes through the heart twice per cycle — pulmonary & systemic circulation — keeping oxygenated and deoxygenated blood separate.' },
          },
        ],
      },
    ],
  },
  {
    id: 'paper-std12-sci-phy-2026',
    standard: 12,
    stream: 'science',
    subjectId: 'physics',
    title: {
      gu: 'ધોરણ 12 Science (HSC) ભૌતિક વિજ્ઞાન — મોડેલ પ્રશ્નપત્ર',
      en: 'Std 12 Science (HSC) Physics — Model Exam Paper',
    },
    yearLabel: 'GSHSEB HSC Pattern 2026',
    totalMarks: 100,
    durationMinutes: 180,
    blueprintNote: {
      gu: 'Part A: 50 MCQs (50 ગુણ, OMR) | Part B: વર્ણનાત્મક પ્રશ્નો (50 ગુણ — વિભાગ A 2M, B 3M, C 4M).',
      en: 'Part A: 50 MCQs (50M, OMR) | Part B: Descriptive (50M — 2M, 3M, and 4M questions).',
    },
    sections: [
      {
        code: 'Part A',
        title: { gu: 'Part A — હેતુલક્ષી પ્રશ્નો (MCQs)', en: 'Part A — Multiple Choice Questions' },
        instructions: { gu: 'બોર્ડ OMR પેટર્ન મુજબ સાચો વિકલ્પ પસંદ કરો.', en: 'Select the single correct option as per HSC OMR pattern.' },
        items: [
          {
            number: '1',
            marks: 1,
            pyqTag: 'HSC 2024 Pattern',
            question: { gu: 'વિદ્યુત ફ્લક્સનો SI એકમ કયો છે?', en: 'SI unit of electric flux is:' },
            options: [{ gu: 'V/m', en: 'V/m' }, { gu: 'N·m²/C', en: 'N·m²/C' }, { gu: 'J/C', en: 'J/C' }, { gu: 'C·m', en: 'C·m' }],
            correctIndex: 1,
            answer: { gu: 'N·m²/C (અથવા V·m)', en: 'N·m²/C (or V·m)' },
          },
          {
            number: '2',
            marks: 1,
            pyqTag: 'HSC IMP',
            question: { gu: 'સમાન વિદ્યુતક્ષેત્રમાં વિદ્યુત ડાયપોલ પર પરિણામી બળ કેટલું લાગે?', en: 'Net force on an electric dipole in a uniform electric field is:' },
            options: [{ gu: '2qE', en: '2qE' }, { gu: 'pE', en: 'pE' }, { gu: 'શૂન્ય (0)', en: 'Zero (0)' }, { gu: 'qE/2', en: 'qE/2' }],
            correctIndex: 2,
            answer: { gu: 'શૂન્ય (0), કારણ કે +qE અને −qE એકબીજાને રદ કરે છે.', en: 'Zero (0); +qE and −qE cancel out.' },
          },
        ],
      },
      {
        code: 'Part B',
        title: { gu: 'Part B — વર્ણનાત્મક પ્રશ્નો', en: 'Part B — Descriptive Questions' },
        instructions: { gu: 'યોગ્ય આકૃતિ અને સૂત્ર સહિત મુદ્દાસર ઉત્તર લખો.', en: 'Write structured answers with diagrams and formulas.' },
        items: [
          {
            number: '3',
            marks: 4,
            question: { gu: 'ગાઉસનો નિયમ લખી અનંત લંબાઈના સુરેખ વિદ્યુતભારિત તારનું વિદ્યુતક્ષેત્ર તારવો.', en: 'State Gauss’s Law and derive E due to an infinite straight uniformly charged wire.' },
            answer: { gu: 'Φ = E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).', en: 'Φ = E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).' },
          },
        ],
      },
    ],
  },
  {
    id: 'paper-std12-com-acc-2026',
    standard: 12,
    stream: 'commerce',
    subjectId: 'accounts',
    title: {
      gu: 'ધોરણ 12 Commerce (HSC) નામાનાં મૂળતત્વો — મોડેલ પ્રશ્નપત્ર',
      en: 'Std 12 Commerce (HSC) Accountancy — Model Exam Paper',
    },
    yearLabel: 'GSHSEB HSC Pattern 2026',
    totalMarks: 100,
    durationMinutes: 180,
    blueprintNote: {
      gu: 'વિભાગ A (20M MCQs), વિભાગ B (10M 1-વાક્ય), વિભાગ C/D/E/F (વાર્ષિક હિસાબ 11M, પ્રવેશ/નિવૃત્તિ 8M).',
      en: 'Sec A (20M MCQs), Sec B (10M VSA), Sec C–F (Final Accounts 11M, Admission/Retirement 8M).',
    },
    sections: [
      {
        code: 'A',
        title: { gu: 'વિભાગ A — MCQs', en: 'Section A — Objective Questions' },
        instructions: { gu: 'સાચો વિકલ્પ પસંદ કરો.', en: 'Choose the correct option.' },
        items: [
          {
            number: '1',
            marks: 1,
            question: { gu: 'ભાગીદારી કરારના અભાવે ભાગીદારની લોન પર કેટલું વ્યાજ અપાય?', en: 'Rate of interest on partner’s loan in absence of deed:' },
            options: [{ gu: '4%', en: '4%' }, { gu: '6%', en: '6%' }, { gu: '8%', en: '8%' }, { gu: '12%', en: '12%' }],
            correctIndex: 1,
            answer: { gu: '6% વાર્ષિક (1932 કાયદા મુજબ)', en: '6% p.a. (Indian Partnership Act 1932)' },
          },
        ],
      },
      {
        code: 'F',
        title: { gu: 'વિભાગ F — વાર્ષિક હિસાબ (11 ગુણ)', en: 'Section F — Final Accounts (11 Marks)' },
        instructions: { gu: 'હવાલાની બેવડી અસર સાથે પૂર્ણ ખાતા તૈયાર કરો.', en: 'Prepare Trading, P&L, Appropriation, Capital A/c & Balance Sheet.' },
        items: [
          {
            number: '2',
            marks: 11,
            question: { gu: 'ભાગીદારી પેઢીના વાર્ષિક હિસાબોમાં (1) મૂડી પર વ્યાજ, (2) આખર સ્ટોક, અને (3) ચૂકવવાનો બાકી પગારની બેવડી અસરો દર્શાવો.', en: 'Explain dual effects of (1) Interest on capital, (2) Closing stock, and (3) Outstanding salary.' },
            answer: { gu: '(1) નફા-નુકસાન ફાળવણી ઉધાર + મૂડી/ચાલુ ખાતે જમા. (2) વેપાર ખાતે જમા + મિલકત-લેણા. (3) નફા-નુકસાન ઉધાર + મૂડી-દેવા.', en: '(1) Dr P&L App, Cr Partner Cap/Curr. (2) Cr Trading, Asset side. (3) Dr P&L, Liability side.' },
          },
        ],
      },
    ],
  },
  {
    id: 'paper-std12-arts-pol-2026',
    standard: 12,
    stream: 'arts',
    subjectId: 'polsci',
    title: {
      gu: 'ધોરણ 12 Arts (HSC) રાજ્યશાસ્ત્ર — મોડેલ પ્રશ્નપત્ર',
      en: 'Std 12 Arts (HSC) Political Science — Model Exam Paper',
    },
    yearLabel: 'GSHSEB HSC Pattern 2026',
    totalMarks: 100,
    durationMinutes: 180,
    blueprintNote: {
      gu: 'વિભાગ A (MCQs), વિભાગ B (1-વાક્ય), વિભાગ C (2M), વિભાગ D (3M), વિભાગ E (5M નિબંધલક્ષી).',
      en: 'Sections A–E covering MCQs, short notes, and 5-mark analytical questions.',
    },
    sections: [
      {
        code: 'A',
        title: { gu: 'વિભાગ A — MCQs', en: 'Section A — Objective Questions' },
        instructions: { gu: 'સાચો વિકલ્પ પસંદ કરો.', en: 'Choose the correct option.' },
        items: [
          {
            number: '1',
            marks: 1,
            question: { gu: 'કયા અનુચ્છેદને “બંધારણનો આત્મા” કહેવામાં આવે છે?', en: 'Which Article is called the Heart & Soul of the Indian Constitution?' },
            options: [{ gu: 'અનુચ્છેદ 14', en: 'Article 14' }, { gu: 'અનુચ્છેદ 19', en: 'Article 19' }, { gu: 'અનુચ્છેદ 21', en: 'Article 21' }, { gu: 'અનુચ્છેદ 32', en: 'Article 32' }],
            correctIndex: 3,
            answer: { gu: 'અનુચ્છેદ 32 (બંધારણીય ઈલાજોનો અધિકાર)', en: 'Article 32 (Right to Constitutional Remedies)' },
          },
        ],
      },
      {
        code: 'E',
        title: { gu: 'વિભાગ E — વિસ્તૃત પ્રશ્ન (5 ગુણ)', en: 'Section E — Essay Type Question (5 Marks)' },
        instructions: { gu: 'મુદ્દાસર વિગતવાર ઉત્તર લખો.', en: 'Write a structured long answer.' },
        items: [
          {
            number: '2',
            marks: 5,
            question: { gu: 'મૂળભૂત અધિકારો અને રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતોની તુલના કરો.', en: 'Compare Fundamental Rights and Directive Principles of State Policy.' },
            answer: { gu: 'ભાગ-3 vs ભાગ-4; ન્યાયપ્રવર્તક vs બિન-ન્યાયપ્રવર્તક; વ્યક્તિગત હિત vs સામાજિક કલ્યાણ; કટોકટીમાં સ્થગિતતા.', en: 'Part III vs Part IV; Justiciable vs Non-justiciable; Individual rights vs Welfare state goals.' },
          },
        ],
      },
    ],
  },
];
