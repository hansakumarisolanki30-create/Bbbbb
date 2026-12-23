import { BoardChapter } from '../types/gshseb';

export const ALL_EXTRA_SUBJECT_CHAPTERS: BoardChapter[] = [
  // ============== HINDI (STD 6–10 & ARTS) ==============
  {
    id: 'std6-hin-1',
    slug: 'std6-hindi-dayalu-shikari-ch1',
    standard: 6,
    stream: 'general',
    subjectId: 'hindi',
    chapterNo: 1,
    textbookEdition: 'GCERT Std 6 Hindi (SL) — 2025-26',
    title: { gu: 'दयालु शिकारी (चित्रपाठ) & हिंदी व्याकरण आधार', en: 'Dayalu Shikari & Hindi Grammar Basics' },
    quickBrief: {
      gu: 'इस चित्रपाठ में एक शिकारी हिरनी को घायल करने के बाद अपने कृत्य पर पछतावा करता है और उसकी सेवा कर उसे बचाता है। मुख्य संदेश: जीव-दया एवं करुणा।',
      en: 'A hunter injures a deer, feels remorse, rescues and nurses it back to health. Core moral: compassion towards all living beings.',
    },
    keyConcepts: [
      { term: { gu: 'मुख्य संदेश', en: 'Central Moral' }, detail: { gu: 'मनुष्य को जीवों के प्रति दया और संवेदना रखनी चाहिए।', en: 'Kindness and empathy toward animals and nature.' } },
      { term: { gu: 'संज्ञा (Noun)', en: 'Sangya (Noun)' }, detail: { gu: 'व्यक्ति, वस्तु, स्थान या भाव के नाम को संज्ञा कहते हैं — उदा. हिरन, जंगल, दया।', en: 'Name of person, place, object, or feeling.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'कहानी का सार (Summary)', en: 'Story Summary' },
        body: {
          gu: 'एक दिन शिकारी शिकार के लिए जंगल में गया। उसके तीर से एक हिरनी घायल हो गई। जब उसने देखा कि हिरनी के पास एक छोटा शावक है, तो उसका हृदय पिघल गया। वह हिरनी और बच्चे को अस्पताल ले गया और स्वस्थ होने पर जंगल में छोड़ आया।',
          en: 'A hunter shoots a deer in the forest, discovers its helpless fawn, repents, takes the injured deer for treatment, and releases both safely into the forest.',
        },
      },
    ],
    impPoints: [
      { gu: 'पर्यायवाची: जंगल = वन, अरण्य | हिरन = मृग | दया = करुणा।', en: 'Synonyms: Jungle = Van/Aranya | Deer = Mrig | Kindness = Karuna.' },
      { gu: 'विलोम शब्द: दया × क्रूरता | स्वस्थ × अस्वस्थ | सुख × दुःख।', en: 'Antonyms: Dayā × Krūrtā | Swasth × Aswasth.' },
    ],
    mcqs: [
      {
        id: 'std6-hin-1-q1',
        question: { gu: '“दयालु शिकारी” पाठ का मुख्य संदेश क्या है?', en: 'What is the central message of "Dayalu Shikari"?' },
        options: [
          { gu: 'शिकार करना चाहिए', en: 'One should hunt animals' },
          { gu: 'जीव-दया और करुणा रखनी चाहिए', en: 'Show compassion and kindness to living beings' },
          { gu: 'जंगल काटने चाहिए', en: 'Cut down forests' },
          { gu: 'क्रोध करना चाहिए', en: 'Get angry easily' },
        ],
        correctIndex: 1,
        explanation: { gu: 'यह पाठ हमें सभी जीवों के प्रति दया भाव रखने की शिक्षा देता है।', en: 'The lesson teaches kindness toward all living creatures.' },
        pyqTag: 'GCERT Std 6 Model',
        difficulty: 'easy',
      },
      {
        id: 'std6-hin-1-q2',
        question: { gu: 'निम्न में से “जंगल” का सही पर्यायवाची शब्द कौन सा है?', en: 'Which is a synonym for "जंगल" (Forest)?' },
        options: [
          { gu: 'नदी', en: 'Nadi' },
          { gu: 'वन', en: 'Van' },
          { gu: 'पर्वत', en: 'Parvat' },
          { gu: 'सागर', en: 'Sagar' },
        ],
        correctIndex: 1,
        explanation: { gu: '“जंगल” के पर्यायवाची शब्द वन, अरण्य, कानन हैं।', en: 'Van, Aranya, and Kanan mean forest in Hindi.' },
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std6-hin-1-t1',
        marks: 2,
        question: { gu: 'शिकारी को अपने किए पर पछतावा क्यों हुआ?', en: 'Why did the hunter regret his action?' },
        answer: { gu: 'घायल हिरनी के पास एक छोटा शावक (बच्चा) देखकर और उसकी आँखों में करुणा देख शिकारी का हृदय पिघल गया तथा उसे अपने कार्य पर पछतावा हुआ।', en: 'Seeing the injured deer with its helpless fawn melted the hunter’s heart and filled him with remorse.' },
      },
      {
        id: 'std6-hin-1-t2',
        marks: 3,
        question: { gu: '“दयालु शिकारी” चित्रपाठ से हमें क्या शिक्षा मिलती है?', en: 'What moral lesson do we learn from "Dayalu Shikari"?' },
        answer: { gu: 'हमें सभी पशु-पक्षियों और प्राणियों के प्रति दया और करुणा का भाव रखना चाहिए। किसी भी निर्दोष जीव को कष्ट नहीं पहुँचाना चाहिए एवं गलती होने पर उसे सुधारने का प्रयास करना चाहिए।', en: 'We must show kindness and compassion to all animals and birds, avoid harming innocent creatures, and make amends whenever we make a mistake.' },
      },
    ],
    themeNotes: [
      { id: 'std6-hin-t1', theme: 'concept', title: { gu: 'हिंदी शब्द-संपदा', en: 'Hindi Word Power' }, body: { gu: 'मृग (हिरन) · अरण्य (वन) · करुणा (दया) · शावक (बच्चा)।', en: 'Key synonyms from GCERT Unit 1.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std10-hin-1',
    slug: 'std10-hindi-prabhuji-tum-chandan',
    standard: 10,
    stream: 'general',
    subjectId: 'hindi',
    chapterNo: 1,
    textbookEdition: 'GSEB SSC Hindi (SL) — 2025-26',
    title: { gu: 'प्रभूजी तुम चंदन हम पानी (संत रैदास) & SSC व्याकरण', en: 'Prabhuji Tum Chandan Hum Pani (Saint Raidas)' },
    quickBrief: {
      gu: 'संत कवि रैदास ने इस पद में ईश्वर और भक्त के अटूट संबंध को चंदन-पानी, घन-मोर, दीपक-बाती और मोती-धागा के प्रतीकों से व्यक्त किया है।',
      en: 'Saint Raidas describes the inseparable devotion between God and devotee using symbols like sandalwood-water, cloud-peacock, lamp-wick, and pearl-thread.',
    },
    keyConcepts: [
      { term: { gu: 'कवि परिचय', en: 'Poet' }, detail: { gu: 'संत रैदास (रविदास) — भक्तिकाल की निर्गुण काव्यधारा के प्रमुख कवि।', en: 'Saint Raidas — Bhakti era Nirguna saint-poet.' } },
      { term: { gu: 'प्रमुख प्रतीक', en: 'Key Symbols' }, detail: { gu: 'चंदन–पानी | घनवन–मोर | चंदा–चकोर | दीपक–बाती | मोती–धागा।', en: 'Chandan–Pani, Cloud–Peacock, Moon–Chakor, Lamp–Wick.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'भक्ति भाव और रूपक सौंदर्य', en: 'Devotional Metaphors' },
        body: {
          gu: 'जैसे पानी में चंदन मिलाने से उसकी सुगंध सर्वत्र फैल जाती है, वैसे ही ईश्वर की भक्ति भक्त के संपूर्ण जीवन को सुगंधित बना देती है।',
          en: 'Just as sandalwood fragrances water completely, devotion to God permeates the devotee’s entire life.',
        },
      },
    ],
    impPoints: [
      { gu: 'SSC બોર્ડ IMP: कवि रैदास ने अपने आप को “पानी”, “मोर”, “चकोर”, “बाती” और “धागा” कहा है।', en: 'SSC IMP: Remember each God–Devotee pair accurately for 1-mark MCQs.' },
    ],
    mcqs: [
      {
        id: 'std10-hin-1-q1',
        question: { gu: '“प्रभूजी तुम चंदन हम पानी” पद के रचयिता कौन हैं?', en: 'Who composed the devotional verse "Prabhuji Tum Chandan Hum Pani"?' },
        options: [
          { gu: 'कबीरदास', en: 'Kabirdas' },
          { gu: 'संत रैदास (रविदास)', en: 'Saint Raidas' },
          { gu: 'तुलसीदास', en: 'Tulsidas' },
          { gu: 'सूरदास', en: 'Surdas' },
        ],
        correctIndex: 1,
        explanation: { gu: 'यह प्रसिद्ध पद भक्तिकाल के कवि संत रैदास द्वारा रचित है।', en: 'It was composed by Bhakti poet Saint Raidas.' },
        pyqTag: 'GSEB SSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-hin-1-t1',
        marks: 3,
        question: { gu: 'संत रैदास ने ईश्वर और भक्त के संबंध को किन-किन उदाहरणों से समझाया है?', en: 'Which analogies does Saint Raidas use for the God–devotee bond?' },
        answer: { gu: '1. चंदन और पानी, 2. घनवन (बादल) और मोर, 3. चाँद और चकोर, 4. दीपक और बाती, 5. मोती और धागा, 6. सोना और सुहागा।', en: 'Sandalwood–water, cloud–peacock, moon–chakor, lamp–wick, pearl–thread, and gold–borax.' },
      },
    ],
    themeNotes: [
      { id: 'std10-hin-t1', theme: 'concept', title: { gu: 'ईश्वर–भक्त युग्म चार्ट', en: 'God–Devotee Pairs' }, body: { gu: 'चंदन–पानी · घन–मोर · दीपक–बाती · मोती–धागा · स्वामी–दास।', en: 'High-frequency SSC matching pairs.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ============== SANSKRIT (STD 6–10 & ARTS) ==============
  {
    id: 'std10-san-1',
    slug: 'std10-sanskrit-samvadchhama-shloka',
    standard: 10,
    stream: 'general',
    subjectId: 'sanskrit',
    chapterNo: 1,
    textbookEdition: 'GSEB SSC Sanskrit (SL) — 2025-26',
    title: { gu: 'सम्वदध्वम् (वैदिक मंत्र) & संस्कृत व्याकरण आधार', en: 'Samvadadhvam (Vedic Hymns) & Sanskrit Basics' },
    quickBrief: {
      gu: 'ऋग्वेद तथा यजुर्वेद के मंत्रों द्वारा एकता, सहकार्य, सत्य और विश्वकल्याण की भावना प्रस्तुत की गई है।',
      en: 'Vedic mantras from Rigveda and Yajurveda teach unity, harmony, collective progress, and universal well-being.',
    },
    keyConcepts: [
      { term: { gu: 'सं गच्छध्वं सं वदध्वम्', en: 'Sam Gachchhadhvam' }, detail: { gu: 'સાથે ચાલો, સાથે બોલો અને તમારા મન સમાન જ્ઞાન પામે (ઋગ્વેદ).', en: 'Walk together, speak together, let minds harmonize (Rigveda).' } },
      { term: { gu: 'सर्वे भवन्तु सुखिनः', en: 'Sarve Bhavantu Sukhinah' }, detail: { gu: 'બધા સુખી થાઓ, બધા નિરોગી થાઓ, સૌનું કલ્યાણ થાઓ.', en: 'May all be happy, healthy, and see auspiciousness.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'सन्धि और धातु-रूप नियम', en: 'Sandhi & Verb Basics' },
        body: { gu: 'SSC બોર્ડમાં સ્વર સંધિ, વ્યંજન સંધિ અને લટ્ (વર્તમાનકાળ), લૃટ્ (ભવિષ્યકાળ) તથા લઙ્ (ભૂતકાળ) ના રૂપો અવશ્ય પૂછાય છે.', en: 'SSC papers test vowel/consonant Sandhi and present/future/past verb conjugations.' },
      },
    ],
    impPoints: [
      { gu: '“सं गच्छध्वम्...” मंत्र ऋग्वेदના 10મા મંડળમાંથી લેવામાં આવ્યો છે.', en: 'Taken from Rigveda Mandala 10.' },
    ],
    mcqs: [
      {
        id: 'std10-san-1-q1',
        question: { gu: '“सर्वे भवन्तु सुखिनः” श्लोक में किसकी प्रार्थना की गई है?', en: 'What does "Sarve Bhavantu Sukhinah" pray for?' },
        options: [
          { gu: 'स्वयं के धन की', en: 'Personal wealth' },
          { gu: 'सभी प्राणियों के सुख અને નિરોગી જીવનની', en: 'Happiness and health of all beings' },
          { gu: 'युद्ध में विजय की', en: 'Victory in war' },
          { gu: 'वर्षा की', en: 'Only rainfall' },
        ],
        correctIndex: 1,
        explanation: { gu: 'इस मंत्र में સમગ્ર વિશ્વના પ્રાણીઓ સુખી અને નિરોગી રહે તેની મંગલ કામના છે.', en: 'It prays for universal happiness and good health.' },
        pyqTag: 'GSEB SSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-san-1-t1',
        marks: 2,
        question: { gu: '“सम्वदध्वम्” मंत्र के अनुसार हमें किस प्रकार कार्य करना चाहिए?', en: 'How should people act according to the "Samvadadhvam" mantra?' },
        answer: { gu: 'हम सबको एक साथ मिलकर चलना चाहिए, एक स्वर में संवाद करना चाहिए और परस्पर प्रेम व समान विचार रखकर कार्य करना चाहिए।', en: 'We should walk together, communicate harmoniously, and work with shared goodwill.' },
      },
    ],
    themeNotes: [
      { id: 'std10-san-t1', theme: 'oneliner', title: { gu: 'મંગલાચરણ શ્લોક સાર', en: 'Vedic Essence' }, body: { gu: 'एकता + सद्भाव + सत्य + विश्वकल्याण।', en: 'Unity, Harmony, Truth & Universal Welfare.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ============== COMPUTER / ICT (STD 6–10, 11–12 SCI/COM) ==============
  {
    id: 'std10-comp-1',
    slug: 'std10-computer-html-basics',
    standard: 10,
    stream: 'general',
    subjectId: 'computer',
    chapterNo: 1,
    textbookEdition: 'GSEB Std 10 Computer Studies — 2025-26',
    title: { gu: 'HTML નો પરિચય, વેબપેજ રચના & C પ્રોગ્રામિંગ પાયો', en: 'HTML Introduction & C Programming Basics' },
    quickBrief: {
      gu: 'HTML (HyperText Markup Language) નો ઉપયોગ વેબપેજ બનાવવા થાય છે. GSEB ધો. 10માં HTML ટેગ્સ, ટેબલ, ફોર્મ, Calc અને C ભાષાના ફ્લોચાર્ટ & લૂપ્સ મહત્વના છે.',
      en: 'HTML builds web pages using tags. GSEB Std 10 covers HTML tags/tables/forms, LibreOffice Calc, flowcharts, and C language basics.',
    },
    keyConcepts: [
      { term: { gu: 'HTML નું પૂરું નામ', en: 'HTML Full Form' }, detail: { gu: 'HyperText Markup Language (વેબપેજ બનાવવા માટે).', en: 'HyperText Markup Language.' } },
      { term: { gu: 'મુખ્ય HTML ટેગ્સ', en: 'Core HTML Tags' }, detail: { gu: '<html>, <head>, <title>, <body>, <h1>–<h6>, <p>, <a>, <img>, <table>.', en: 'Structural & content HTML tags.' } },
      { term: { gu: 'C ભાષાના જનક', en: 'Creator of C' }, detail: { gu: 'ડેનિસ રિચી (Dennis Ritchie — 1972, Bell Labs).', en: 'Dennis Ritchie (1972, Bell Labs).' } },
    ],
    theorySections: [
      {
        heading: { gu: 'કમ્પ્યુટર મેમરી અને C ડેટા ટાઇપ્સ', en: 'Memory Units & C Data Types' },
        body: { gu: '1 Byte = 8 Bits, 1 KB = 1024 Bytes, 1 MB = 1024 KB. C ભાષામાં int (પૂર્ણાંક), float (અપૂર્ણાંક), char (અક્ષર) અને double મુખ્ય ડેટા ટાઇપ છે.', en: 'Memory grows by powers of 1024. Core C data types are int, float, char, and double.' },
      },
    ],
    impPoints: [
      { gu: 'HTML ફાઇલનું એક્સટેન્શન .html અથવા .htm હોય છે.', en: 'HTML files use .html or .htm extensions.' },
      { gu: 'C પ્રોગ્રામની શરૂઆત main() વિધેયથી થાય છે અને દરેક સ્ટેટમેન્ટના અંતે સેમિકોલન (;) આવે છે.', en: 'Every C program starts execution at main() and ends statements with (;).' },
    ],
    mcqs: [
      {
        id: 'std10-comp-1-q1',
        question: { gu: 'HTML નું પૂરું નામ શું છે?', en: 'What does HTML stand for?' },
        options: [
          { gu: 'High Text Machine Language', en: 'High Text Machine Language' },
          { gu: 'HyperText Markup Language', en: 'HyperText Markup Language' },
          { gu: 'Hyper Tool Multi Language', en: 'Hyper Tool Multi Language' },
          { gu: 'Home Text Mark Language', en: 'Home Text Mark Language' },
        ],
        correctIndex: 1,
        explanation: { gu: 'HTML = HyperText Markup Language.', en: 'HTML stands for HyperText Markup Language.' },
        pyqTag: 'GSEB SSC IMP',
        difficulty: 'easy',
      },
      {
        id: 'std10-comp-1-q2',
        question: { gu: 'C ભાષામાં દરેક સ્ટેટમેન્ટનો અંત કયા ચિહ્નથી થાય છે?', en: 'Which symbol terminates every statement in C language?' },
        options: [
          { gu: 'કોલન (:)', en: 'Colon (:)' },
          { gu: 'સેમિકોલન (;)', en: 'Semicolon (;)' },
          { gu: 'અલ્પવિરામ (,)', en: 'Comma (,)' },
          { gu: 'પૂર્ણવિરામ (.)', en: 'Period (.)' },
        ],
        correctIndex: 1,
        explanation: { gu: 'C પ્રોગ્રામિંગમાં દરેક સૂચનાના અંતે ; (Semicolon) ફરજિયાત છે.', en: 'C statements always end with a semicolon (;).' },
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std10-comp-1-t1',
        marks: 2,
        question: { gu: 'Container Tag (જોડી ટેગ) અને Empty Tag (ખાલી ટેગ) વચ્ચેનો તફાવત જણાવો.', en: 'Differentiate between Container Tag and Empty Tag in HTML.' },
        answer: { gu: 'Container Tag માં શરૂઆત અને બંધ બંને ટેગ હોય છે (દા.ત. <b>...</b>, <p>...</p>). Empty Tag ને બંધ કરવાની જરૂર હોતી નથી (દા.ત. <br>, <hr>, <img>).', en: 'Container tags have opening and closing tags (<b>...</b>), while empty tags are self-closing (<br>, <hr>, <img>).' },
      },
    ],
    themeNotes: [
      { id: 'std10-comp-t1', theme: 'formula', title: { gu: 'મેમરી રૂપાંતરણ ચાર્ટ', en: 'Memory Hierarchy' }, highlight: '1 KB = 1024 Bytes', body: { gu: 'Bit → Nibble (4b) → Byte (8b) → KB → MB → GB → TB.', en: 'Standard binary storage ladder.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std12-sci-comp-1',
    slug: 'std12-computer-kompozer-javascript',
    standard: 12,
    stream: 'science',
    subjectId: 'sci_computer',
    chapterNo: 1,
    textbookEdition: 'GSHSEB HSC Std 12 Computer Studies',
    title: { gu: 'KompoZer, HTML ફોર્મ, CSS અને JavaScript', en: 'KompoZer, HTML Forms, CSS & JavaScript' },
    quickBrief: {
      gu: 'HSC સાયન્સ અને કોમર્સમાં KompoZer IDE, HTML ફોર્મ એલિમેન્ટ્સ, Cascading Style Sheets (CSS) અને JavaScript ફોર્મ વેલિડેશનમાંથી દર વર્ષે સૌથી વધુ MCQs પૂછાય છે.',
      en: 'High-weightage HSC topic covering KompoZer WYSIWYG editor, HTML forms, CSS rules, and JavaScript validation.',
    },
    keyConcepts: [
      { term: { gu: 'CSS નો ફાયદો', en: 'CSS Benefit' }, detail: { gu: 'Content અને Presentation (Design) ને અલગ રાખે છે.', en: 'Separates web page content from visual styling.' } },
      { term: { gu: 'JavaScript', en: 'JavaScript' }, detail: { gu: 'Client-side scripting language — ફોર્મ વેલિડેશન માટે વપરાય છે.', en: 'Client-side scripting for dynamic behavior and validation.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'CSS સિન્ટેક્સ અને KompoZer', en: 'CSS Syntax & KompoZer' },
        body: { gu: 'CSS નિયમના બે ભાગ હોય છે: Selector અને Declaration Block (property: value;). KompoZer એ નિઃશુલ્ક ઓપન-સોર્સ WYSIWYG વેબ એડિટર છે.', en: 'A CSS rule has Selector + { property: value; }. KompoZer is a free open-source WYSIWYG editor.' },
      },
    ],
    impPoints: [
      { gu: 'isNaN() વિધેય આપેલી કિંમત સંખ્યા નથી તે ચકાસવા JavaScript માં વપરાય છે.', en: 'isNaN() checks whether a value is Not-a-Number in JavaScript.' },
    ],
    mcqs: [
      {
        id: 'std12-scicomp-1-q1',
        question: { gu: 'CSS નું પૂરું નામ શું છે?', en: 'What does CSS stand for?' },
        options: [
          { gu: 'Computer Style Sheet', en: 'Computer Style Sheet' },
          { gu: 'Cascading Style Sheets', en: 'Cascading Style Sheets' },
          { gu: 'Creative System Sheet', en: 'Creative System Sheet' },
          { gu: 'Code Style Syntax', en: 'Code Style Syntax' },
        ],
        correctIndex: 1,
        explanation: { gu: 'CSS એટલે Cascading Style Sheets.', en: 'CSS stands for Cascading Style Sheets.' },
        pyqTag: 'GSHSEB HSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-scicomp-1-t1',
        marks: 2,
        question: { gu: 'GET અને POST પદ્ધતિ વચ્ચેનો તફાવત જણાવો.', en: 'State the difference between GET and POST methods in HTML forms.' },
        answer: { gu: 'GET પદ્ધતિ ડેટા URL માં જોડીને મોકલે છે અને મર્યાદિત માહિતી માટે વપરાય છે. POST પદ્ધતિ HTTP request body માં સુરક્ષિત રીતે અમર્યાદિત ડેટા મોકલે છે.', en: 'GET appends data to the URL with size limits; POST sends data securely inside the HTTP body without practical size limits.' },
      },
    ],
    themeNotes: [
      { id: 'std12-scicomp-t1', theme: 'trap', title: { gu: 'HSC JavaScript ટ્રેપ', en: 'JavaScript Trap' }, body: { gu: 'Java અને JavaScript બંને સંપૂર્ણ અલગ ભાષાઓ છે! JavaScript કેસ-સેન્સિટિવ ભાષા છે.', en: 'Java and JavaScript are completely distinct languages.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ============== COMMERCE: SPCC (STD 12) ==============
  {
    id: 'std12-spcc-1',
    slug: 'std12-spcc-bank-correspondence-shares',
    standard: 12,
    stream: 'commerce',
    subjectId: 'spcc',
    chapterNo: 1,
    textbookEdition: 'GSHSEB HSC Std 12 SP & CC',
    title: { gu: 'બેંક સાથે પત્રવ્યવહાર & શેર બહાર પાડવાની વિધિ', en: 'Bank Correspondence & Issue of Shares' },
    quickBrief: {
      gu: 'SPCC (ભાગ 1: CC અને ભાગ 2: SP) માં બેંક પત્રવ્યવહાર (ખાતું ખોલવું, લોન, ઓવરડ્રાફ્ટ, ચેક સ્ટોપ પેમેન્ટ) અને શેર મંજૂરી/હપ્તા/જપ્તીની પ્રક્રિયા ખૂબ મહત્વની છે.',
      en: 'Covers bank correspondence (opening account, overdraft, stop-payment) and secretarial procedures for issuing, allotting, and forfeiting shares.',
    },
    keyConcepts: [
      { term: { gu: 'બેંક ઓવરડ્રાફ્ટ (OD)', en: 'Bank Overdraft' }, detail: { gu: 'ચાલુ ખાતાધારકને જમા રકમ કરતાં વધુ રકમ ઉપાડવાની સગવડ.', en: 'Short-term facility allowing current account holders to withdraw above balance.' } },
      { term: { gu: 'DEMAT ખાતું', en: 'DEMAT Account' }, detail: { gu: 'ઇલેક્ટ્રોનિક સ્વરૂપે શેર રાખવા માટેનું ખાતું (NSDL / CDSL).', en: 'Electronic account for holding securities with NSDL/CDSL.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'શેર ફાળવણીની શરતો', en: 'Conditions for Share Allotment' },
        body: { gu: 'SEBI અને કંપની ધારા 2013 મુજબ લઘુત્તમ ભરણું (90%) ભરાયા બાદ જ શેરની ફાળવણી થઈ શકે છે.', en: 'As per SEBI & Companies Act 2013, minimum subscription (90%) is mandatory before allotment.' },
      },
    ],
    impPoints: [
      { gu: 'ભારતમાં બે મુખ્ય ડિપોઝિટરી છે: NSDL અને CDSL.', en: 'India has two depositories: NSDL and CDSL.' },
    ],
    mcqs: [
      {
        id: 'std12-spcc-1-q1',
        question: { gu: 'SEBI ના નિયમ મુજબ શેર ફાળવણી માટે લઘુત્તમ ભરણું કેટલું હોવું જોઈએ?', en: 'What is the minimum subscription required for share allotment as per SEBI?' },
        options: [
          { gu: '50%', en: '50%' },
          { gu: '75%', en: '75%' },
          { gu: '90%', en: '90%' },
          { gu: '100%', en: '100%' },
        ],
        correctIndex: 2,
        explanation: { gu: 'લઘુત્તમ ભરણું ઓછામાં ઓછું 90% ભરાવું ફરજિયાત છે.', en: 'Minimum subscription must be at least 90% of issued size.' },
        pyqTag: 'GSHSEB HSC IMP',
        difficulty: 'medium',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-spcc-1-t1',
        marks: 3,
        question: { gu: 'બેંકને ચેકનું પેમેન્ટ અટકાવવા (Stop Payment) પત્ર લખતી વખતે કઈ વિગતો આપવી જરૂરી છે?', en: 'What details must be mentioned in a stop-payment letter to a bank?' },
        answer: { gu: 'ખાતા નંબર, ચેક નંબર, ચેકની તારીખ, રકમ, જેને ચેક લખ્યો હોય તેનું નામ અને પેમેન્ટ અટકાવવાનું કારણ (દા.ત. ચેક ખોવાઈ ગયો).', en: 'Account number, cheque number, date, amount, payee name, and reason (e.g., lost/misplaced cheque).' },
      },
    ],
    themeNotes: [
      { id: 'std12-spcc-t1', theme: 'oneliner', title: { gu: 'ડિપોઝિટરી જોડી', en: 'Depositories in India' }, body: { gu: 'NSDL (1996) અને CDSL (1999) — બંને SEBI હેઠળ કાર્ય કરે છે.', en: 'NSDL & CDSL hold electronic shares.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },

  // ============== ARTS: SOCIOLOGY, PSYCHOLOGY & PHILOSOPHY ==============
  {
    id: 'std12-soc-1',
    slug: 'std12-sociology-demographic-diversity',
    standard: 12,
    stream: 'arts',
    subjectId: 'sociology',
    chapterNo: 1,
    textbookEdition: 'GSHSEB HSC Std 12 Sociology',
    title: { gu: 'ભારતનું વસ્તીવૈવિધ્ય અને રાષ્ટ્રીય એકતા', en: 'Demographic Diversity & National Unity' },
    quickBrief: {
      gu: 'ભારત વિવિધતામાં એકતા ધરાવતો દેશ છે — ધાર્મિક, ભાષાકીય, સાંસ્કૃતિક અને પ્રાદેશિક વિવિધતા વચ્ચે બંધારણીય મૂલ્યો રાષ્ટ્રીય એકતાને મજબૂત કરે છે.',
      en: 'India’s unity in diversity integrates religious, linguistic, tribal, and regional communities under shared constitutional values.',
    },
    keyConcepts: [
      { term: { gu: 'સાંસ્કૃતિક બહુલતા', en: 'Cultural Pluralism' }, detail: { gu: 'વિવિધ ધર્મો, ભાષાઓ અને પરંપરાઓનું સહઅસ્તિત્વ.', en: 'Peaceful coexistence of multiple religions, languages, and traditions.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'રાષ્ટ્રીય એકતામાં સહાયક પરિબળો', en: 'Factors Promoting Unity' },
        body: { gu: 'ભારતનું બંધારણ, બિનસાંપ્રદાયિકતા, નાગરિક સમાનતા, શિક્ષણ અને સંચાર માધ્યમો રાષ્ટ્રીય એકતાના આધારસ્તંભ છે.', en: 'Constitution, secularism, equality, education, and media strengthen national integration.' },
      },
    ],
    impPoints: [
      { gu: 'ભારતીય બંધારણની 8મી અનુસૂચિમાં 22 માન્ય ભાષાઓનો સમાવેશ છે.', en: '22 languages are listed in the 8th Schedule of the Indian Constitution.' },
    ],
    mcqs: [
      {
        id: 'std12-soc-1-q1',
        question: { gu: 'ભારતીય બંધારણની આઠમી અનુસૂચિમાં હાલમાં કેટલી ભાષાઓને માન્યતા આપવામાં આવી છે?', en: 'How many languages are currently recognised in the 8th Schedule of the Constitution?' },
        options: [
          { gu: '14', en: '14' },
          { gu: '18', en: '18' },
          { gu: '22', en: '22' },
          { gu: '24', en: '24' },
        ],
        correctIndex: 2,
        explanation: { gu: 'હાલમાં 8મી અનુસૂચિમાં કુલ 22 ભાષાઓ માન્ય છે.', en: 'There are 22 scheduled languages in the 8th Schedule.' },
        pyqTag: 'GSHSEB HSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-soc-1-t1',
        marks: 3,
        question: { gu: '“વિવિધતામાં એકતા” એટલે શું? ઉદાહરણ સાથે સમજાવો.', en: 'Explain "Unity in Diversity" with examples from India.' },
        answer: { gu: 'અનેક ધર્મો, ભાષાઓ, પોશાક, તહેવારો અને ભૌગોલિક ભિન્નતા હોવા છતાં ભારતીયોમાં એક રાષ્ટ્રની ભાવના અને બંધારણીય મૂલ્યો પ્રત્યેની એકતા જોવા મળે છે.', en: 'Despite differences in language, faith, cuisine, and festivals, citizens share national identity and constitutional values.' },
      },
    ],
    themeNotes: [
      { id: 'std12-soc-t1', theme: 'concept', title: { gu: 'વિવિધતાના 4 પ્રકાર', en: '4 Pillars of Diversity' }, body: { gu: 'ધાર્મિક · ભાષાકીય · પ્રાદેશિક · સાંસ્કૃતિક.', en: 'Religious, Linguistic, Regional & Cultural.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std12-psy-1',
    slug: 'std12-psychology-intelligence-iq',
    standard: 12,
    stream: 'arts',
    subjectId: 'psychology',
    chapterNo: 3,
    textbookEdition: 'GSHSEB HSC Std 12 Psychology',
    title: { gu: 'બુદ્ધિ (Intelligence) & IQ માપન સૂત્ર', en: 'Intelligence & IQ Formula' },
    quickBrief: {
      gu: 'વિલિયમ સ્ટર્ન અને ટર્મને બુદ્ધિઆંક (IQ) નું સૂત્ર આપ્યું: IQ = (માનસિક વય / શારીરિક વય) × 100. હોવાર્ડ ગાર્ડનરે બહુવિધ બુદ્ધિનો સિદ્ધાંત આપ્યો.',
      en: 'IQ = (Mental Age / Chronological Age) × 100. Howard Gardner proposed Multiple Intelligences.',
    },
    keyConcepts: [
      { term: { gu: 'IQ નું સૂત્ર', en: 'IQ Formula' }, detail: { gu: 'IQ = (MA / CA) × 100', en: 'Mental Age divided by Chronological Age × 100.' } },
      { term: { gu: 'સરેરાશ બુદ્ધિઆંક', en: 'Average IQ' }, detail: { gu: '90 થી 109 (લગભગ 50% લોકો).', en: '90–109 represents average intelligence.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'બુદ્ધિ કસોટીઓ અને ગાર્ડનરનો સિદ્ધાંત', en: 'IQ Tests & Gardner’s Theory' },
        body: { gu: 'આલ્ફ્રેડ બિને અને સાયમને 1905માં પ્રથમ સફળ બુદ્ધિ કસોટી બનાવી. હોવાર્ડ ગાર્ડનરે 8 પ્રકારની બુદ્ધિ દર્શાવી.', en: 'Binet-Simon created the first practical IQ test (1905). Gardner identified 8 distinct intelligences.' },
      },
    ],
    impPoints: [
      { gu: '130 થી વધુ IQ → પ્રતિભાશાળી (Gifted) વ્યક્તિ.', en: 'IQ ≥ 130 indicates superior/gifted intelligence.' },
    ],
    mcqs: [
      {
        id: 'std12-psy-1-q1',
        question: { gu: 'જો બાળકની માનસિક વય 12 વર્ષ અને શારીરિક વય 10 વર્ષ હોય તો તેનો IQ કેટલો થાય?', en: 'If a child has Mental Age 12 and Chronological Age 10, what is the IQ?' },
        options: [
          { gu: '83', en: '83' },
          { gu: '100', en: '100' },
          { gu: '120', en: '120' },
          { gu: '110', en: '110' },
        ],
        correctIndex: 2,
        explanation: { gu: 'IQ = (12 / 10) × 100 = 120.', en: 'IQ = (12 / 10) × 100 = 120.' },
        pyqTag: 'GSHSEB HSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-psy-1-t1',
        marks: 2,
        question: { gu: 'બુદ્ધિઆંક (IQ) નું સૂત્ર લખી તેના પદો સમજાવો.', en: 'Write the IQ formula and define its terms.' },
        answer: { gu: 'IQ = (MA / CA) × 100, જ્યાં MA = માનસિક વય (Mental Age) અને CA = શારીરિક વય (Chronological Age).', en: 'IQ = (MA / CA) × 100 where MA = Mental Age and CA = Chronological Age.' },
      },
    ],
    themeNotes: [
      { id: 'std12-psy-t1', theme: 'formula', title: { gu: 'IQ ગણતરી સૂત્ર', en: 'IQ Formula Card' }, highlight: 'IQ = (MA / CA) × 100', body: { gu: 'સરેરાશ: 90–109 | શ્રેષ્ઠ: 120–129 | પ્રતિભાશાળી: 130+.', en: 'Standard classification ranges.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
  {
    id: 'std12-phi-1',
    slug: 'std12-philosophy-symbolic-logic-truth-tables',
    standard: 12,
    stream: 'arts',
    subjectId: 'philosophy',
    chapterNo: 1,
    textbookEdition: 'GSHSEB HSC Std 12 Philosophy',
    title: { gu: 'વિધાનનું સ્વરૂપ, તાર્કિક કારકો & સત્યતાકોષ્ટક', en: 'Propositions, Logical Connectives & Truth Tables' },
    quickBrief: {
      gu: 'ધો. 12 તત્વજ્ઞાનમાં 5 મૂળભૂત તાર્કિક કારકો (~ निषेध, • समुच्चय, v विकल्प, ⊃ शर्ती, ≡ द्विशर्ती) અને સત્યતાકોષ્ટક (Truth Table) પરીક્ષા માટે અતિ મહત્વના છે.',
      en: 'Five fundamental logical operators (Negation, Conjunction, Disjunction, Conditional, Biconditional) and truth tables.',
    },
    keyConcepts: [
      { term: { gu: 'સમુચ્ચય (p • q)', en: 'Conjunction (p • q)' }, detail: { gu: 'ફક્ત જ્યારે બંને વિધાનો T (સત્ય) હોય ત્યારે જ T થાય.', en: 'True only when both p and q are True.' } },
      { term: { gu: 'શરતી (p ⊃ q)', en: 'Conditional (p ⊃ q)' }, detail: { gu: 'ફક્ત જ્યારે p=T અને q=F હોય ત્યારે જ F (અસત્ય) થાય.', en: 'False only when antecedent is True and consequent is False.' } },
    ],
    theorySections: [
      {
        heading: { gu: 'સત્યતાકોષ્ટકની હરોળો', en: 'Rows in a Truth Table' },
        body: { gu: 'જો n સાદા વિધાનો હોય તો સત્યતાકોષ્ટકમાં કુલ 2ⁿ હરોળો આવે છે (1 માટે 2, 2 માટે 4, 3 માટે 8).', en: 'For n simple statements, the truth table has 2ⁿ rows.' },
      },
    ],
    impPoints: [
      { gu: 'એક સાદા વિધાનની કુલ હરોળ = 2, બે માટે = 4, ત્રણ માટે = 8.', en: 'Number of rows = 2ⁿ.' },
    ],
    mcqs: [
      {
        id: 'std12-phi-1-q1',
        question: { gu: 'ત્રણ સાદા વિધાનો ધરાવતા સંયુક્ત વિધાનના સત્યતાકોષ્ટકમાં કુલ કેટલી હરોળો આવે?', en: 'How many rows appear in a truth table with 3 simple statements?' },
        options: [
          { gu: '4', en: '4' },
          { gu: '6', en: '6' },
          { gu: '8', en: '8' },
          { gu: '16', en: '16' },
        ],
        correctIndex: 2,
        explanation: { gu: 'સૂત્ર 2ⁿ મુજબ 2³ = 8 હરોળો.', en: 'Using 2ⁿ: 2³ = 8 rows.' },
        pyqTag: 'GSHSEB HSC IMP',
        difficulty: 'easy',
      },
    ],
    theoryQuestions: [
      {
        id: 'std12-phi-1-t1',
        marks: 2,
        question: { gu: 'નિષેધ (~) અને સમુચ્ચય (•) ના સત્યતામૂલ્યના નિયમો જણાવો.', en: 'State the truth-value rules for Negation and Conjunction.' },
        answer: { gu: 'નિષેધ: T → F અને F → T. સમુચ્ચય (p • q): બંને ઘટકો સત્ય (T) હોય તો જ T, બાકી બધા કિસ્સામાં F.', en: 'Negation flips T↔F. Conjunction is True only when both conjuncts are True.' },
      },
    ],
    themeNotes: [
      { id: 'std12-phi-t1', theme: 'formula', title: { gu: 'સત્યતાકોષ્ટક સૂત્ર', en: 'Truth Table Rule' }, highlight: 'Rows = 2ⁿ', body: { gu: 'p • q (TT→T) | p v q (FF→F) | p ⊃ q (TF→F).', en: 'Quick-recall logic operator cheat card.' } },
    ],
    readMinutes: 4,
    isImp: true,
  },
];
