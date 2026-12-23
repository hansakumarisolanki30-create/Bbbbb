import { BoardChapter, BoardMcq, BoardStandard, BoardStream, ThemeNoteCard, TheoryQuestion } from '../types/gshseb';
import { BOARD_SUBJECTS } from './gshsebCatalog';
import { COMPLETE_SYLLABUS_ROADMAP } from './gshsebSyllabusAll';

function slugifyPart(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

interface SubjectProfile {
  domainGu: string;
  domainEn: string;
  focusGu: string;
  focusEn: string;
  methodGu: string;
  methodEn: string;
  examTipGu: string;
  examTipEn: string;
  paperPatternGu: string;
  paperPatternEn: string;
}

function getSubjectProfile(subjectId: string): SubjectProfile {
  const key = subjectId.toLowerCase();
  if (key.includes('math') || key.includes('stat')) {
    return {
      domainGu: 'સૂત્ર, પ્રમેય અને સ્ટેપ-બાય-સ્ટેપ દાખલા',
      domainEn: 'Formulas, Theorems & Step-by-Step Numericals',
      focusGu: 'મૂળભૂત સૂત્રોની સાબિતી, એકમોની સુસંગતતા અને ઝડપી ગણતરી પદ્ધતિઓ',
      focusEn: 'core formula derivations, unit consistency, and structured problem-solving steps',
      methodGu: 'દરેક દાખલામાં આપેલી વિગત → સૂત્ર → કિંમત મૂકી ગણતરી → અંતિમ એકમ સાથે જવાબ',
      methodEn: 'Given Data → Formula → Stepwise Substitution → Final Answer with Units',
      examTipGu: 'બોર્ડ/સ્કૂલ પરીક્ષામાં સાચું સૂત્ર અને દરેક પગલું લખવાથી પાર્શિયલ માર્ક્સ પણ સુનિશ્ચિત થાય છે.',
      examTipEn: 'Writing the correct formula and every intermediate step secures full step-marking in board exams.',
      paperPatternGu: 'MCQ + 2/3/4 ગુણના દાખલાઓ',
      paperPatternEn: 'MCQs + 2/3/4 mark numerical problems',
    };
  }
  if (key.includes('phys') || key.includes('chem') || key.includes('bio') || key === 'science') {
    return {
      domainGu: 'વૈજ્ઞાનિક સિદ્ધાંતો, આકૃતિઓ અને સમીકરણો',
      domainEn: 'Scientific Principles, Diagrams & Equations',
      focusGu: 'વ્યાખ્યાઓ, નિયમો, રાસાયણિક/ભૌતિક સમીકરણો અને નામનિર્દેશિત આકૃતિઓ',
      focusEn: 'definitions, laws, balanced equations, and neatly labelled diagrams',
      methodGu: 'ખ્યાલ સમજૂતી → પ્રયોગ/સમીકરણ → રોજિંદા જીવનમાં ઉપયોગ → આકૃતિ સાથે રિવિઝન',
      methodEn: 'Concept → Principle/Equation → Practical Application → Labelled Diagram Revision',
      examTipGu: 'વ્યાખ્યામાં SI એકમ, રાસાયણિક સંતુલન અને આકૃતિના નામનિર્દેશન ખાસ ચકાસો.',
      examTipEn: 'Always verify SI units, balanced chemical equations, and diagram labels before submitting.',
      paperPatternGu: 'MCQ + કારણ આપો + તફાવત + આકૃતિ સાથે વિસ્તૃત પ્રશ્નો',
      paperPatternEn: 'MCQs + Give Reasons + Differences + Diagram-based long answers',
    };
  }
  if (key.includes('guj') || key.includes('hin') || key.includes('san') || key.includes('eng')) {
    return {
      domainGu: 'ગદ્ય-પદ્ય સમજૂતી, વ્યાકરણ અને લેખન કૌશલ્ય',
      domainEn: 'Prose-Poetry Analysis, Grammar & Writing Skills',
      focusGu: 'પાઠ/કાવ્યનો સારાંશ, લેખક-કવિ પરિચય, શબ્દાર્થ, વ્યાકરણના નિયમો અને પ્રશ્નોત્તરી',
      focusEn: 'chapter summary, author/poet context, vocabulary, grammar rules, and structured Q&A',
      methodGu: 'પરિચય → ફકરા/પંક્તિવાર અર્થ → વ્યાકરણ/શબ્દાર્થ → સ્વાધ્યાય અને લેખન અભ્યાસ',
      methodEn: 'Context → Paragraph/Stanza Explanation → Vocabulary & Grammar → Exercise Practice',
      examTipGu: 'જોડણીશુદ્ધિ, વિરામચિહ્નો અને લેખક/કવિનું સાચું નામ લખવાથી ભાષા વિભાગમાં ઊંચા ગુણ મળે છે.',
      examTipEn: 'Check spelling, punctuation, and exact author/poet names to maximize language scores.',
      paperPatternGu: 'MCQ + ટૂંકા/સવિસ્તાર પ્રશ્નો + વ્યાકરણ + લેખન',
      paperPatternEn: 'MCQs + Comprehension + Grammar + Composition',
    };
  }
  if (key.includes('acc') || key === 'ba' || key.includes('spcc') || key.includes('econ')) {
    return {
      domainGu: 'વાણિજ્ય નિયમો, હિસાબી પદ્ધતિ અને કેસ સ્ટડી',
      domainEn: 'Commercial Rules, Accounting Format & Case Analysis',
      focusGu: 'વ્યાખ્યાઓ, આમનોંધ/ખાતાનું ફોર્મેટ, તફાવતના મુદ્દા અને આર્થિક/વ્યાપારિક અર્થઘટન',
      focusEn: 'definitions, proper tabular/journal formats, distinctions, and practical business logic',
      methodGu: 'સિદ્ધાંત → ફોર્મેટ/નિયમ → ઉદાહરણ સાથે સમજૂતી → તફાવત અને મુદ્દાસર જવાબ',
      methodEn: 'Concept → Format/Rule → Worked Illustration → Point-wise Distinctions',
      examTipGu: 'ઉધાર-જમા નિયમો, પત્રકનું શીર્ષક અને તફાવતના આધાર મુદ્દા સ્પષ્ટ લખો.',
      examTipEn: 'Clearly label headings, debit/credit columns, and basis-of-difference rows.',
      paperPatternGu: 'MCQ + ટૂંકા મુદ્દા + દાખલા/ફોર્મેટ + વિસ્તૃત પ્રશ્નો',
      paperPatternEn: 'MCQs + Short Points + Formats/Sums + Long Answers',
    };
  }
  if (key.includes('comp')) {
    return {
      domainGu: 'હાર્ડવેર, સોફ્ટવેર, શોર્ટકટ કી અને કોડિંગ લોજિક',
      domainEn: 'Hardware, Software, Shortcut Keys & Coding Logic',
      focusGu: 'મેનુ/ટૂલબાર કાર્યો, ફાઇલ એક્સટેન્શન, શોર્ટકટ કી, HTML/C/Calc સિન્ટેક્સ',
      focusEn: 'menu options, file extensions, keyboard shortcuts, and command/code syntax',
      methodGu: 'મૂળ ખ્યાલ → કમાન્ડ/સિન્ટેક્સ → આઉટપુટ ઉદાહરણ → પ્રેક્ટિકલ MCQ અભ્યાસ',
      methodEn: 'Core Concept → Command/Syntax → Sample Output → Practical MCQ Drill',
      examTipGu: 'ફાઇલ એક્સટેન્શન, શોર્ટકટ કી અને HTML ટેગના બંધ ટેગ (closing tags) ખાસ યાદ રાખો.',
      examTipEn: 'Memorize file extensions, shortcut keys, and exact closing tags or syntax.',
      paperPatternGu: 'OMR / MCQ + પ્રેક્ટિકલ કમાન્ડ પ્રશ્નો',
      paperPatternEn: 'MCQs + Practical syntax & output questions',
    };
  }
  return {
    domainGu: 'ઐતિહાસિક/ભૌગોલિક/સામાજિક તથ્યો અને મુદ્દાસર વિશ્લેષણ',
    domainEn: 'Factual Concepts, Context & Structured Analysis',
    focusGu: 'મૂળ ઘટનાક્રમ, વ્યાખ્યાઓ, કારણો-પરિણામો અને મહત્વપૂર્ણ શબ્દાવલિ',
    focusEn: 'core definitions, timelines, causes-effects, and structured bullet arguments',
    methodGu: 'પ્રસ્તાવના → મુખ્ય મુદ્દાઓ → કારણ અને અસર → પરીક્ષાલક્ષી સારાંશ',
    methodEn: 'Introduction → Key Points → Cause & Effect → Exam Summary',
    examTipGu: 'લાંબા જવાબોને હંમેશા હેડિંગ અને બુલેટ પોઇન્ટ્સમાં લખવાથી ચકાસણી સરળ બને છે.',
    examTipEn: 'Always structure long answers with clear subheadings and numbered bullet points.',
    paperPatternGu: 'MCQ + એક વાક્યના જવાબ + ટૂંકનોંધ + વિસ્તૃત પ્રશ્નો',
    paperPatternEn: 'MCQs + One-liners + Short Notes + Essay-type answers',
  };
}

function buildGeneratedChapter(
  standard: BoardStandard,
  stream: BoardStream,
  subjectId: string,
  subjectNameGu: string,
  subjectNameEn: string,
  chapterNo: number,
  titleGu: string,
  titleEn: string,
  weightageGu: string,
  weightageEn: string,
  isImp: boolean,
): BoardChapter {
  const id = `gen-std${standard}-${stream}-${subjectId}-ch${chapterNo}`;
  const slug = `std${standard}-${subjectId}-ch${chapterNo}-${slugifyPart(titleEn || `chapter-${chapterNo}`)}`;
  const profile = getSubjectProfile(subjectId);

  const mcqs: BoardMcq[] = [
    {
      id: `${id}-m1`,
      question: {
        gu: `ધોરણ ${standard} ${subjectNameGu} માં પ્રકરણ ${chapterNo} (“${titleGu}”) ના અભ્યાસ માટે સૌથી મહત્વપૂર્ણ બાબત કઈ છે?`,
        en: `Which focus area is most essential when studying Std ${standard} ${subjectNameEn} Chapter ${chapterNo} (“${titleEn}”)?`,
      },
      options: [
        { gu: profile.domainGu, en: profile.domainEn },
        { gu: 'ફક્ત પ્રકરણનું નામ ગોખવું', en: 'Memorizing only the chapter heading' },
        { gu: 'આકૃતિ અને વ્યાખ્યાઓને છોડી દેવી', en: 'Skipping definitions and diagrams' },
        { gu: 'સ્વાધ્યાયની પ્રેક્ટિસ વગર પરીક્ષા આપવી', en: 'Attempting exams without exercise practice' },
      ],
      correctIndex: 0,
      explanation: {
        gu: `“${titleGu}” પ્રકરણ ${subjectNameGu} વિષયનું હોવાથી તેમાં ${profile.focusGu} પર ખાસ ધ્યાન આપવું જોઈએ.`,
        en: `For ${subjectNameEn} (${titleEn}), mastering ${profile.focusEn} delivers the strongest exam performance.`,
      },
      pyqTag: `Std ${standard} Study Guide`,
      difficulty: 'easy',
    },
    {
      id: `${id}-m2`,
      question: {
        gu: `પ્રકરણ ${chapterNo} (“${titleGu}”) ના જવાબ લખતી વખતે કઈ પદ્ધતિ સૌથી વધુ ગુણ અપાવે છે?`,
        en: `Which answer-writing structure works best for Chapter ${chapterNo} (“${titleEn}”) in exams?`,
      },
      options: [
        { gu: 'કોઈ પણ ક્રમ વગર ફકરાઓ લખવા', en: 'Unstructured paragraphs without headings' },
        { gu: profile.methodGu, en: profile.methodEn },
        { gu: 'ફક્ત એક શબ્દમાં જવાબ આપવો', en: 'Single-word replies for long questions' },
        { gu: 'મહત્વના મુદ્દાઓને અન્ડરલાઇન ન કરવા', en: 'Omitting key terms and final conclusions' },
      ],
      correctIndex: 1,
      explanation: {
        gu: `${subjectNameGu} પરીક્ષામાં આદર્શ ક્રમ: ${profile.methodGu}.`,
        en: `Recommended presentation sequence for ${subjectNameEn}: ${profile.methodEn}.`,
      },
      difficulty: 'medium',
    },
    {
      id: `${id}-m3`,
      question: {
        gu: `GCERT ધોરણ ${standard} ના અભ્યાસક્રમમાં પ્રકરણ ${chapterNo} (“${titleGu}”) કયા વિષય હેઠળ આવે છે?`,
        en: `Under which GCERT Std ${standard} subject is Chapter ${chapterNo} (“${titleEn}”) prescribed?`,
      },
      options: [
        { gu: `${subjectNameGu} (પ્રકરણ ${chapterNo})`, en: `${subjectNameEn} (Chapter ${chapterNo})` },
        { gu: 'શારીરિક શિક્ષણ', en: 'Physical Education' },
        { gu: 'ચિત્રકામ પ્રેક્ટિકલ', en: 'Drawing Practical' },
        { gu: 'વર્તમાન પ્રવાહો માત્ર', en: 'Current Events Only' },
      ],
      correctIndex: 0,
      explanation: {
        gu: `“${titleGu}” એ GCERT ધોરણ ${standard} ના ${subjectNameGu} વિષયની અનુક્રમણિકાનો સત્તાવાર ભાગ છે.`,
        en: `“${titleEn}” belongs to the Std ${standard} ${subjectNameEn} textbook index.`,
      },
      difficulty: 'easy',
    },
    {
      id: `${id}-m4`,
      question: {
        gu: `“${titleGu}” પ્રકરણના લાસ્ટ-મિનિટ રિવિઝન માટે નીચેનામાંથી કયો અભિગમ સાચો છે?`,
        en: `Which approach is recommended for last-minute revision of “${titleEn}”?`,
      },
      options: [
        { gu: 'પરીક્ષા પહેલા આખી ચોપડી નવી શરૂ કરવી', en: 'Starting unrelated chapters just before the exam' },
        { gu: 'મહત્વના મુદ્દા, MCQ અને ટૂંકા પ્રશ્નોનું ઝડપી પુનરાવર્તન', en: 'Reviewing key concepts, MCQs & short Q&A summary' },
        { gu: 'રિવિઝન નોટ્સ ન બનાવવી', en: 'Avoiding summary sheets completely' },
        { gu: 'સમય મર્યાદા વગર વાંચન કરવું', en: 'Reading without timed practice' },
      ],
      correctIndex: 1,
      explanation: {
        gu: profile.examTipGu,
        en: profile.examTipEn,
      },
      difficulty: 'medium',
    },
  ];

  const theoryQuestions: TheoryQuestion[] = [
    {
      id: `${id}-t1`,
      marks: 2,
      question: {
        gu: `પ્રકરણ ${chapterNo} “${titleGu}” નો મુખ્ય ઉદ્દેશ્ય અને અભ્યાસ ક્ષેત્ર ટૂંકમાં સમજાવો.`,
        en: `Briefly explain the core objective and scope of Chapter ${chapterNo}: “${titleEn}”.`,
      },
      answer: {
        gu: `GCERT ધોરણ ${standard} ${subjectNameGu} નું પ્રકરણ “${titleGu}” વિદ્યાર્થીઓને ${profile.focusGu} ની પાયાની અને પરીક્ષાલક્ષી સમજ આપે છે. તે ${weightageGu} મુજબ મહત્વપૂર્ણ છે.`,
        en: `Chapter ${chapterNo} (“${titleEn}”) in Std ${standard} ${subjectNameEn} builds strong conceptual clarity around ${profile.focusEn}, aligned with ${weightageEn}.`,
      },
      pyqTag: isImp ? 'IMP 2 Marks' : 'Short Q',
    },
    {
      id: `${id}-t2`,
      marks: 2,
      question: {
        gu: `“${titleGu}” પ્રકરણમાંથી પરીક્ષામાં પુછાતા ટૂંકા પ્રશ્નો માટે કઈ બાબતો યાદ રાખવી?`,
        en: `What key points should you revise for 2-mark questions from “${titleEn}”?`,
      },
      answer: {
        gu: `1. પ્રકરણની મુખ્ય વ્યાખ્યાઓ/શબ્દાર્થ/સૂત્રો યાદ રાખો.\n2. ${profile.examTipGu}`,
        en: `1. Memorize key definitions, terminology, and core formulas.\n2. ${profile.examTipEn}`,
      },
      pyqTag: 'Revision Q',
    },
    {
      id: `${id}-t3`,
      marks: 3,
      question: {
        gu: `“${titleGu}” વિષયવસ્તુનો મુદ્દાસર સારાંશ અને તેની પરીક્ષાલક્ષી રજૂઆત પદ્ધતિ લખો.`,
        en: `Write a structured summary and exam presentation plan for “${titleEn}”.`,
      },
      answer: {
        gu: `• પરિચય: પ્રકરણ ${chapterNo} (“${titleGu}”) એ ${subjectNameGu} ના મૂળ અભ્યાસક્રમનો આધારસ્તંભ છે.\n• રજૂઆત ક્રમ: ${profile.methodGu}.\n• ગુણ પ્રાપ્તિ: પરીક્ષામાં ${profile.paperPatternGu} સ્વરૂપે પ્રશ્નો પુછાય છે, માટે દરેક મુદ્દાને સ્પષ્ટ શીર્ષક સાથે લખો.`,
        en: `• Introduction: Chapter ${chapterNo} (“${titleEn}”) anchors core learning in ${subjectNameEn}.\n• Structure: ${profile.methodEn}.\n• Scoring Focus: Exams commonly test this unit via ${profile.paperPatternEn}.`,
      },
      pyqTag: isImp ? 'BOARD IMP 3 Marks' : 'Long Q',
    },
    {
      id: `${id}-t4`,
      marks: 4,
      question: {
        gu: `ધોરણ ${standard} ના વિદ્યાર્થીઓએ “${titleGu}” પ્રકરણની સંપૂર્ણ તૈયારી માટે 4-પગલાંની બુક-રિવિઝન યોજના સમજાવો.`,
        en: `Outline a 4-step textbook revision plan to master “${titleEn}” for Std ${standard} exams.`,
      },
      answer: {
        gu: `1. અનુક્રમણિકા મુજબ પ્રકરણના તમામ મુખ્ય શીર્ષકો વાંચી મૂળ ખ્યાલ સમજો.\n2. ${profile.focusGu} ને તમારી નોટબુકમાં હાઇલાઇટ કરી લખો.\n3. પ્રકરણના સ્વાધ્યાય પ્રશ્નો અને ઓછામાં ઓછા 4–10 MCQs ટાઇમર સાથે ઉકેલો.\n4. અંતે રિવિઝન નોટ્સ અને ભૂલ થયેલા પ્રશ્નોનું પુનરાવર્તન કરો.`,
        en: `1. Read every textbook subheading to grasp the overall flow of “${titleEn}”.\n2. Highlight ${profile.focusEn} in your personal notebook.\n3. Solve textbook exercises and timed MCQs from this unit.\n4. Revisit revision notes and review any incorrect answers before the exam.`,
      },
      pyqTag: '4 Marks Guide',
    },
  ];

  const themeNotes: ThemeNoteCard[] = [
    {
      id: `${id}-th1`,
      theme: 'concept',
      title: { gu: `મુખ્ય ખ્યાલ — Ch. ${chapterNo}`, en: `Core Concept — Ch. ${chapterNo}` },
      body: { gu: profile.focusGu, en: profile.focusEn },
      highlight: `STD ${standard}`,
    },
    {
      id: `${id}-th2`,
      theme: 'trap',
      title: { gu: 'પરીક્ષા ટિપ / સાવચેતી', en: 'Exam Tip / Watch Out' },
      body: { gu: profile.examTipGu, en: profile.examTipEn },
      highlight: isImp ? 'IMP' : 'TIP',
    },
    {
      id: `${id}-th3`,
      theme: 'oneliner',
      title: { gu: 'ઝડપી રિવિઝન ફોર્મેટ', en: 'Quick Revision Flow' },
      body: { gu: profile.methodGu, en: profile.methodEn },
      highlight: `Ch ${chapterNo}`,
    },
  ];

  return {
    id,
    slug,
    standard,
    stream,
    subjectId,
    chapterNo,
    title: { gu: titleGu, en: titleEn },
    quickBrief: {
      gu: `GCERT ધોરણ ${standard} ${subjectNameGu} — પ્રકરણ ${chapterNo}: “${titleGu}” ની બુક-ટાઇપ સ્ટડી ગાઇડ. આ પ્રકરણમાં સારાંશ, વિગતવાર તૈયારી નોટ્સ, સ્વાધ્યાય Q&A, IMP પ્રશ્નો, MCQs અને લાસ્ટ-મિનિટ રિવિઝન સામેલ છે.`,
      en: `Book-style study guide for GCERT Std ${standard} ${subjectNameEn} — Chapter ${chapterNo}: “${titleEn}”. Includes overview, structured study notes, textbook Q&A framework, IMP questions, MCQs, and last-minute revision cards.`,
    },
    keyConcepts: [
      { term: { gu: 'અભ્યાસ કેન્દ્ર', en: 'Study Focus' }, detail: { gu: profile.domainGu, en: profile.domainEn } },
      { term: { gu: 'પરીક્ષા પેટર્ન', en: 'Exam Pattern' }, detail: { gu: profile.paperPatternGu, en: profile.paperPatternEn } },
      { term: { gu: 'જવાબ માળખું', en: 'Answer Structure' }, detail: { gu: profile.methodGu, en: profile.methodEn } },
      { term: { gu: 'અગત્યતા', en: 'Priority' }, detail: { gu: isImp ? 'બોર્ડ/વાર્ષિક પરીક્ષા માટે IMP પ્રકરણ' : 'મૂળભૂત પાયાના ખ્યાલ માટે જરૂરી', en: isImp ? 'High-priority IMP chapter for exams' : 'Essential foundational syllabus unit' } },
    ],
    theorySections: [
      {
        heading: { gu: `1. પ્રકરણ પરિચય — ${titleGu}`, en: `1. Chapter Introduction — ${titleEn}` },
        body: {
          gu: `આ પ્રકરણ GCERT / GSHSEB ધોરણ ${standard} ના ${subjectNameGu} વિષયની સત્તાવાર અનુક્રમણિકાનો ભાગ છે (${weightageGu}). પરીક્ષામાં સારા ગુણ મેળવવા માટે પ્રકરણના મૂળ હેતુ અને મુખ્ય મુદ્દાઓની સ્પષ્ટ સમજ જરૂરી છે.`,
          en: `This chapter is part of the official GCERT / GSHSEB Std ${standard} ${subjectNameEn} textbook index (${weightageEn}). Understanding its foundational concepts builds accuracy across both objective and descriptive sections.`,
        },
      },
      {
        heading: { gu: '2. મુખ્ય મુદ્દાઓ અને અભ્યાસ પદ્ધતિ', en: '2. Core Concepts & Study Approach' },
        body: {
          gu: `“${titleGu}” ની તૈયારી કરતી વખતે ${profile.focusGu} પર ખાસ ભાર મૂકો. દરેક પેટા-મુદ્દાને સમજીને ટૂંકી નોટ્સ બનાવો.`,
          en: `While preparing “${titleEn}”, prioritize ${profile.focusEn}. Summarize each textbook subheading into concise revision bullets.`,
        },
        bullets: [
          { gu: `રજૂઆત પદ્ધતિ: ${profile.methodGu}`, en: `Presentation Method: ${profile.methodEn}` },
          { gu: `પ્રશ્ન પ્રકાર: ${profile.paperPatternGu}`, en: `Question Format: ${profile.paperPatternEn}` },
          { gu: 'પાઠ્યપુસ્તકના ઉદાહરણો અને સ્વાધ્યાયના બધા પ્રશ્નો જાતે લખીને પ્રેક્ટિસ કરો.', en: 'Practice every textbook example and end-of-chapter exercise in writing.' },
        ],
      },
      {
        heading: { gu: '3. પરીક્ષાલક્ષી માર્ગદર્શન અને સ્કોરિંગ ટિપ્સ', en: '3. Exam Scoring Guide & Tips' },
        body: {
          gu: profile.examTipGu,
          en: profile.examTipEn,
        },
        bullets: [
          { gu: 'સમય મર્યાદા સાથે આ પ્રકરણનો MCQ ટેસ્ટ આપો અને ખોટા પડેલા પ્રશ્નો બુકમાર્ક કરો.', en: 'Attempt the timed Chapter Test and bookmark tricky questions for revision.' },
          { gu: 'લાસ્ટ-મિનિટ રિવિઝન માટે આ પ્રકરણના થીમ કાર્ડ અને 2-માર્કના પ્રશ્નો વાંચો.', en: 'Use the Revision Notes tab and 2-mark answers for rapid exam-eve recall.' },
        ],
      },
    ],
    impPoints: [
      { gu: `પ્રકરણ ${chapterNo}: “${titleGu}” (${subjectNameGu} — ધોરણ ${standard})`, en: `Chapter ${chapterNo}: “${titleEn}” (${subjectNameEn} — Std ${standard})` },
      { gu: profile.focusGu, en: profile.focusEn },
      { gu: profile.methodGu, en: profile.methodEn },
      { gu: profile.examTipGu, en: profile.examTipEn },
    ],
    mcqs,
    theoryQuestions,
    themeNotes,
    readMinutes: 5,
    isImp,
    textbookEdition: 'BharatGyanPath Book-Style Study Guide (GCERT Index Aligned)',
  };
}

export function buildCompleteBookChapters(baseChapters: BoardChapter[]): BoardChapter[] {
  const subjectMap = new Map(BOARD_SUBJECTS.map((s) => [s.id, s]));
  const existingByKey = new Map<string, BoardChapter>();
  for (const ch of baseChapters) {
    existingByKey.set(`${ch.standard}|${ch.stream}|${ch.subjectId}|${ch.chapterNo}`, ch);
  }

  const allChapters: BoardChapter[] = [...baseChapters];

  for (const entry of COMPLETE_SYLLABUS_ROADMAP) {
    const subj = subjectMap.get(entry.subjectId);
    const subjGu = subj?.name.gu ?? entry.subjectId;
    const subjEn = subj?.name.en ?? entry.subjectId;

    for (const chItem of entry.chapters) {
      const key = `${entry.standard}|${entry.stream}|${entry.subjectId}|${chItem.no}`;
      if (existingByKey.has(key)) continue;

      const generated = buildGeneratedChapter(
        entry.standard,
        entry.stream,
        entry.subjectId,
        subjGu,
        subjEn,
        chItem.no,
        chItem.gu,
        chItem.en,
        entry.weightageNote.gu,
        entry.weightageNote.en,
        Boolean(chItem.imp),
      );
      existingByKey.set(key, generated);
      allChapters.push(generated);
    }
  }

  return allChapters.sort((a, b) => {
    if (a.standard !== b.standard) return a.standard - b.standard;
    if (a.stream !== b.stream) return a.stream.localeCompare(b.stream);
    if (a.subjectId !== b.subjectId) return a.subjectId.localeCompare(b.subjectId);
    return a.chapterNo - b.chapterNo;
  });
}
