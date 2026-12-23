import { BoardChapter } from '../types/gshseb';

export const EXTRA_BOARD_CHAPTERS: BoardChapter[] = [
  // Std 6 Maths
  {
    id: 'std6-maths-1',
    slug: 'std6-maths-fractions-ratios',
    standard: 6, stream: 'general', subjectId: 'maths', chapterNo: 7,
    title: { gu: 'અપૂર્ણાંક અને ગુણોત્તર-પ્રમાણ', en: 'Fractions, Ratio & Proportion' },
    quickBrief: { gu: 'સમછેદી અપૂર્ણાંક, શુદ્ધ/અશુદ્ધ અપૂર્ણાંક અને ગુણોત્તર-પ્રમાણ (a : b :: c : d) ના વ્યવહારુ દાખલા.', en: 'Proper, improper & mixed fractions along with equivalent ratios and proportion (ad = bc).' },
    keyConcepts: [
      { term: { gu: 'પ્રમાણનો નિયમ', en: 'Rule of Proportion' }, detail: { gu: 'અંતિમ પદોનો ગુણાકાર = મધ્ય પદોનો ગુણાકાર (a×d = b×c).', en: 'Product of extremes = Product of means.' } },
      { term: { gu: 'શુદ્ધ અપૂર્ણાંક', en: 'Proper Fraction' }, detail: { gu: 'અંશ < છેદ (દા.ત. 3/5 < 1).', en: 'Numerator < Denominator.' } },
    ],
    theorySections: [{ heading: { gu: 'તુલનાત્મક સમજ', en: 'Quick Method' }, body: { gu: 'ગુણોત્તર શોધતી વખતે બંને રાશિના એકમો હંમેશાં સમાન રાખવા (દા.ત. મીટર અને સેમી).', en: 'Always convert both quantities into the same unit before calculating ratio.' } }],
    impPoints: [{ gu: 'અશુદ્ધ અપૂર્ણાંકનું મૂલ્ય હંમેશાં 1 કે 1 કરતાં વધુ હોય છે.', en: 'Improper fraction is always greater than or equal to 1.' }],
    mcqs: [
      { id: 's6m-q1', question: { gu: '20 cm અને 1 m નો ગુણોત્તર કેટલો થાય?', en: 'What is the ratio of 20 cm to 1 m?' }, options: [{ gu: '1:5', en: '1:5' }, { gu: '1:4', en: '1:4' }, { gu: '2:1', en: '2:1' }, { gu: '20:1', en: '20:1' }], correctIndex: 0, explanation: { gu: '1 m = 100 cm → 20 : 100 = 1 : 5.', en: '1 m = 100 cm, so 20 : 100 simplifies to 1 : 5.' }, pyqTag: 'GCERT Std 6' },
      { id: 's6m-q2', question: { gu: '3/5 + 1/5 નું મૂલ્ય શું થાય?', en: 'What is 3/5 + 1/5?' }, options: [{ gu: '4/10', en: '4/10' }, { gu: '4/5', en: '4/5' }, { gu: '3/25', en: '3/25' }, { gu: '2/5', en: '2/5' }], correctIndex: 1, explanation: { gu: 'સમછેદી હોવાથી અંશનો સીધો સરવાળો: (3+1)/5 = 4/5.', en: 'Same denominator: add numerators directly → 4/5.' } },
      { id: 's6m-q3', question: { gu: 'જો 2 : 5 :: x : 15 હોય, તો x = ?', en: 'If 2 : 5 :: x : 15, then x = ?' }, options: [{ gu: '4', en: '4' }, { gu: '5', en: '5' }, { gu: '6', en: '6' }, { gu: '8', en: '8' }], correctIndex: 2, explanation: { gu: '5x = 2 × 15 = 30 ⇒ x = 6.', en: '5x = 30 ⇒ x = 6.' } },
    ],
    theoryQuestions: [{ id: 's6m-t1', marks: 2, question: { gu: 'ગુણોત્તર 36 : 48 નું અતિસંક્ષિપ્ત રૂપ આપો.', en: 'Reduce ratio 36 : 48 to simplest form.' }, answer: { gu: '12 વડે ભાગતાં: 3 : 4.', en: 'Dividing both by HCF 12 gives 3 : 4.' } }],
    themeNotes: [{ id: 's6m-tn1', theme: 'formula', title: { gu: 'પ્રમાણ સૂત્ર', en: 'Proportion Rule' }, highlight: 'a × d = b × c', body: { gu: 'એકમ સરખા કરો પછી જ છેદ ઉડાડો.', en: 'Match units first before simplifying.' } }],
    readMinutes: 3, isImp: true,
  },
  // Std 7 Science
  {
    id: 'std7-sci-acids',
    slug: 'std7-science-acids-bases-salts',
    standard: 7, stream: 'general', subjectId: 'science', chapterNo: 4,
    title: { gu: 'એસિડ, બેઇઝ અને ક્ષાર', en: 'Acids, Bases and Salts' },
    quickBrief: { gu: 'એસિડ સ્વાદે ખાટા (ભૂરું લિટમસ લાલ), બેઇઝ તૂરા-ચીકણા (લાલ લિટમસ ભૂરું). એસિડ + બેઇઝ → ક્ષાર + પાણી (તટસ્થીકરણ).', en: 'Acids turn blue litmus red; bases turn red litmus blue. Neutralisation produces salt and water.' },
    keyConcepts: [
      { term: { gu: 'લિટમસ કસોટી', en: 'Litmus Test' }, detail: { gu: 'એસિડ: ભૂરું → લાલ | બેઇઝ: લાલ → ભૂરું.', en: 'Acid: B→R | Base: R→B.' } },
      { term: { gu: 'કુદરતી સૂચકો', en: 'Natural Indicators' }, detail: { gu: 'હળદર (બેઇઝમાં લાલ) અને જાસૂદ (એસિડમાં ઘેરો ગુલાબી).', en: 'Turmeric turns red with base; china rose turns dark pink with acid.' } },
    ],
    theorySections: [{ heading: { gu: 'તટસ્થીકરણ પ્રક્રિયા', en: 'Neutralisation' }, body: { gu: 'HCl + NaOH → NaCl + H₂O + ઉષ્મા. કીડી કરડે ત્યારે બેકિંગ સોડા લગાવાય છે.', en: 'HCl + NaOH → NaCl + H₂O + Heat. Baking soda relieves ant sting.' } }],
    impPoints: [{ gu: 'એસિડિટીમાં મિલ્ક ઓફ મેગ્નેશિયા — Mg(OH)₂ પ્રતિ-એસિડ વપરાય છે.', en: 'Milk of magnesia Mg(OH)₂ neutralises excess stomach acid.' }],
    mcqs: [
      { id: 's7s-q1', question: { gu: 'કીડીના ડંખમાં કયો એસિડ હોય છે?', en: 'Which acid is present in an ant’s sting?' }, options: [{ gu: 'સાઈટ્રિક', en: 'Citric acid' }, { gu: 'ફોર્મિક એસિડ', en: 'Formic acid' }, { gu: 'એસિટિક', en: 'Acetic acid' }, { gu: 'લેક્ટિક', en: 'Lactic acid' }], correctIndex: 1, explanation: { gu: 'કીડીના ડંખમાં ફોર્મિક (મિથેનોઇક) એસિડ હોય છે.', en: 'Formic acid causes irritation from ant stings.' }, pyqTag: 'GCERT IMP' },
      { id: 's7s-q2', question: { gu: 'લાલ લિટમસને ભૂરું બનાવતું દ્રાવણ કયું હોય?', en: 'A solution turning red litmus blue is:' }, options: [{ gu: 'એસિડિક', en: 'Acidic' }, { gu: 'બેઝિક', en: 'Basic' }, { gu: 'તટસ્થ', en: 'Neutral' }, { gu: 'ખારું', en: 'Saline' }], correctIndex: 1, explanation: { gu: 'બેઇઝ લાલ લિટમસ પત્રને ભૂરું બનાવે છે.', en: 'Bases turn red litmus paper blue.' } },
    ],
    theoryQuestions: [{ id: 's7s-t1', marks: 2, question: { gu: 'તટસ્થીકરણ એટલે શું? એક સમીકરણ આપો.', en: 'Define neutralisation with one equation.' }, answer: { gu: 'એસિડ અને બેઇઝ વચ્ચેની પ્રક્રિયાથી ક્ષાર અને પાણી બનવું એટલે તટસ્થીકરણ: HCl + NaOH → NaCl + H₂O.', en: 'Acid + Base → Salt + Water (e.g., HCl + NaOH → NaCl + H₂O).' } }],
    themeNotes: [{ id: 's7s-tn1', theme: 'concept', title: { gu: 'એસિડ સ્ત્રોત ચાર્ટ', en: 'Natural Acids' }, body: { gu: 'લીંબુ: સાઈટ્રિક | દહીં: લેક્ટિક | વિનેગર: એસિટિક | આમલી: ટાર્ટરિક.', en: 'Lemon: Citric | Curd: Lactic | Vinegar: Acetic | Tamarind: Tartaric.' } }],
    readMinutes: 3, isImp: true,
  },
  // Std 8 Maths
  {
    id: 'std8-maths-identities',
    slug: 'std8-maths-algebraic-identities',
    standard: 8, stream: 'general', subjectId: 'maths', chapterNo: 8,
    title: { gu: 'બીજગણિતીય નિત્યસમ અને અવયવીકરણ', en: 'Algebraic Identities & Factorisation' },
    quickBrief: { gu: 'ધો. 8–10 અને દરેક સ્પર્ધાત્મક પરીક્ષામાં વપરાતા 4 મૂળભૂત બીજગણિતીય નિત્યસમો.', en: 'Core algebraic identities essential for Std 8–12 and competitive exams.' },
    keyConcepts: [
      { term: { gu: '(a + b)²', en: '(a + b)²' }, detail: { gu: 'a² + 2ab + b²', en: 'a² + 2ab + b²' } },
      { term: { gu: 'a² − b²', en: 'a² − b²' }, detail: { gu: '(a − b)(a + b)', en: '(a − b)(a + b)' } },
    ],
    theorySections: [{ heading: { gu: 'ઝડપી ગણતરીનો ઉપયોગ', en: 'Fast Arithmetic Trick' }, body: { gu: '99² = (100 − 1)² = 10000 − 200 + 1 = 9801.', en: '99² = (100 − 1)² = 9801.' } }],
    impPoints: [{ gu: '(x + a)(x + b) = x² + (a + b)x + ab.', en: 'Middle term is sum (a+b); constant term is product (ab).' }],
    mcqs: [
      { id: 's8m-q1', question: { gu: '102 × 98 નું મૂલ્ય નિત્યસમથી કેટલું થાય?', en: 'Evaluate 102 × 98 using algebraic identity.' }, options: [{ gu: '9996', en: '9996' }, { gu: '9994', en: '9994' }, { gu: '10004', en: '10004' }, { gu: '9896', en: '9896' }], correctIndex: 0, explanation: { gu: '(100+2)(100−2) = 100² − 2² = 10000 − 4 = 9996.', en: '(100+2)(100−2) = 10000 − 4 = 9996.' }, pyqTag: 'GCERT Std 8' },
      { id: 's8m-q2', question: { gu: 'x² − 49 ના અવયવો કયા થાય?', en: 'Factorise x² − 49:' }, options: [{ gu: '(x−7)²', en: '(x−7)²' }, { gu: '(x−7)(x+7)', en: '(x−7)(x+7)' }, { gu: '(x+7)²', en: '(x+7)²' }, { gu: 'x(x−49)', en: 'x(x−49)' }], correctIndex: 1, explanation: { gu: 'a² − b² = (a−b)(a+b) ⇒ (x−7)(x+7).', en: 'Difference of squares: (x−7)(x+7).' } },
    ],
    theoryQuestions: [{ id: 's8m-t1', marks: 2, question: { gu: 'નિત્યસમની મદદથી (2x + 3y)² નું વિસ્તરણ કરો.', en: 'Expand (2x + 3y)² using an identity.' }, answer: { gu: '4x² + 12xy + 9y².', en: '(2x)² + 2(2x)(3y) + (3y)² = 4x² + 12xy + 9y².' } }],
    themeNotes: [{ id: 's8m-tn1', theme: 'formula', title: { gu: 'નિત્યસમ ગોલ્ડન કાર્ડ', en: 'Identity Gold Card' }, highlight: 'a²−b² = (a−b)(a+b)', body: { gu: '(a±b)² = a² ± 2ab + b².', en: '(a±b)² = a² ± 2ab + b².' } }],
    readMinutes: 3, isImp: true,
  },
  // Std 9 Science
  {
    id: 'std9-sci-cell',
    slug: 'std9-science-fundamental-unit-cell',
    standard: 9, stream: 'general', subjectId: 'science', chapterNo: 5,
    title: { gu: 'સજીવનો પાયાનો એકમ: કોષ (The Cell)', en: 'The Fundamental Unit of Life: Cell' },
    quickBrief: { gu: '1665માં રોબર્ટ હુકે કોષની શોધ કરી. કણાભસૂત્રને “કોષનું પાવરહાઉસ” અને લાઇસોઝોમને “આત્મઘાતી કોથળી” કહેવાય છે.', en: 'Robert Hooke discovered cells in 1665. Mitochondria are the powerhouse; lysosomes are suicide bags.' },
    keyConcepts: [
      { term: { gu: 'કણાભસૂત્ર (Mitochondria)', en: 'Mitochondria' }, detail: { gu: 'ATP સ્વરૂપે ઊર્જા ઉત્પન્ન કરે છે.', en: 'Synthesises ATP energy currency.' } },
      { term: { gu: 'લાઇસોઝોમ', en: 'Lysosomes' }, detail: { gu: 'પાચક ઉત્સેચકો — “આત્મઘાતી કોથળી”.', en: 'Contains digestive enzymes — suicide bags.' } },
    ],
    theorySections: [{ heading: { gu: 'વનસ્પતિ કોષ vs પ્રાણી કોષ', en: 'Plant vs Animal Cell' }, body: { gu: 'વનસ્પતિ કોષમાં સેલ્યુલોઝની કોષદીવાલ, હરિતકણ અને મોટી રસધાની હોય છે.', en: 'Plant cells possess a cell wall, chloroplasts, and a large central vacuole.' } }],
    impPoints: [{ gu: 'ATP નું પૂરું નામ: એડિનોસાઈન ટ્રાયફોસ્ફેટ (Adenosine Triphosphate).', en: 'ATP = Adenosine Triphosphate.' }],
    mcqs: [
      { id: 's9s-q1', question: { gu: '“કોષનું પાવરહાઉસ” કઈ અંગિકાને કહેવામાં આવે છે?', en: 'Which organelle is known as the Powerhouse of the Cell?' }, options: [{ gu: 'રાઇબોઝોમ', en: 'Ribosome' }, { gu: 'કણાભસૂત્ર', en: 'Mitochondria' }, { gu: 'ગોલ્ગીકાય', en: 'Golgi body' }, { gu: 'લાઇસોઝોમ', en: 'Lysosome' }], correctIndex: 1, explanation: { gu: 'કણાભસૂત્ર ATP સ્વરૂપે ઊર્જા બનાવે છે.', en: 'Mitochondria generate ATP energy.' }, pyqTag: 'GSEB Std 9 & GPSC' },
      { id: 's9s-q2', question: { gu: 'પ્રોટીન સંશ્લેષણનું સ્થાન કયું છે?', en: 'Where does protein synthesis occur inside the cell?' }, options: [{ gu: 'રાઇબોઝોમ', en: 'Ribosome' }, { gu: 'રસધાની', en: 'Vacuole' }, { gu: 'કોષદીવાલ', en: 'Cell wall' }, { gu: 'હરિતકણ', en: 'Chloroplast' }], correctIndex: 0, explanation: { gu: 'રાઇબોઝોમ પ્રોટીન બનાવવાની ફેક્ટરી છે.', en: 'Ribosomes are the sites of protein synthesis.' } },
    ],
    theoryQuestions: [{ id: 's9s-t1', marks: 2, question: { gu: 'લાઇસોઝોમને આત્મઘાતી કોથળી કેમ કહેવાય છે?', en: 'Why are lysosomes called suicide bags?' }, answer: { gu: 'કોષને નુકસાન થાય ત્યારે લાઇસોઝોમ ફાટે છે અને તેના શક્તિશાળી પાચક ઉત્સેચકો પોતાના જ કોષનું પાચન કરી નાખે છે.', en: 'If a cell is damaged, lysosomes burst and their enzymes digest their own cell.' } }],
    themeNotes: [{ id: 's9s-tn1', theme: 'oneliner', title: { gu: 'કોષ અંગિકા ઉપનામો', en: 'Organelle Nicknames' }, body: { gu: 'કણાભસૂત્ર = પાવરહાઉસ | લાઇસોઝોમ = આત્મઘાતી કોથળી | રાઇબોઝોમ = પ્રોટીન ફેક્ટરી.', en: 'Mitochondria = Powerhouse | Lysosome = Suicide bag | Ribosome = Protein factory.' } }],
    readMinutes: 4, isImp: true,
  },
  // Std 10 Gujarati & English
  {
    id: 'std10-guj-grammar',
    slug: 'std10-gujarati-samas-alankar-chhand',
    standard: 10, stream: 'general', subjectId: 'gujarati', chapterNo: 1,
    title: { gu: 'ગુજરાતી વ્યાકરણ: સમાસ, અલંકાર, છંદ અને સંધિ', en: 'Gujarati Grammar: Samas, Alankar & Sandhi' },
    quickBrief: { gu: 'SSC બોર્ડમાં 16 ગુણનું રોકડું વ્યાકરણ! દ્વંદ્વ, તત્પુરુષ, કર્મધારય, બહુવ્રીહિ સમાસ અને ઉપમા-રૂપક-ઉત્પ્રેક્ષા અલંકાર.', en: 'High-scoring 16-mark SSC grammar unit covering Samas, Alankar, and Sandhi tricks.' },
    keyConcepts: [
      { term: { gu: 'ઉપમા અલંકાર', en: 'Upma Alankar' }, detail: { gu: 'જેવું, જેવી, સમાન, સમું, તુલ્ય, શી — સરખામણી દર્શક શબ્દો.', en: 'Uses comparison words like jevu, saman, sarikhu.' } },
      { term: { gu: 'ઉત્પ્રેક્ષા અલંકાર', en: 'Utpreksha Alankar' }, detail: { gu: 'જાણે, રખે, શકે — સંભાવના દર્શક શબ્દો.', en: 'Expresses imagination using jane, rakhe, shake.' } },
      { term: { gu: 'રૂપક અલંકાર', en: 'Rupak Alankar' }, detail: { gu: 'ઉપમેય અને ઉપમાનને એકરૂપ બતાવવા (દા.ત. વદન કમળ).', en: 'Direct metaphor equating subject and object.' } },
    ],
    theorySections: [{ heading: { gu: 'સમાસ ઓળખવાની 1-સેકન્ડ ટ્રિક', en: '1-Second Samas Trick' }, body: { gu: '“અને / કે” → દ્વંદ્વ (માતા-પિતા) | સંખ્યા → દ્વિગુ (નવરાત્રિ) | “જે/જેનું” → બહુવ્રીહિ (ગજાનન).', en: 'Use conjunctions: ane/ke = Dvandva, number = Dvigu, relative clause = Bahuvrihi.' } }],
    impPoints: [{ gu: '“મહાદેવ” = કર્મધારય (મહાન એવા દેવ) | “ગજાનન” = બહુવ્રીહિ (ગજનું આનન છે જેને તે).', en: 'Master Karmadharaya vs Bahuvrihi distinctions for SSC.' }],
    mcqs: [
      { id: 's10g-q1', question: { gu: '“નવરાત્રિ” કયા પ્રકારનો સમાસ છે?', en: 'Which Samas is “Navratri”?' }, options: [{ gu: 'દ્વંદ્વ', en: 'Dvandva' }, { gu: 'દ્વિગુ', en: 'Dvigu' }, { gu: 'તત્પુરુષ', en: 'Tatpurusha' }, { gu: 'અવ્યયીભાવ', en: 'Avyayibhav' }], correctIndex: 1, explanation: { gu: 'પ્રથમ પદ સંખ્યાવાચક (નવ) હોવાથી દ્વિગુ સમાસ છે.', en: 'First word is a numeral (nine) → Dvigu Samas.' }, pyqTag: 'GSEB SSC PYQ' },
      { id: 's10g-q2', question: { gu: '“હૈયું જાણે હિમાલય” — કયો અલંકાર છે?', en: 'Identify the Alankar in “Haiyu jane Himalaya”.' }, options: [{ gu: 'ઉપમા', en: 'Upma' }, { gu: 'રૂપક', en: 'Rupak' }, { gu: 'ઉત્પ્રેક્ષા', en: 'Utpreksha' }, { gu: 'વ્યાજસ્તુતિ', en: 'Vyajstuti' }], correctIndex: 2, explanation: { gu: '“જાણે” સંભાવના દર્શક શબ્દ હોવાથી ઉત્પ્રેક્ષા અલંકાર.', en: 'Word “jane” indicates Utpreksha Alankar.' }, pyqTag: 'GSEB SSC IMP' },
      { id: 's10g-q3', question: { gu: '“સૂર્ય + ઉદય” ની સાચી સંધિ કઈ?', en: 'Correct Sandhi of Surya + Uday:' }, options: [{ gu: 'સૂર્યોદય', en: 'Suryoday' }, { gu: 'સૂર્યાદય', en: 'Suryaday' }, { gu: 'સૂર્યદય', en: 'Suryaday' }, { gu: 'સૂર્યૌદય', en: 'Suryauday' }], correctIndex: 0, explanation: { gu: 'અ + ઉ = ઓ (ગુણ સંધિ) → સૂર્યોદય.', en: 'a + u = o → Suryoday.' } },
    ],
    theoryQuestions: [{ id: 's10g-t1', marks: 2, question: { gu: 'તત્પુરુષ અને કર્મધારય સમાસનો તફાવત ઉદાહરણ સાથે આપો.', en: 'Differentiate Tatpurusha and Karmadharaya Samas.' }, answer: { gu: 'તત્પુરુષમાં વિભક્તિ પ્રત્યય (દા.ત. દેશભક્તિ = દેશ માટે ભક્તિ) આવે છે; કર્મધારયમાં વિશેષણ-વિશેષ્ય સંબંધ (દા.ત. મહાત્મા = મહાન આત્મા) હોય છે.', en: 'Tatpurusha uses case prepositions; Karmadharaya has adjective-noun relationship.' } }],
    themeNotes: [{ id: 's10g-tn1', theme: 'oneliner', title: { gu: 'અલંકાર કી-વર્ડ્સ', en: 'Alankar Keywords' }, body: { gu: 'ઉપમા: જેવું/સમાન | ઉત્પ્રેક્ષા: જાણે/રખે | રૂપક: સીધી એકરૂપતા.', en: 'Upma = jevu | Utpreksha = jane | Rupak = direct metaphor.' } }],
    readMinutes: 4, isImp: true,
  },
  // Std 10 English
  {
    id: 'std10-eng-grammar',
    slug: 'std10-english-tenses-voice-reported',
    standard: 10, stream: 'general', subjectId: 'english', chapterNo: 1,
    title: { gu: 'English Grammar: Tenses, Active-Passive & Direct-Indirect', en: 'Tenses, Active-Passive Voice & Reported Speech' },
    quickBrief: { gu: 'SSC બોર્ડમાં 18+ માર્ક્સનો સૌથી સરળ વિભાગ: કાળ ઓળખ, Voice પરિવર્તન અને Indirect Speech ના Golden Rules.', en: 'High-scoring SSC English grammar covering Tenses, Voice rules, and Indirect Speech transformations.' },
    keyConcepts: [
      { term: { gu: 'Simple Present Passive', en: 'Simple Present Passive' }, detail: { gu: 'Object + am/is/are + V3 + by + Subject.', en: 'Obj + am/is/are + V3 + by + Sub.' } },
      { term: { gu: 'Simple Past Passive', en: 'Simple Past Passive' }, detail: { gu: 'Object + was/were + V3 + by + Subject.', en: 'Obj + was/were + V3 + by + Sub.' } },
    ],
    theorySections: [{ heading: { gu: 'Direct → Indirect સમય શબ્દો', en: 'Time Word Shifts' }, body: { gu: 'now → then | today → that day | tomorrow → the next day | yesterday → the previous day.', en: 'Shift proximal adverbs to distal forms in past-tense reporting.' } }],
    impPoints: [{ gu: 'Reporting verb “said to” હોય તો નિવેદનાત્મક વાક્યમાં “told” અને પ્રશ્નાર્થમાં “asked” બને.', en: 'said to → told (statements), asked (questions).' }],
    mcqs: [
      { id: 's10e-q1', question: { gu: 'Passive of “She writes a letter.” is:', en: 'Choose the passive voice of “She writes a letter.”' }, options: [{ gu: 'A letter is written by her.', en: 'A letter is written by her.' }, { gu: 'A letter was written by her.', en: 'A letter was written by her.' }, { gu: 'A letter has written by her.', en: 'A letter has written by her.' }, { gu: 'A letter writes by her.', en: 'A letter writes by her.' }], correctIndex: 0, explanation: { gu: 'Simple Present → is/am/are + V3 → “A letter is written by her.”', en: 'Present indefinite passive takes is/are + past participle.' }, pyqTag: 'GSEB SSC PYQ' },
      { id: 's10e-q2', question: { gu: 'He said, “I am busy now.” → Indirect:', en: 'Convert to indirect speech: He said, “I am busy now.”' }, options: [{ gu: 'He said that he was busy then.', en: 'He said that he was busy then.' }, { gu: 'He said that he is busy now.', en: 'He said that he is busy now.' }, { gu: 'He told that he was busy now.', en: 'He told that he was busy now.' }, { gu: 'He asked he was busy then.', en: 'He asked he was busy then.' }], correctIndex: 0, explanation: { gu: 'am → was અને now → then.', en: 'am changes to was and now changes to then.' } },
    ],
    theoryQuestions: [{ id: 's10e-t1', marks: 2, question: { gu: 'Change into Passive: “The police caught the thief.”', en: 'Change into Passive: “The police caught the thief.”' }, answer: { gu: 'The thief was caught by the police.', en: 'The thief was caught by the police.' } }],
    themeNotes: [{ id: 's10e-tn1', theme: 'formula', title: { gu: 'Passive Shortcut', en: 'Passive Formula' }, highlight: 'BE + V3 + by', body: { gu: 'Present: is/are + V3 | Past: was/were + V3 | Perfect: been + V3.', en: 'Always keep V3 (past participle) in passive voice.' } }],
    readMinutes: 3, isImp: true,
  },
  // Std 12 Science Chemistry
  {
    id: 'std12-sci-chem-solutions',
    slug: 'std12-chemistry-solutions-raoult',
    standard: 12, stream: 'science', subjectId: 'chemistry', chapterNo: 1,
    title: { gu: 'દ્રાવણો — રાઉલ્ટનો નિયમ અને સંખ્યાત્મક ગુણધર્મો', en: 'Solutions — Raoult’s Law & Colligative Properties' },
    quickBrief: { gu: 'GSHSEB ધો. 12 & GUJCET માટે રોકડા માર્ક્સ: હેન્રીનો નિયમ, રાઉલ્ટનો નિયમ, ઉત્કલનબિંદુ ઉન્નયન (ΔTb), ઠારબિંદુ અવનયન (ΔTf) અને અભિસરણ દબાણ (π = CRT).', en: 'Core physical chemistry chapter covering Henry’s & Raoult’s law plus all 4 colligative properties.' },
    keyConcepts: [
      { term: { gu: 'અભિસરણ દબાણ', en: 'Osmotic Pressure' }, detail: { gu: 'π = i·C·R·T (પ્રોટીન/પોલિમરના મોલર દળ માટે ઉત્તમ).', en: 'Best method for molar mass of polymers/proteins.' } },
      { term: { gu: 'ઠારબિંદુ અવનયન', en: 'Depression in Freezing Point' }, detail: { gu: 'ΔTf = i · Kf · m', en: 'ΔTf = i · Kf · m' } },
    ],
    theorySections: [{ heading: { gu: 'વોન્ટ હોફ અવયવ (i)', en: 'Van’t Hoff Factor (i)' }, body: { gu: 'યુરિયા/ગ્લુકોઝ માટે i = 1 | NaCl માટે i = 2 | CaCl₂ માટે i = 3 | Al₂(SO₄)₃ માટે i = 5.', en: 'Dissociation multiplies colligative properties by factor i.' } }],
    impPoints: [{ gu: 'અભિસરણ દબાણ (π) એ તાપમાન આધારિત સાંદ્રતા (M) પર આધાર રાખે છે.', en: 'Osmotic pressure uses molarity (C).' }],
    mcqs: [
      { id: 's12c-q1', question: { gu: 'નીચેનામાંથી 0.1 M કયા દ્રાવણનું ઠારબિંદુ સૌથી ઓછું હશે?', en: 'Which 0.1 M aqueous solution has the lowest freezing point?' }, options: [{ gu: 'ગ્લુકોઝ (i=1)', en: 'Glucose' }, { gu: 'NaCl (i=2)', en: 'NaCl' }, { gu: 'CaCl₂ (i=3)', en: 'CaCl₂' }, { gu: 'AlCl₃ (i=4)', en: 'AlCl₃' }], correctIndex: 3, explanation: { gu: 'i જેટલો વધુ તેટલું ΔTf વધુ અને ઠારબિંદુ સૌથી ઓછું: AlCl₃ (i=4).', en: 'Highest i (4 for AlCl₃) produces maximum freezing point depression.' }, pyqTag: 'HSC & GUJCET PYQ' },
      { id: 's12c-q2', question: { gu: 'પાણીમાં વાયુની દ્રાવ્યતા અંગેનો નિયમ કોણે આપ્યો?', en: 'Which law relates solubility of a gas in liquid to pressure?' }, options: [{ gu: 'બોઈલનો નિયમ', en: 'Boyle’s Law' }, { gu: 'હેન્રીનો નિયમ', en: 'Henry’s Law' }, { gu: 'ચાર્લ્સનો નિયમ', en: 'Charles’s Law' }, { gu: 'ફેરાડેનો નિયમ', en: 'Faraday’s Law' }], correctIndex: 1, explanation: { gu: 'હેન્રીનો નિયમ: p = KH · x.', en: 'Henry’s Law: p = KH · x.' } },
    ],
    theoryQuestions: [{ id: 's12c-t1', marks: 3, question: { gu: 'પ્રતિ-અભિસરણ (Reverse Osmosis) એટલે શું? તેનો ઉપયોગ જણાવો.', en: 'What is Reverse Osmosis? State one practical use.' }, answer: { gu: 'દ્રાવણ પર અભિસરણ દબાણ કરતાં વધુ દબાણ આપતાં શુદ્ધ દ્રાવક અર્ધપારગમ્ય પડદામાંથી બહાર આવે છે. તેનો ઉપયોગ દરિયાના ખારા પાણીના શુદ્ધિકરણ (RO Filter) માં થાય છે.', en: 'Applying pressure greater than π reverses solvent flow across semipermeable membrane — used in desalination/RO purifiers.' } }],
    themeNotes: [{ id: 's12c-tn1', theme: 'formula', title: { gu: '4 સંખ્યાત્મક સૂત્રો', en: '4 Colligative Formulas' }, highlight: 'π = iCRT · ΔTf = iKfm', body: { gu: 'Δp/p° = x₂ · ΔTb = iKbm · ΔTf = iKfm · π = iCRT.', en: 'All 4 scale directly with Van’t Hoff factor i.' } }],
    readMinutes: 5, isImp: true,
  },
  // Std 12 Commerce Statistics
  {
    id: 'std12-com-stats',
    slug: 'std12-commerce-index-numbers',
    standard: 12, stream: 'commerce', subjectId: 'statistics', chapterNo: 1,
    title: { gu: 'સૂચકાંક (Index Numbers — Laspeyres, Paasche & Fisher)', en: 'Index Numbers — Laspeyres, Paasche & Fisher' },
    quickBrief: { gu: 'ધો. 12 Commerce આંકડાશાસ્ત્રમાં 5 માર્ક્સનો નિશ્ચિત દાખલો! લાસ્પેયર (IL), પાસે (IP) અને ફિશરનો આદર્શ સૂચકાંક IF = √(IL × IP).', en: 'Guaranteed 5-mark HSC Statistics problem: Laspeyres, Paasche, and Fisher’s Ideal Index Number.' },
    keyConcepts: [
      { term: { gu: 'ફિશરનો આદર્શ સૂચકાંક', en: 'Fisher’s Ideal Index' }, detail: { gu: 'IF = √(IL × IP) — ગુણોત્તર મધ્યક!', en: 'Geometric mean of Laspeyres & Paasche.' } },
      { term: { gu: 'આધાર વર્ષનો સૂચકાંક', en: 'Base Year Index' }, detail: { gu: 'હંમેશાં 100 ગણવામાં આવે છે.', en: 'Always taken as 100.' } },
    ],
    theorySections: [{ heading: { gu: 'ફિશરને આદર્શ સૂચકાંક કેમ કહેવાય?', en: 'Why Fisher is Ideal' }, body: { gu: 'તે સમય વિપર્યાસ (Time Reversal) અને પદ વિપર્યાસ (Factor Reversal) બંને કસોટીઓનું સમાધાન કરે છે.', en: 'Satisfies both Time Reversal and Factor Reversal tests.' } }],
    impPoints: [{ gu: 'લાસ્પેયરમાં આધાર વર્ષનો જથ્થો (q₀) અને પાસેમાં ચાલુ વર્ષનો જથ્થો (q₁) વપરાય છે.', en: 'Laspeyres uses q₀; Paasche uses q₁.' }],
    mcqs: [
      { id: 's12st-q1', question: { gu: 'જો IL = 160 અને IP = 90 હોય, તો ફિશરનો સૂચકાંક (IF) કેટલો થાય?', en: 'If IL = 160 and IP = 90, find Fisher’s Index IF:' }, options: [{ gu: '120', en: '120' }, { gu: '125', en: '125' }, { gu: '130', en: '130' }, { gu: '144', en: '144' }], correctIndex: 0, explanation: { gu: 'IF = √(160 × 90) = √14400 = 120.', en: '√(160 × 90) = √14400 = 120.' }, pyqTag: 'HSC Com 2024 Pattern' },
      { id: 's12st-q2', question: { gu: 'આધાર વર્ષનો સૂચકાંક કેટલો હોય છે?', en: 'The index number for the base year is always:' }, options: [{ gu: '0', en: '0' }, { gu: '1', en: '1' }, { gu: '100', en: '100' }, { gu: '1000', en: '1000' }], correctIndex: 2, explanation: { gu: 'આધાર વર્ષને પ્રમાણભૂત 100 તરીકે લેવામાં આવે છે.', en: 'Standard base index equals 100.' } },
    ],
    theoryQuestions: [{ id: 's12st-t1', marks: 2, question: { gu: 'ફિશરના સૂચકાંકને આદર્શ સૂચકાંક શા માટે કહે છે?', en: 'Why is Fisher’s index number called an ideal index number?' }, answer: { gu: 'કારણ કે તેમાં બંને વર્ષના જથ્થાનો ઉપયોગ થાય છે અને તે સમય વિપર્યાસ તથા પદ વિપર્યાસ બંને કસોટીનું સમાધાન કરે છે.', en: 'It uses both base and current year weights and passes both Time and Factor Reversal tests.' } }],
    themeNotes: [{ id: 's12st-tn1', theme: 'formula', title: { gu: 'સૂચકાંક ટ્રિક', en: 'Index Trick' }, highlight: 'IF = √(IL × IP)', body: { gu: 'IL → q₀ (1000) | IP → q₁ (1101).', en: 'Remember 1000 for Laspeyres, 1101 for Paasche!' } }],
    readMinutes: 4, isImp: true,
  },
  // Std 12 Arts History
  {
    id: 'std12-arts-history-gandhi',
    slug: 'std12-arts-mahagujarat-gandhi',
    standard: 12, stream: 'arts', subjectId: 'history', chapterNo: 10,
    title: { gu: 'મહાગુજરાત આંદોલન અને ગુજરાતની સ્થાપના (1960)', en: 'Mahagujarat Movement & Formation of Gujarat (1960)' },
    quickBrief: { gu: 'ઈન્દુલાલ યાજ્ઞિકના નેતૃત્વ હેઠળ 1956–1960 દરમિયાન ચાલેલા મહાગુજરાત આંદોલનના પરિણામે 1 મે 1960ના રોજ ગુજરાત રાજ્યની સ્થાપના થઈ.', en: 'Led by Indulal Yagnik (1956–1960), the Mahagujarat Movement culminated in the formation of Gujarat on 1 May 1960.' },
    keyConcepts: [
      { term: { gu: 'સ્થાપના દિવસ', en: 'Foundation Day' }, detail: { gu: '1 મે 1960 (પ્રથમ મુખ્યમંત્રી: ડૉ. જીવરાજ મહેતા).', en: '1 May 1960 (First CM: Dr. Jivraj Mehta).' } },
      { term: { gu: 'પ્રથમ રાજ્યપાલ', en: 'First Governor' }, detail: { gu: 'મહેંદી નવાઝ જંગ.', en: 'Mehdi Nawaz Jung.' } },
    ],
    theorySections: [{ heading: { gu: 'મહાગુજરાત જનતા પરિષદ', en: 'Key Leadership' }, body: { gu: '8 ઓગસ્ટ 1956ના રોજ અમદાવાદમાં ગોળીબાર બાદ ઈન્દુલાલ યાજ્ઞિકના નેતૃત્વમાં જનતા પરિષદની રચના થઈ.', en: 'Indulal Yagnik (“Indu Chacha”) spearheaded the peaceful people’s movement.' } }],
    impPoints: [{ gu: 'ગુજરાતની સ્થાપનાનું ઉદ્ઘાટન સાબરમતી આશ્રમ ખાતે રવિશંકર મહારાજના હસ્તે થયું હતું.', en: 'Inaugurated by Ravishankar Maharaj at Sabarmati Ashram.' }],
    mcqs: [
      { id: 's12h-q1', question: { gu: 'ગુજરાત રાજ્યની સ્થાપના કઈ તારીખે થઈ હતી?', en: 'When was the state of Gujarat formally formed?' }, options: [{ gu: '1 મે 1956', en: '1 May 1956' }, { gu: '1 મે 1960', en: '1 May 1960' }, { gu: '15 ઓગસ્ટ 1960', en: '15 Aug 1960' }, { gu: '26 જાન્યુઆરી 1961', en: '26 Jan 1961' }], correctIndex: 1, explanation: { gu: '1 મે 1960ના રોજ દ્વિભાષી મુંબઈ રાજ્યમાંથી ગુજરાત અને મહારાષ્ટ્ર અલગ પડ્યા.', en: 'Gujarat separated from bilingual Bombay State on 1 May 1960.' }, pyqTag: 'HSC Arts & GPSC' },
      { id: 's12h-q2', question: { gu: 'ગુજરાતના પ્રથમ મુખ્યમંત્રી કોણ હતા?', en: 'Who was the first Chief Minister of Gujarat?' }, options: [{ gu: 'ઈન્દુલાલ યાજ્ઞિક', en: 'Indulal Yagnik' }, { gu: 'ડૉ. જીવરાજ મહેતા', en: 'Dr. Jivraj Mehta' }, { gu: 'બળવંતરાય મહેતા', en: 'Balwantrai Mehta' }, { gu: 'હિતેન્દ્ર દેસાઈ', en: 'Hitendra Desai' }], correctIndex: 1, explanation: { gu: 'ડૉ. જીવરાજ મહેતા ગુજરાતના પ્રથમ મુખ્યમંત્રી બન્યા હતા.', en: 'Dr. Jivraj Mehta served as Gujarat’s first CM.' }, pyqTag: 'IMP Board & Police' },
    ],
    theoryQuestions: [{ id: 's12h-t1', marks: 3, question: { gu: 'મહાગુજરાત આંદોલનમાં ઈન્દુલાલ યાજ્ઞિકની ભૂમિકા જણાવો.', en: 'Describe Indulal Yagnik’s role in the Mahagujarat Movement.' }, answer: { gu: 'ઈન્દુલાલ યાજ્ઞિક (“ઈન્દુચાચા”) એ મહાગુજરાત જનતા પરિષદનું નેતૃત્વ કરી ગુજરાતી ભાષી લોકો માટે અલગ રાજ્યની માંગને શાંતિપૂર્ણ જનઆંદોલન બનાવ્યું અને 1 મે 1960 ના રોજ સફળતા અપાવી.', en: 'Indulal Yagnik led the Mahagujarat Janata Parishad, uniting Gujarati speakers to achieve statehood on 1 May 1960.' } }],
    themeNotes: [{ id: 's12h-tn1', theme: 'timeline', title: { gu: 'ગુજરાત સ્થાપના ટાઇમલાઇન', en: 'Gujarat 1960 Milestones' }, body: { gu: '8 ઓગસ્ટ 1956: આંદોલન · 1 મે 1960: સ્થાપના · પ્રથમ પાટનગર: અમદાવાદ.', en: '1956: Movement begins · 1 May 1960: Statehood · First capital: Ahmedabad.' } }],
    readMinutes: 4, isImp: true,
  },
];
