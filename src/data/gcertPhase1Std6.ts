import { DetailedLangChapter, LangMcqItem } from '../types/gcertLang';

function makeMcqs(items: [string, string, [string, string][], number, string, string, 'basic' | 'intermediate' | 'advanced'][], prefix: string): LangMcqItem[] {
  return items.map(([qGu, qEn, opts, correctIndex, expGu, expEn, difficulty], idx) => ({
    id: `${prefix}-m${idx + 1}`,
    question: { gu: qGu, en: qEn },
    options: opts.map(([gu, en]) => ({ gu, en })),
    correctIndex,
    explanation: { gu: expGu, en: expEn },
    difficulty,
  }));
}

export const GCERT_PHASE1_STD6_CHAPTERS: DetailedLangChapter[] = [
  // ================= CHAPTER 1: GUJARATI POETRY =================
  {
    id: 'g6-gu-ch1',
    standard: 6,
    subject: 'gujarati',
    chapterNo: 1,
    kind: 'poetry',
    textbookEdition: 'GCERT ધોરણ 6 ગુજરાતી (‘પલાશ’ — પ્રથમ ભાષા)',
    sourceLabel: 'Official GCERT Textbook Verified',
    chapterName: {
      gu: 'પાઠ 1: પર્વત તારા (પ્રાર્થનાગીત / કાવ્ય)',
      en: 'Chapter 1: Parvat Tara (Prayer Poem)',
    },
    authorIntro: {
      gu: 'કવિ સુરેશ દલાલ (1932–2012) — ગુજરાતી સાહિત્યના પ્રખ્યાત કવિ, નિબંધકાર અને સંપાદક. તેમની કવિતાઓમાં સરળ લય, પ્રકૃતિપ્રેમ અને ઈશ્વર પ્રત્યેની ઊંડી શ્રદ્ધા જોવા મળે છે.',
      en: 'Poet Suresh Dalal (1932–2012), celebrated Gujarati poet and essayist known for lyrical nature-faith poems.',
    },
    learningObjectives: [
      { gu: 'પ્રકૃતિના વિવિધ તત્ત્વોમાં ઈશ્વરની સર્વવ્યાપકતાનો ભાવ સમજવો.', en: 'Understand divine presence across nature.' },
      { gu: 'કાવ્યના શબ્દાર્થ, સમાનાર્થી, વિરુદ્ધાર્થી અને પ્રાસ ઓળખવા.', en: 'Master poem vocabulary, synonyms, antonyms, and rhyme.' },
      { gu: 'કાવ્યપંક્તિઓનો સરળ ગુજરાતીમાં ભાવાર્થ લખવાની કુશળતા વિકસાવવી.', en: 'Write line-by-line poetic explanations.' },
    ],
    introduction: {
      gu: '‘પર્વત તારા’ એ એક સુંદર પ્રાર્થનાકાવ્ય છે. કવિ પ્રકૃતિના પર્વત, સરોવર, દરિયો, વૃક્ષો, ફૂલો અને સૂર્ય-ચંદ્ર-તારામાં ઈશ્વરના દર્શન કરે છે અને અંતે જીવનરૂપી નાવને ઈશ્વરના સહારે હંકારવાની પ્રાર્થના કરે છે.',
      en: 'A beloved Gujarati prayer poem viewing mountains, lakes, seas, trees, sun, moon, and stars as manifestations of God.',
    },
    detailedExplanation: {
      gu: 'કવિ કહે છે કે હે ઈશ્વર! પર્વત તારા પહોળા ખભા છે અને સરોવર તારી આંખો છે. હું તને જગતના દરેક કણમાં જોઉં છું. વિશાળ દરિયો તારું હૃદય છે અને વૃક્ષો તારી સાથે વાતો કરે છે. ફૂલોનો રંગ અને સુગંધ તારી ભેટ છે. જીવનરૂપી નાવ આ સંસારમાં ઝૂલી રહી છે, ત્યારે તું જ તેને કિનારે પહોંચાડનારો નાવિક છે.',
      en: 'The poet poetically equates mountains with God’s shoulders, lakes with eyes, the ocean with His heart, and trees with His voice, asking Him to steer life’s boat.',
    },
    paragraphWise: [
      {
        label: { gu: 'પંક્તિ 1–2 (પર્વત & સરોવર)', en: 'Lines 1–2 (Mountain & Lake)' },
        text: { gu: 'પર્વત તારા પહોળા ખંભા, સરવર તારી આંખ — હે ઈશ્વર, હું તને જોઉં છું ક્યાંક ક્યાંક ને ક્યાંક.', en: 'Mountains are Your broad shoulders, lakes Your eyes; I see You everywhere.' },
        takeaway: { gu: 'પર્વત = ઈશ્વરના ખભા; સરોવર = ઈશ્વરની આંખો.', en: 'Nature metaphors express closeness to God.' },
      },
      {
        label: { gu: 'પંક્તિ 3–4 (દરિયો & વૃક્ષો)', en: 'Lines 3–4 (Ocean & Trees)' },
        text: { gu: 'દરિયો તારું દિલ વિશાળું, વૃક્ષો તારી વાત — મેઘધનુષના રંગોમાં તું રમી રહ્યો રળિયાત.', en: 'The ocean is Your vast heart; trees speak of You; You play joyfully in rainbow colors.' },
        takeaway: { gu: 'ઈશ્વરનું હૃદય દરિયા જેવું વિશાળ અને મેઘધનુષ જેવું આનંદમય છે.', en: 'Divine love is vast and joyful.' },
      },
      {
        label: { gu: 'પંક્તિ 5–6 (સૂર્ય, ચંદ્ર & ફૂલો)', en: 'Lines 5–6 (Sun, Moon & Flowers)' },
        text: { gu: 'સૂર્ય-ચંદ્ર-તારા અગણિત અને ફૂલોની સુગંધમાં ઈશ્વરની કળા તથા આભાર વ્યક્ત થાય છે.', en: 'Countless celestial bodies and fragrant flowers reflect divine artistry.' },
        takeaway: { gu: 'પ્રકૃતિની દરેક રચના ઈશ્વરની ભેટ છે.', en: 'Every creation is a divine gift.' },
      },
      {
        label: { gu: 'અંતિમ પંક્તિઓ (જીવનનાવ)', en: 'Closing Lines (Boat of Life)' },
        text: { gu: 'જીવનરૂપી નૈયાને ઈશ્વરના આશરા વિના પાર ઊતરવું કઠિન છે; તેથી કવિ હંકારવા પ્રાર્થે છે.', en: 'The poet surrenders life’s boat to God as the true guide.' },
        takeaway: { gu: 'શ્રદ્ધા અને નમ્રતા = કાવ્યનો કેન્દ્રીય સંદેશ.', en: 'Faith and humility form the core message.' },
      },
    ],
    importantDefinitions: [
      { term: 'પ્રાર્થનાગીત', definition: { gu: 'ઈશ્વર પ્રત્યે શ્રદ્ધા, આભાર અને માર્ગદર્શનની વિનંતી વ્યક્ત કરતું કાવ્ય.', en: 'Devotional lyric poem offering prayer and gratitude.' } },
      { term: 'રૂપક (ભાવ)', definition: { gu: 'પર્વતને ખભા અને દરિયાને દિલ સાથે સીધા એકરૂપ બતાવવાની કાવ્યાત્મક રીત.', en: 'Direct poetic identification (mountains = shoulders).' } },
    ],
    importantFacts: [
      { gu: 'કાવ્યનો સાહિત્ય પ્રકાર: પ્રાર્થનાગીત / કાવ્ય.', en: 'Genre: Prayer poem.' },
      { gu: 'કવિ: સુરેશ દલાલ (આધુનિક ગુજરાતી કવિ).', en: 'Poet: Suresh Dalal.' },
      { gu: 'કાવ્યમાં ઈશ્વરને ‘નાવિક’ અને જીવનને ‘નાવ’ (હોડી) સાથે સરખાવ્યું છે.', en: 'God is addressed as helmsman of life’s boat.' },
    ],
    vocabulary: [
      { word: 'પહોળા', meaning: 'વિશાળ, ચોડા', synonym: 'વિસ્તૃત', antonym: 'સાંકડા' },
      { word: 'સરવર', meaning: 'સરોવર, તળાવ', synonym: 'જળાશય', antonym: 'રણ' },
      { word: 'દિલ', meaning: 'હૃદય, મન', synonym: 'અંતર' },
      { word: 'વિશાળું', meaning: 'મોટું, વિશાળ', synonym: 'વિસ્તારવાળું', antonym: 'સાંકડું' },
      { word: 'રળિયાત', meaning: 'સુંદર, આનંદદાયક', synonym: 'મનોહર', antonym: 'કદરૂપું' },
      { word: 'સુગંધ', meaning: 'સારી વાસ, મહેક', synonym: 'સૌરભ', antonym: 'દુર્ગંધ' },
      { word: 'અજવાળું', meaning: 'પ્રકાશ', synonym: 'ઉજાસ', antonym: 'અંધારું' },
      { word: 'નાવ', meaning: 'હોડી', synonym: 'નૌકા' },
    ],
    importantPoints: [
      { gu: 'કવિને ઈશ્વર પર્વત, સરોવર, દરિયો, વૃક્ષો, ફૂલો અને મેઘધનુષમાં દેખાય છે.', en: 'Poet sees God across all nature.' },
      { gu: 'પરીક્ષામાં ખાસ જોડકાં: પર્વત ↔ ખભા | સરોવર ↔ આંખ | દરિયો ↔ દિલ.', en: 'Key exam pairs: Mountain–Shoulders, Lake–Eyes, Sea–Heart.' },
    ],
    textbookQA: [
      { q: { gu: 'કવિ ઈશ્વરને ક્યાં ક્યાં જુએ છે?', en: 'Where does the poet see God?' }, a: { gu: 'કવિ ઈશ્વરને પર્વત, સરોવર, દરિયો, વૃક્ષો, મેઘધનુષના રંગો, ફૂલોની સુગંધ અને સૂર્ય-ચંદ્ર-તારામાં જુએ છે.', en: 'In mountains, lakes, ocean, trees, rainbow, flowers, and sky.' } },
      { q: { gu: 'કવિએ કોને ઈશ્વરની આંખ ગણાવી છે?', en: 'What does the poet call God’s eyes?' }, a: { gu: 'કવિએ સરોવર (સરવર) ને ઈશ્વરની આંખ ગણાવી છે.', en: 'The serene lake (Sarovar).' } },
    ],
    shortAnswers: [
      { q: { gu: 'કવિએ દરિયાની સરખામણી શાની સાથે કરી છે?', en: 'To what is the ocean compared?' }, a: { gu: 'કવિએ દરિયાને ઈશ્વરનું વિશાળ દિલ (હૃદય) કહ્યું છે.', en: 'God’s vast heart.' } },
      { q: { gu: '‘મેઘધનુષના રંગોમાં’ પંક્તિનો ભાવ શું છે?', en: 'Meaning of rainbow line?' }, a: { gu: 'પ્રકૃતિના વિવિધ રંગો અને આનંદમાં ઈશ્વરની લીલા રહેલી છે.', en: 'Divine joy shines through nature’s colors.' } },
    ],
    longAnswers: [
      {
        q: { gu: '‘પર્વત તારા’ કાવ્યનો સારાંશ અને મુખ્ય સંદેશ તમારા શબ્દોમાં લખો.', en: 'Write summary and central message of Parvat Tara.' },
        a: { gu: 'કવિ સુરેશ દલાલ આ પ્રાર્થનાગીતમાં ઈશ્વરને સર્વવ્યાપી બતાવે છે. પર્વત, સરોવર, દરિયો, વૃક્ષો અને મેઘધનુષ એ બધા જ ઈશ્વરના સ્વરૂપો છે. આપણે પ્રકૃતિનું રક્ષણ કરવું જોઈએ અને અહંકાર છોડી ઈશ્વરમાં શ્રદ્ધા રાખવી જોઈએ.', en: 'The poem teaches omnipresence of God, gratitude toward nature, and humble faith.' },
      },
    ],
    mcqs: makeMcqs([
      ['‘પર્વત તારા’ કાવ્યના કવિ કોણ છે?', 'Who wrote Parvat Tara?', [['સુરેશ દલાલ', 'Suresh Dalal'], ['નરસિંહ મહેતા', 'Narsinh Mehta'], ['કલાપી', 'Kalapi'], ['નર્મદ', 'Narmad']], 0, '‘પર્વત તારા’ કવિ સુરેશ દલાલનું પ્રખ્યાત પ્રાર્થનાગીત છે.', 'Written by Suresh Dalal.', 'basic'],
      ['‘પર્વત તારા’ કાવ્યનો સાહિત્ય પ્રકાર કયો છે?', 'Literary genre of Parvat Tara?', [['લોકકથા', 'Folk tale'], ['પ્રાર્થનાગીત', 'Prayer poem'], ['નાટક', 'Drama'], ['નિબંધ', 'Essay']], 1, 'તે ઈશ્વર પ્રત્યેનું પ્રાર્થનાગીત છે.', 'It is a devotional prayer poem.', 'basic'],
      ['કવિએ પર્વતને ઈશ્વરના શું કહ્યા છે?', 'Mountains are compared to God’s ___.', [['પગ', 'Feet'], ['હાથ', 'Hands'], ['પહોળા ખભા', 'Broad shoulders'], ['આંખ', 'Eyes']], 2, '‘પર્વત તારા પહોળા ખંભા’.', 'Broad shoulders.', 'basic'],
      ['‘સરવર’ શબ્દનો અર્થ શું થાય?', 'Meaning of Sarovar?', [['પર્વત', 'Mountain'], ['સરોવર / તળાવ', 'Lake'], ['દરિયો', 'Ocean'], ['નદી', 'River']], 1, 'સરવર = સરોવર.', 'Means lake.', 'basic'],
      ['કવિએ સરોવરને ઈશ્વરની શાની સાથે સરખાવ્યું છે?', 'Lake is compared to God’s ___.', [['આંખ', 'Eyes'], ['દિલ', 'Heart'], ['હાથ', 'Hands'], ['વાણી', 'Voice']], 0, '‘સરવર તારી આંખ’.', 'Eyes.', 'basic'],
      ['દરિયો એ ઈશ્વરનું શું છે?', 'The ocean represents God’s ___.', [['માથું', 'Head'], ['વિશાળ દિલ', 'Vast heart'], ['હાથ', 'Hands'], ['ચરણ', 'Feet']], 1, '‘દરિયો તારું દિલ વિશાળું’.', 'Vast heart.', 'basic'],
      ['‘રળિયાત’ શબ્દનો સાચો અર્થ જણાવો.', 'Meaning of Raliyat?', [['સુંદર / આનંદદાયક', 'Lovely/joyful'], ['દુઃખી', 'Sad'], ['અંધકારમય', 'Dark'], ['ભયંકર', 'Fearful']], 0, 'રળિયાત = મનોહર, સુંદર.', 'Means lovely/joyful.', 'basic'],
      ['‘પહોળા’ શબ્દનો વિરુદ્ધાર્થી શબ્દ કયો છે?', 'Antonym of Pahola (broad)?', [['મોટા', 'Big'], ['સાંકડા', 'Narrow'], ['લાંબા', 'Long'], ['ઊંચા', 'Tall']], 1, 'પહોળા × સાંકડા.', 'Broad × Narrow.', 'basic'],
      ['‘અજવાળું’ નો વિરુદ્ધાર્થી શબ્દ કયો છે?', 'Antonym of Ajvalu (light)?', [['સૂર્ય', 'Sun'], ['ઉજાસ', 'Brightness'], ['અંધારું', 'Darkness'], ['ચાંદની', 'Moonlight']], 2, 'અજવાળું × અંધારું.', 'Light × Darkness.', 'basic'],
      ['‘સુગંધ’ નો વિરુદ્ધાર્થી શબ્દ શું થાય?', 'Antonym of Sugandh?', [['મહેક', 'Fragrance'], ['દુર્ગંધ', 'Bad smell'], ['ફૂલ', 'Flower'], ['પવન', 'Wind']], 1, 'સુગંધ × દુર્ગંધ.', 'Fragrance × Foul smell.', 'basic'],
      ['મેઘધનુષમાં કુલ કેટલા રંગો હોય છે?', 'Colors in a rainbow?', [['5', '5'], ['6', '6'], ['7', '7'], ['8', '8']], 2, 'મેઘધનુષમાં 7 રંગો (જાનીવાલીપીનારા) હોય છે.', 'Seven colors (VIBGYOR).', 'basic'],
      ['કવિને કોણ તારી સાથે વાત કરતું હોય તેવું લાગે છે?', 'Who speaks of God?', [['પથ્થરો', 'Stones'], ['વૃક્ષો', 'Trees'], ['રસ્તાઓ', 'Roads'], ['મકાનો', 'Houses']], 1, '‘વૃક્ષો તારી વાત’.', 'Trees.', 'basic'],
      ['‘નાવ’ શબ્દનો સમાનાર્થી શબ્દ કયો છે?', 'Synonym of Naav?', [['હોડી / નૌકા', 'Boat'], ['ગાડી', 'Cart'], ['પંખી', 'Bird'], ['નદી', 'River']], 0, 'નાવ = હોડી, નૌકા.', 'Means boat.', 'basic'],
      ['કાવ્યમાં ‘સૌથી વિશાળ દિલ’ નું પ્રતીક કોણ છે?', 'Symbol of vast heart?', [['તળાવ', 'Pond'], ['ઝરણું', 'Stream'], ['દરિયો', 'Ocean'], ['કૂવો', 'Well']], 2, 'દરિયાનું દિલ વિશાળું બતાવ્યું છે.', 'The ocean.', 'basic'],
      ['‘પર્વત’ શબ્દનો સમાનાર્થી કયો નથી?', 'Which is NOT a synonym of Parvat?', [['ડુંગર', 'Hill'], ['પહાડ', 'Mountain'], ['ગિરિ', 'Mount'], ['સાગર', 'Sea']], 3, 'સાગર એ દરિયાનો સમાનાર્થી છે.', 'Sagar means sea.', 'intermediate'],
      ['‘પર્વત તારા પહોળા ખંભા’ — પંક્તિમાં કયો અલંકારિક ભાવ છે?', 'Poetic device in Mountain = shoulders?', [['રૂપક ભાવ', 'Metaphor'], ['અતિશયોક્તિ', 'Hyperbole'], ['યમક', 'Pun'], ['વિરોધાભાસ', 'Paradox']], 0, 'પર્વતને સીધા ખભા તરીકે વર્ણવ્યા છે.', 'Direct metaphorical identity.', 'intermediate'],
      ['‘વિશાળ’ શબ્દની સાચી સંજ્ઞા કઈ છે?', 'Abstract noun form of Vishal?', [['વિશાળતા', 'Vastness'], ['વિશાળો', 'Big ones'], ['વિશુ', 'Vishu'], ['વેશ', 'Attire']], 0, '‘તા’ પ્રત્યયથી ભાવવાચક સંજ્ઞા બને.', 'Vishalta = vastness.', 'intermediate'],
      ['કવિના મતે ઈશ્વર ક્યાં રહે છે?', 'Where does God dwell according to poem?', [['માત્ર મંદિરમાં', 'Only temples'], ['માત્ર આકાશમાં', 'Only sky'], ['પ્રકૃતિના દરેક કણમાં', 'Everywhere in nature'], ['માત્ર પર્વત પર', 'Only peaks']], 2, 'ઈશ્વર સર્વવ્યાપી છે.', 'God is omnipresent.', 'basic'],
      ['‘ફૂલ’ શબ્દનું બહુવચન/જાતિ ઓળખાવો.', 'Gender of ફૂલ in Gujarati?', [['પુલ્લિંગ', 'Masculine'], ['સ્ત્રીલિંગ', 'Feminine'], ['નપુંસકલિંગ', 'Neuter'], ['કોઈ નહીં', 'None']], 2, 'ફૂલ કેવું? → નપુંસકલિંગ.', 'Kevu = Neuter.', 'intermediate'],
      ['‘સૂર્ય’ નો સમાનાર્થી શબ્દ કયો છે?', 'Synonym of Surya?', [['શશિ', 'Moon'], ['રવિ / ભાસ્કર', 'Sun'], ['વારિ', 'Water'], ['પવન', 'Wind']], 1, 'સૂર્ય = રવિ, ભાસ્કર, દિનકર.', 'Ravi/Bhaskar.', 'basic'],
      ['‘ચંદ્ર’ નો સમાનાર્થી શબ્દ પસંદ કરો.', 'Synonym of Chandra?', [['શશિ / મયંક', 'Moon'], ['અનલ', 'Fire'], ['અનિલ', 'Air'], ['મેઘ', 'Cloud']], 0, 'ચંદ્ર = શશિ, મયંક, સોમ.', 'Shashi/Mayank.', 'basic'],
      ['કાવ્યનું મુખ્ય મૂલ્ય કયું છે?', 'Primary value taught?', [['ઈર્ષ્યા', 'Jealousy'], ['શ્રદ્ધા અને પ્રકૃતિપ્રેમ', 'Faith & love of nature'], ['ક્રોધ', 'Anger'], ['લોભ', 'Greed']], 1, 'પ્રકૃતિમાં ઈશ્વરના દર્શન અને શ્રદ્ધા.', 'Devotion & nature reverence.', 'basic'],
      ['‘અગણિત’ શબ્દસમૂહ માટે સાચો અર્થ શું છે?', 'Meaning of Aganit?', [['જે ગણી શકાય તેવું', 'Countable'], ['જે ગણી ન શકાય તેટલું', 'Uncountable'], ['નાનું', 'Small'], ['જૂનું', 'Old']], 1, 'અ + ગણિત = જેની ગણતરી ન થઈ શકે.', 'Countless.', 'intermediate'],
      ['‘પર્વત’ શબ્દનું લિંગ કયું છે?', 'Gender of Parvat?', [['પુલ્લિંગ', 'Masculine'], ['સ્ત્રીલિંગ', 'Feminine'], ['નપુંસકલિંગ', 'Neuter'], ['એક પણ નહીં', 'None']], 0, 'પર્વત કેવો? → પુલ્લિંગ.', 'Kevo = Masculine.', 'basic'],
      ['‘સુરેશ દલાલ’ ની સાહિત્યિક ઓળખ કઈ છે?', 'Literary identity of Suresh Dalal?', [['માત્ર વૈજ્ઞાનિક', 'Only scientist'], ['પ્રખ્યાત કવિ, નિબંધકાર અને સંપાદક', 'Poet, essayist & editor'], ['માત્ર ઇતિહાસકાર', 'Only historian'], ['ચિત્રકાર', 'Painter']], 1, 'તેઓ આધુનિક ગુજરાતી કવિતા અને નિબંધના દિગ્ગજ સર્જક હતા.', 'Renowned poet, essayist & editor.', 'basic'],
    ], 'g6gu1'),
    trueFalse: [
      { statement: { gu: 'કવિએ સરોવરને ઈશ્વરના ખભા કહ્યા છે.', en: 'Lakes are called God’s shoulders.' }, isTrue: false, explanation: { gu: 'ખોટું — પર્વત = ખભા; સરોવર = આંખ.', en: 'Mountains are shoulders; lakes are eyes.' } },
      { statement: { gu: '‘દરિયો’ એ ઈશ્વરના વિશાળ દિલનું પ્રતીક છે.', en: 'Ocean symbolizes God’s vast heart.' }, isTrue: true, explanation: { gu: 'સાચું — દરિયો તારું દિલ વિશાળું.', en: 'True.' } },
      { statement: { gu: '‘રળિયાત’ નો અર્થ દુઃખી થાય છે.', en: 'Raliyat means sad.' }, isTrue: false, explanation: { gu: 'ખોટું — રળિયાત એટલે સુંદર / આનંદદાયક.', en: 'Means lovely/joyful.' } },
    ],
    fillBlanks: [
      { sentence: { gu: 'પર્વત તારા પહોળા _____, સરવર તારી આંખ.', en: 'Parvat tara pahola _____, sarvar tari aankh.' }, answer: 'ખંભા' },
      { sentence: { gu: 'દરિયો તારું _____ વિશાળું, વૃક્ષો તારી વાત.', en: 'Dariyo taru _____ vishalu.' }, answer: 'દિલ' },
      { sentence: { gu: '_____ ના રંગોમાં તું રમી રહ્યો રળિયાત.', en: '_____ na rangoma tu rami rahyo raliyat.' }, answer: 'મેઘધનુષ' },
    ],
    matchFollowing: [
      { left: 'પર્વત', right: 'પહોળા ખંભા' },
      { left: 'સરવર', right: 'ઈશ્વરની આંખ' },
      { left: 'દરિયો', right: 'વિશાળ દિલ' },
      { left: 'સુરેશ દલાલ', right: 'કાવ્યના કવિ' },
    ],
    comprehension: {
      passage: { gu: '‘પર્વત તારા પહોળા ખંભા, સરવર તારી આંખ; હે ઈશ્વર, હું તને જોઉં છું ક્યાંક ક્યાંક ને ક્યાંક.’', en: 'Opening couplet of Parvat Tara.' },
      questions: [
        { q: { gu: 'ઉપરોક્ત પંક્તિમાં કોને સંબોધન કર્યું છે?', en: 'Who is addressed?' }, a: { gu: 'ઈશ્વરને.', en: 'God.' } },
        { q: { gu: 'સરોવર માટે કયો કાવ્યાત્મક શબ્દ વપરાયો છે?', en: 'Poetic word for lake?' }, a: { gu: 'સરવર.', en: 'Sarvar.' } },
      ],
    },
    examOrientedQs: [
      { q: { gu: '‘પર્વત તારા’ કાવ્યની 4 પંક્તિઓ કંઠસ્થ લખો.', en: 'Write 4 lines from memory.' }, hint: { gu: 'પર્વત, સરવર, દરિયો, વૃક્ષોવાળી પંક્તિઓ લખો.', en: 'Focus on exact spelling.' } },
    ],
    pyqStatus: {
      gu: 'સત્તાવાર બોર્ડ PYQs અહીં બનાવટી રીતે ઉમેરવામાં આવ્યા નથી. ધોરણ 6 એ શાળાકક્ષાની GCERT પરીક્ષા હોવાથી ઉપરના પ્રશ્નો પાઠ્યપુસ્તક આધારિત ભારતજ્ઞાનપથ મોડેલ પ્રેક્ટિસ પ્રશ્નો છે.',
      en: 'No fabricated PYQs. Std 6 is school-assessed; all questions above are verified textbook-aligned BharatGyanPath practice items.',
    },
    fastRevisionNotes: [
      { gu: 'કવિ: સુરેશ દલાલ | પ્રકાર: પ્રાર્થનાગીત', en: 'Poet: Suresh Dalal | Prayer Poem' },
      { gu: 'પર્વત = ખંભા · સરોવર = આંખ · દરિયો = દિલ · વૃક્ષો = વાત', en: '4 key metaphors to memorize' },
      { gu: 'વિરુદ્ધાર્થી: પહોળા×સાંકડા, અજવાળું×અંધારું, સુગંધ×દુર્ગંધ', en: 'Top 3 antonyms' },
    ],
    practiceTestNote: {
      gu: 'નીચે ‘ઇન્ટરેક્ટિવ પ્રેક્ટિસ ટેસ્ટ’ બટનથી 25 MCQs ની લાઇવ ટેસ્ટ આપો અને તરત સ્કોર + સમજૂતી જુઓ.',
      en: 'Take the live 25-MCQ interactive test below with instant explanations.',
    },
  },

  // ================= CHAPTER 2: GUJARATI PROSE =================
  {
    id: 'g6-gu-ch10',
    standard: 6,
    subject: 'gujarati',
    chapterNo: 10,
    kind: 'prose',
    textbookEdition: 'GCERT ધોરણ 6 ગુજરાતી (‘પલાશ’ / સત્ર-1)',
    sourceLabel: 'Official GCERT Textbook Verified',
    chapterName: {
      gu: 'પાઠ 10: લેખણ ઝાલી નો રહી (લોકકથા)',
      en: 'Chapter 10: Lekhan Zali No Rahi (Folk Tale)',
    },
    authorIntro: {
      gu: 'લેખક: જોરાવરસિંહ જાદવ (ધોળકા/આકરુ) — ગુજરાતના જાણીતા લોકસાહિત્યકાર અને પદ્મશ્રી સન્માનિત સંશોધક. તેમણે સૌરાષ્ટ્ર અને ભાલ પંથકની લોકકથાઓને જીવંત ભાષામાં રજૂ કરી છે.',
      en: 'Author: Joravarsinh Jadav, Padma Shri folklorist famous for Bhal and Saurashtra folk narratives.',
    },
    learningObjectives: [
      { gu: 'ભાલ પંથકની તળપદી બોલી, કહેવતો અને રૂઢિપ્રયોગો સમજવા.', en: 'Understand Bhal dialect idioms and proverbs.' },
      { gu: 'મિત્રતા, મજાક અને અતિથિસત્કારની ભાવનાનું વિશ્લેષણ કરવું.', en: 'Analyze wit, friendship, and hospitality.' },
    ],
    introduction: {
      gu: '‘લેખણ ઝાલી નો રહી’ એ ગુજરાતના ભાલ પંથકની એક રમૂજી અને યાદગાર લોકકથા છે. કહળસંગ અને હરખચંદ શેઠ વચ્ચેના વ્યવહારમાં કઈ રીતે હરખચંદે પોતાની બુદ્ધિચાતુરીથી મજાકનો મીઠો બદલો લીધો તેની આ કથા છે.',
      en: 'A witty Bhal folk tale about Kahalsang and Harakhchand Sheth highlighting humor, sharp penmanship, and social etiquette.',
    },
    detailedExplanation: {
      gu: 'ગામના કહળસંગે હટાણું કરીને ઘરે જતી વખતે હરખચંદ શેઠનું કપાસિયાનું પોટકું પોતાના ગાડામાં મૂકવાની ના પાડી દીધી અને કહ્યું કે “બળદો બહુ વજન ખેંચી શકતા નથી.” સમય જતાં કહળસંગના પિતાના અવસાન પછી કાળોતરી (મરણનો કાગળ) લખાવવા કહળસંગ હરખચંદ શેઠ પાસે આવ્યા. ત્યારે શેઠે બધાં સગાંવહાલાંને સામૂહિક રીતે એક જ તારીખે નહીં પણ જુદા જુદા દિવસે બોલાવી દીધા! આખરે ગામના વડીલોની સમજાવટથી બંને વચ્ચે હસીમજાકમાં સમાધાન થયું અને ‘લેખણ ઝાલી નો રહી’ કહેવત પ્રસિદ્ધ થઈ.',
      en: 'After Kahalsang refuses to carry Harakhchand’s sack of cotton seeds in his cart, Harakhchand later uses clever irony while writing condolence letters, leading to a humorous village lesson.',
    },
    paragraphWise: [
      { label: { gu: 'પ્રસંગ 1: ભાલ પંથકની ઓળખ', en: 'Scene 1: Bhal Region' }, text: { gu: 'લેખકે પાઠની શરૂઆતમાં ભાલ પંથકની ધરતી, વરસાદ, માણસો અને તેની સંસ્કૃતિનું જીવંત વર્ણન કર્યું છે.', en: 'Vivid introduction to Bhal region geography and people.' }, takeaway: { gu: 'ગુજરાતી લોકબોલીનું સમૃદ્ધ સૌંદર્ય.', en: 'Rich regional vocabulary.' } },
      { label: { gu: 'પ્રસંગ 2: ગાડામાં કપાસિયાની ના', en: 'Scene 2: Refusal at Market' }, text: { gu: 'કહળસંગે હરખચંદ શેઠનું કપાસિયાનું પોટકું ગાડામાં ન લીધું.', en: 'Kahalsang refuses to load cotton seeds.' }, takeaway: { gu: 'વાણી-વ્યવહારમાં સહકારની જરૂરિયાત.', en: 'Cooperation matters in daily life.' } },
      { label: { gu: 'પ્રસંગ 3: કાળોતરી લખવાનો પ્રસંગ', en: 'Scene 3: Writing Letters' }, text: { gu: 'હરખચંદ શેઠે પોતાની કલમથી હસતું-રમતું સબક શીખવ્યું: “લેખણ ઝાલી નો રહી!”', en: 'Harakhchand playfully teaches a lesson via letters.' }, takeaway: { gu: 'બુદ્ધિથી આપેલો હળવો જવાબ.', en: 'Wit resolves conflict gently.' } },
    ],
    importantDefinitions: [
      { term: 'લોકકથા', definition: { gu: 'લોકોના મુખેથી પેઢી દર પેઢી ચાલતી આવેલી મનોરંજક અને બોધદાયક વાર્તા.', en: 'Traditional oral tale passed across generations.' } },
      { term: 'કાળોતરી', definition: { gu: 'કોઈના અવસાનની જાણ કરતો પત્ર.', en: 'Condolence/bereavement notice letter.' } },
      { term: 'હટાણું', definition: { gu: 'ઘર માટે ગામ/બજારમાંથી કરેલી ખરીદી.', en: 'Household market shopping.' } },
    ],
    importantFacts: [
      { gu: 'લેખક: જોરાવરસિંહ જાદવ (પદ્મશ્રી પુરસ્કાર વિજેતા).', en: 'Author: Joravarsinh Jadav.' },
      { gu: 'પંથક: ભાલ પંથક (અમદાવાદ–ભાવનગર વચ્ચેનો વિસ્તાર).', en: 'Setting: Bhal region of Gujarat.' },
      { gu: 'મુખ્ય પાત્રો: કહળસંગ અને હરખચંદ શેઠ.', en: 'Main characters: Kahalsang & Harakhchand Sheth.' },
    ],
    vocabulary: [
      { word: 'હટાણું', meaning: 'ખરીદી', synonym: 'બજારી' },
      { word: 'કપાસિયા', meaning: 'કપાસના બીજ', synonym: 'બીજ' },
      { word: 'કાળોતરી', meaning: 'મરણનો કાગળ' },
      { word: 'લેખણ', meaning: 'કલમ', synonym: 'પેન' },
      { word: 'ઝાલી', meaning: 'પકડીને, રોકીને' },
      { word: 'સંબંધી', meaning: 'સગાંવહાલાં', synonym: 'સ્નેહી' },
      { word: 'અક્કલ', meaning: 'બુદ્ધિ', synonym: 'મતિ', antonym: 'મૂર્ખામી' },
      { word: 'તાણી', meaning: 'ખેંચીને' },
    ],
    importantPoints: [
      { gu: 'રૂઢિપ્રયોગ: ‘લેખણ ઝાલી ન રહેવી’ = લખ્યા વિના ન રહેવું / આવેશમાં કલમ ચાલી જવી.', en: 'Key idiom meaning unstoppable pen.' },
      { gu: 'ભાલ પંથકની કહેવતો: “કપાળમાં ઊગે વાળ તો ભાલમાં ઊગે ઝાડ”.', en: 'Famous Bhal proverb in the lesson.' },
    ],
    textbookQA: [
      { q: { gu: 'હરખચંદ શેઠે શા માટે કાળોતરી લખવામાં અલગ-અલગ તારીખો લખી?', en: 'Why did Harakhchand write different dates?' }, a: { gu: 'ગાડામાં કપાસિયા ન મૂકવા બદલ કહળસંગને હળવી મજાકમાં પોતાની ભૂલનો અહેસાસ કરાવવા માટે.', en: 'To playfully remind Kahalsang of his earlier refusal.' } },
      { q: { gu: 'કહળસંગ ગાડામાં શું ભરીને આવતા હતા?', en: 'What did Kahalsang buy from the market?' }, a: { gu: 'હટાણું કરીને ઘરવપરાશની વસ્તુઓ (ગોળ, મીઠું, તેલ વગેરે).', en: 'Household groceries.' } },
    ],
    shortAnswers: [
      { q: { gu: 'ભાલ પંથક વિશે કઈ કહેવત જાણીતી છે?', en: 'Proverb about Bhal?' }, a: { gu: '“કપાળમાં ઊગે વાળ તો ભાલમાં ઊગે ઝાડ.”', en: 'Traditional proverb highlighting Bhal’s treeless flatlands.' } },
    ],
    longAnswers: [
      { q: { gu: 'હરખચંદ શેઠના સ્વભાવનું ચરિત્રચિત્રણ કરો.', en: 'Character sketch of Harakhchand Sheth.' }, a: { gu: 'હરખચંદ શેઠ ચતુર, વિનોદી, લખવામાં હોશિયાર અને વ્યવહારકુશળ હતા. તેમણે ગુસ્સો કરવાને બદલે બુદ્ધિચાતુરીથી મજાક દ્વારા કહળસંગને પોતાની ભૂલ સમજાવી.', en: 'Witty, literate, clever, and socially wise.' } },
    ],
    mcqs: makeMcqs([
      ['‘લેખણ ઝાલી નો રહી’ પાઠના લેખક કોણ છે?', 'Author of Lekhan Zali No Rahi?', [['જોરાવરસિંહ જાદવ', 'Joravarsinh Jadav'], ['ધૂમકેતુ', 'Dhumketu'], ['પન્નાલાલ પટેલ', 'Pannalal Patel'], ['બકુલ ત્રિપાઠી', 'Bakul Tripathi']], 0, 'જોરાવરસિંહ જાદવ જાણીતા લોકસાહિત્યકાર છે.', 'Joravarsinh Jadav.', 'basic'],
      ['આ પાઠનો સાહિત્ય પ્રકાર કયો છે?', 'Genre of this chapter?', [['લોકકથા', 'Folk tale'], ['કાવ્ય', 'Poem'], ['નિબંધ', 'Essay'], ['આત્મકથા', 'Autobiography']], 0, 'આ ભાલ પંથકની લોકકથા છે.', 'Folk tale.', 'basic'],
      ['આ કથા ગુજરાતના કયા પંથકની છે?', 'Region featured?', [['કચ્છ', 'Kutch'], ['ભાલ પંથક', 'Bhal'], ['ડાંગ', 'Dang'], ['ઝાલાવાડ', 'Zalawad']], 1, 'ભાલ પંથક.', 'Bhal region.', 'basic'],
      ['‘હટાણું’ એટલે શું?', 'Meaning of Hatanu?', [['બજારમાંથી ખરીદી', 'Market shopping'], ['ખેતીકામ', 'Farming'], ['લડાઈ', 'Fight'], ['પ્રવાસ', 'Travel']], 0, 'હટાણું = ઘર માટે ખરીદી.', 'Shopping.', 'basic'],
      ['‘કાળોતરી’ શબ્દનો અર્થ શું થાય?', 'Meaning of Kalotari?', [['લગ્નની કંકોતરી', 'Wedding card'], ['મરણનો કાગળ', 'Condolence letter'], ['નોકરીનો પત્ર', 'Job letter'], ['રજા ચિઠ્ઠી', 'Leave note']], 1, 'અવસાનની જાણ કરતો પત્ર.', 'Bereavement letter.', 'basic'],
      ['હરખચંદ શેઠ પાસે શું હતું જે ગાડામાં મૂકવાનું કહ્યું?', 'What sack did Harakhchand want loaded?', [['ઘઉં', 'Wheat'], ['કપાસિયા', 'Cotton seeds'], ['બાજરી', 'Millet'], ['ખાંડ', 'Sugar']], 1, 'કપાસિયાનું પોટકું.', 'Cotton seeds.', 'basic'],
      ['કહળસંગના ગાડામાં હરખચંદ શેઠનું પોટકું કોણે ન મૂકવા દીધું?', 'Who refused to carry it?', [['કહળસંગે', 'Kahalsang'], ['વડીલોએ', 'Elders'], ['ખેડૂતોએ', 'Farmers'], ['બાળકોએ', 'Children']], 0, 'કહળસંગે બળદ થાકી જવાનું બહાનું બતાવ્યું.', 'Kahalsang.', 'basic'],
      ['‘લેખણ’ એટલે શું?', 'Meaning of Lekhan?', [['પુસ્તક', 'Book'], ['કલમ / પેન', 'Pen'], ['કાગળ', 'Paper'], ['ચિત્ર', 'Picture']], 1, 'લેખણ = કલમ.', 'Pen.', 'basic'],
      ['‘અક્કલ’ શબ્દનો વિરુદ્ધાર્થી કયો છે?', 'Antonym of Akkal?', [['બુદ્ધિ', 'Wisdom'], ['મૂર્ખામી', 'Foolishness'], ['હોશિયારી', 'Cleverness'], ['સમજ', 'Sense']], 1, 'અક્કલ × મૂર્ખામી.', 'Wisdom × Foolishness.', 'basic'],
      ['“કપાળમાં ઊગે વાળ તો ___ માં ઊગે ઝાડ.”', 'Complete the proverb:', [['કચ્છ', 'Kutch'], ['ભાલ', 'Bhal'], ['ગીર', 'Gir'], ['ડાંગ', 'Dang']], 1, 'ભાલ પંથકની પ્રખ્યાત કહેવત.', 'Bhal.', 'basic'],
      ['જોરાવરસિંહ જાદવને કયો રાષ્ટ્રીય પુરસ્કાર મળ્યો છે?', 'National award given to Joravarsinh Jadav?', [['પદ્મશ્રી', 'Padma Shri'], ['નોબેલ', 'Nobel'], ['ભારત રત્ન', 'Bharat Ratna'], ['ઓસ્કાર', 'Oscar']], 0, 'લોકસાહિત્ય ક્ષેત્રે પદ્મશ્રીથી સન્માનિત.', 'Padma Shri.', 'intermediate'],
      ['‘લેખણ ઝાલી ન રહેવી’ રૂઢિપ્રયોગનો અર્થ?', 'Idiom meaning?', [['લખવાનું બંધ થવું', 'Stop writing'], ['લખ્યા વગર ન રહેવું / કલમ રોકી ન શકવી', 'Cannot stop writing'], ['કલમ તૂટી જવી', 'Pen breaks'], ['વાંચવું', 'Reading']], 1, 'આવેશ કે મજાકમાં કલમ રોકી ન શકવી.', 'Unable to hold back the pen.', 'intermediate'],
      ['પાઠમાં કયો રસ મુખ્ય છે?', 'Dominant literary mood?', [['ભયાનક', 'Horror'], ['હાસ્ય / વિનોદ', 'Humor'], ['વીર', 'Heroic'], ['કરુણ માત્ર', 'Only tragic']], 1, 'મજાક અને હાસ્યથી ભરપૂર લોકકથા.', 'Humor.', 'basic'],
      ['કહળસંગના પિતાના અવસાન પછી શું લખવા શેઠ પાસે આવ્યા?', 'What was Harakhchand asked to write?', [['કાળોતરી', 'Kalotari'], ['નિબંધ', 'Essay'], ['વાર્તા', 'Story'], ['બિલ', 'Bill']], 0, 'મરણની જાણ માટે કાળોતરી.', 'Kalotari.', 'basic'],
      ['‘પોટકું’ એટલે શું?', 'Meaning of Potku?', [['નાનું બાંધેલું ગાસડું / ગાંસડી', 'Small tied bundle'], ['પાણીનો ઘડો', 'Pot'], ['કપડું', 'Cloth'], ['લાકડું', 'Wood']], 0, 'કાપડમાં બાંધેલી નાની ગાંસડી.', 'Small bundle.', 'basic'],
      ['‘સગાંવહાલાં’ કયો સમાસ છે?', 'Samas of સગાંવહાલાં?', [['દ્વંદ્વ', 'Dvandva'], ['દ્વિગુ', 'Dvigu'], ['તત્પુરુષ', 'Tatpurush'], ['ઉપપદ', 'Upapad']], 0, 'સગાં અને વહાલાં → દ્વંદ્વ સમાસ.', 'Dvandva Samas.', 'advanced'],
      ['કહળસંગ અને હરખચંદ શેઠ વચ્ચે અંતે શું થયું?', 'How did the conflict end?', [['કાયમી ઝઘડો', 'Permanent fight'], ['હસીમજાકમાં સમાધાન', 'Humorous reconciliation'], ['ગામ છોડ્યું', 'Left village'], ['કોર્ટ કેસ', 'Court case']], 1, 'વડીલોની સમજાવટથી સુમેળ થયો.', 'Friendly reconciliation.', 'basic'],
      ['‘વાણિયો’ શબ્દ શા માટે વપરાય છે?', 'Term used for trader?', [['ખેડૂત', 'Farmer'], ['વેપારી / દુકાનદાર', 'Merchant/trader'], ['શિક્ષક', 'Teacher'], ['ડૉક્ટર', 'Doctor']], 1, 'વેપાર કરનાર.', 'Merchant.', 'basic'],
      ['કહળસંગનું વાહન કયું હતું?', 'Kahalsang’s vehicle?', [['બળદગાડું', 'Bullock cart'], ['ઘોડાગાડી', 'Horse cart'], ['સાયકલ', 'Bicycle'], ['ટ્રેક્ટર', 'Tractor']], 0, 'ગામડાંમાં બળદગાડાનો ઉપયોગ થતો.', 'Bullock cart.', 'basic'],
      ['‘સબક’ શબ્દનો સમાનાર્થી શું છે?', 'Synonym of Sabak?', [['પાઠ / બોધ', 'Lesson'], ['રમત', 'Game'], ['ખોરાક', 'Food'], ['ગીત', 'Song']], 0, 'સબક = પાઠ, શિખામણ.', 'Lesson.', 'basic'],
      ['પાઠની ભાષામાં કઈ વિશેષતા છે?', 'Language specialty?', [['અંગ્રેજી મિશ્રણ', 'Heavy English'], ['તળપદી લોકબોલી & કહેવતો', 'Regional folk dialect'], ['સંસ્કૃત શ્લોકો', 'Sanskrit only'], ['વિજ્ઞાન સૂત્રો', 'Formulas']], 1, 'ભાલ પંથકની જીવંત તળપદી બોલી.', 'Authentic Bhal dialect.', 'intermediate'],
      ['‘બુદ્ધિ’ શબ્દનું લિંગ કયું છે?', 'Gender of બુદ્ધિ?', [['પુલ્લિંગ', 'Masculine'], ['સ્ત્રીલિંગ', 'Feminine'], ['નપુંસકલિંગ', 'Neuter'], ['કોઈ નહીં', 'None']], 1, 'બુદ્ધિ કેવી? → સ્ત્રીલિંગ.', 'Kevi = Feminine.', 'basic'],
      ['‘ધરતી’ નો સમાનાર્થી શબ્દ કયો નથી?', 'NOT a synonym of Dharti?', [['પૃથ્વી', 'Earth'], ['વસુધા', 'Earth'], ['ધરા', 'Earth'], ['આકાશ', 'Sky']], 3, 'આકાશ = ગગન/નભ.', 'Sky.', 'basic'],
      ['કઈ બાબત આ પાઠમાંથી શીખવા મળે છે?', 'Key takeaway from chapter?', [['અસહકાર', 'Refusing help'], ['સહકાર, વિનોદ અને વિવેક', 'Cooperation, wit & etiquette'], ['ગુસ્સો', 'Anger'], ['કપટ', 'Deceit']], 1, 'સમાજમાં પરસ્પર સહકાર અને સદ્વ્યવહાર જરૂરી છે.', 'Cooperation & respect.', 'basic'],
      ['‘કપાસિયા’ કયા પાકમાંથી મળે છે?', 'Cotton seeds come from?', [['ઘઉં', 'Wheat'], ['કપાસ', 'Cotton'], ['મગફળી', 'Groundnut'], ['ડાંગર', 'Rice']], 1, 'કપાસના છોડમાંથી.', 'Cotton.', 'basic'],
    ], 'g6gu10'),
    trueFalse: [
      { statement: { gu: 'કહળસંગે હરખચંદ શેઠને હસતાં-હસતાં મદદ કરી.', en: 'Kahalsang happily helped Harakhchand.' }, isTrue: false, explanation: { gu: 'ખોટું — તેમણે કપાસિયા ગાડામાં મૂકવાની ના પાડી હતી.', en: 'He refused initially.' } },
      { statement: { gu: 'જોરાવરસિંહ જાદવ જાણીતા લોકસાહિત્યકાર છે.', en: 'Joravarsinh Jadav is a noted folklorist.' }, isTrue: true, explanation: { gu: 'સાચું — તેમને પદ્મશ્રી મળ્યો છે.', en: 'True.' } },
    ],
    fillBlanks: [
      { sentence: { gu: 'કપાળમાં ઊગે વાળ તો _____ માં ઊગે ઝાડ.', en: 'Proverb blank.' }, answer: 'ભાલ' },
      { sentence: { gu: 'હરખચંદ શેઠ પાસેથી કહળસંગે _____ લખાવી.', en: 'Document written.' }, answer: 'કાળોતરી' },
    ],
    matchFollowing: [
      { left: 'હટાણું', right: 'બજારમાંથી ખરીદી' },
      { left: 'કાળોતરી', right: 'મરણનો કાગળ' },
      { left: 'લેખણ', right: 'કલમ' },
    ],
    comprehension: {
      passage: { gu: '‘ગામના હરખચંદ શેઠે કપાસિયા ગાડામાં ન મૂકવા દેવાની મજાક યાદ રાખી અને લખતી વખતે તેમની લેખણ ઝાલી નો રહી.’', en: 'Summary passage.' },
      questions: [
        { q: { gu: 'પાઠનું શીર્ષક કઈ કહેવત/રૂઢિપ્રયોગ પરથી પડ્યું છે?', en: 'Which idiom forms the title?' }, a: { gu: 'લેખણ ઝાલી નો રહી.', en: 'Lekhan Zali No Rahi.' } },
      ],
    },
    examOrientedQs: [
      { q: { gu: 'ભાલ પંથકના લોકો અને બોલી વિશે 5 વાક્યો લખો.', en: 'Write 5 lines on Bhal region.' }, hint: { gu: 'કહેવત અને તળપદા શબ્દો ઉમેરો.', en: 'Include the proverb.' } },
    ],
    pyqStatus: {
      gu: 'સત્તાવાર બોર્ડ PYQs અહીં બનાવટી રીતે ઉમેરવામાં આવ્યા નથી. આ પાઠ્યપુસ્તક આધારિત ભારતજ્ઞાનપથ પ્રેક્ટિસ સામગ્રી છે.',
      en: 'No fabricated PYQs. Textbook-verified BharatGyanPath practice set.',
    },
    fastRevisionNotes: [
      { gu: 'લેખક: જોરાવરસિંહ જાદવ (પદ્મશ્રી) | પ્રકાર: લોકકથા', en: 'Author: Joravarsinh Jadav | Folk Tale' },
      { gu: 'પાત્રો: કહળસંગ & હરખચંદ શેઠ | પંથક: ભાલ', en: 'Characters & Region' },
    ],
    practiceTestNote: { gu: '25 MCQs ની લાઇવ ટેસ્ટ નીચે આપો.', en: 'Take the 25-MCQ test below.' },
  },

  // ================= ENGLISH UNIT 1 =================
  {
    id: 'g6-en-u1',
    standard: 6,
    subject: 'english',
    chapterNo: 1,
    kind: 'prose',
    textbookEdition: 'GCERT Std 6 English (Second Language) — Sem 1',
    sourceLabel: 'Official GCERT Textbook Verified',
    chapterName: {
      gu: 'Unit 1: Where Were You? (તમે ક્યાં હતા?)',
      en: 'Unit 1: Where Were You?',
    },
    authorIntro: {
      gu: 'GCERT સંપાદક મંડળ — ધોરણ 6 દ્વિતીય ભાષાનું પ્રથમ એકમ જે વિદ્યાર્થીઓને Simple Past Tense (was/were) અને સ્થળ/સમય દર્શાવતાં વાક્યો શીખવે છે.',
      en: 'GCERT Editorial Board — introduces Simple Past (was/were), locations, days, and daily school routines.',
    },
    learningObjectives: [
      { gu: '‘was’ અને ‘were’ નો સાચો ઉપયોગ શીખવો.', en: 'Use was/were accurately with subjects.' },
      { gu: 'ભૂતકાળમાં કોણ ક્યાં હતું તે પૂછવા અને કહેવાની કુશળતા (Where were you?).', en: 'Ask and answer past location questions.' },
    ],
    introduction: {
      gu: 'આ એકમમાં રમતો, ચિત્રો અને વાર્તાલાપ દ્વારા વિદ્યાર્થીઓને I/He/She/It → was અને We/You/They → were નો સરળ અભ્યાસ કરાવવામાં આવ્યો છે.',
      en: 'Activity-rich unit teaching Simple Past forms of “to be” alongside school vocabulary and rhyming activities.',
    },
    detailedExplanation: {
      gu: 'ગુજરાતી સમજૂતી: જ્યારે ભૂતકાળના કોઈ સમય (yesterday, last Sunday, in the morning) ની વાત હોય ત્યારે “હતો/હતી/હતું/હતા” કહેવા માટે was/were વપરાય છે. એકવચન (I, He, She, It, Rahul) સાથે was; બહુવચન (We, You, They, boys) સાથે were.',
      en: 'Rule: Singular subject + was; Plural subject (and You) + were. Negative: wasn’t / weren’t. Question: Was/Were + Subject + ...?',
    },
    paragraphWise: [
      { label: { gu: 'ભાગ 1: Let’s Recite & Activity', en: 'Part 1: Rhyme & Warm-up' }, text: { gu: 'રાઇમ અને ક્રિયાઓ દ્વારા ભૂતકાળના સ્થળો (bed, school, garden, market) ની ઓળખ.', en: 'Rhythm-based recall of days and locations.' }, takeaway: { gu: 'શબ્દભંડોળ મજબૂત થાય છે.', en: 'Builds active speaking confidence.' } },
      { label: { gu: 'ભાગ 2: Where Were You? (Dialogue)', en: 'Part 2: Classroom Dialogue' }, text: { gu: 'શિક્ષક પૂછે છે: “Where were you yesterday?” — વિદ્યાર્થી જવાબ આપે છે: “I was at home / I was in the library.”', en: 'Interactive Q&A using prepositions of place.' }, takeaway: { gu: 'in the garden, at home, on the playground.', en: 'Master place prepositions.' } },
      { label: { gu: 'ભાગ 3: Grammar Corner (was / were)', en: 'Part 3: Past of Be' }, text: { gu: 'હકાર, નકાર (was not / were not) અને પ્રશ્નવાક્યોની પ્રેક્ટિસ.', en: 'Affirmative, negative, and interrogative patterns.' }, takeaway: { gu: 'You સાથે હંમેશાં ‘were’ આવે!', en: 'Never write “You was”.' } },
    ],
    importantDefinitions: [
      { term: 'was', definition: { gu: 'એકવચન કર્તા (I, He, She, It) માટે ભૂતકાળનું ક્રિયાપદ (‘હતો/હતી/હતું’).', en: 'Past form of am/is for singular subjects.' } },
      { term: 'were', definition: { gu: 'બહુવચન કર્તા (We, You, They) માટે ભૂતકાળનું ક્રિયાપદ (‘હતા’).', en: 'Past form of are for plural subjects and “you”.' } },
    ],
    importantFacts: [
      { gu: 'Simple Past time markers: yesterday, last week, last Sunday, two days ago.', en: 'Key past-time signal words.' },
      { gu: 'Prepositions: at home, at school, in the garden, in the library.', en: 'Correct prepositions with places.' },
    ],
    vocabulary: [
      { word: 'yesterday', meaning: 'ગઈકાલે', antonym: 'tomorrow' },
      { word: 'absent', meaning: 'ગેરહાજર', antonym: 'present' },
      { word: 'sick', meaning: 'બીમાર', synonym: 'ill', antonym: 'healthy' },
      { word: 'library', meaning: 'પુસ્તકાલય' },
      { word: 'playground', meaning: 'રમતનું મેદાન' },
      { word: 'happy', meaning: 'ખુશ', synonym: 'glad', antonym: 'sad' },
      { word: 'evening', meaning: 'સાંજ', antonym: 'morning' },
      { word: 'remember', meaning: 'યાદ રાખવું', antonym: 'forget' },
    ],
    importantPoints: [
      { gu: 'I was, He was, She was, It was, We were, You were, They were.', en: 'Memorize the full conjugation table.' },
      { gu: 'Where = ક્યાં (સ્થળ પૂછવા માટે).', en: 'Where asks about location.' },
    ],
    textbookQA: [
      { q: { gu: 'How do you ask your friend where he was yesterday?', en: 'How do you ask your friend where he was yesterday?' }, a: { gu: '“Where were you yesterday?” (તમે ગઈકાલે ક્યાં હતા?)', en: '“Where were you yesterday?”' } },
      { q: { gu: 'Reply correctly: “Were you absent on Monday?”', en: 'Reply correctly: “Were you absent on Monday?”' }, a: { gu: '“Yes, I was.” અથવા “No, I wasn’t. I was present.”', en: '“Yes, I was.” / “No, I wasn’t.”' } },
    ],
    shortAnswers: [
      { q: { gu: 'Fill correctly: Rahul and Meet ___ at the zoo.', en: 'Rahul and Meet ___ at the zoo.' }, a: { gu: 'were (બે નામ = બહુવચન).', en: 'were (plural subject).' } },
    ],
    longAnswers: [
      { q: { gu: 'Write 5 simple sentences about where you were last Sunday using was/were.', en: 'Write 5 sentences about last Sunday.' }, a: { gu: '1. Last Sunday, I was at home in the morning. 2. My parents were in the kitchen. 3. At 10 a.m., I was at the library. 4. In the evening, my friends and I were on the playground. 5. We were very happy!', en: 'Five grammatically accurate Simple Past sentences.' } },
    ],
    mcqs: makeMcqs([
      ['Where ___ you yesterday evening?', 'Where ___ you yesterday evening?', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['am', 'am']], 1, '‘you’ અને ભૂતકાળ (yesterday) સાથે ‘were’ આવે.', 'Use “were” with “you” in past.', 'basic'],
      ['I ___ at home last Sunday.', 'I ___ at home last Sunday.', [['were', 'were'], ['are', 'are'], ['was', 'was'], ['is', 'is']], 2, '‘I’ સાથે ભૂતકાળમાં ‘was’ વપરાય.', 'Use “was” with “I”.', 'basic'],
      ['The children ___ in the garden.', 'The children ___ in the garden.', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['has', 'has']], 1, 'children = બહુવચન → were.', 'Children is plural → were.', 'basic'],
      ['Opposite of “absent” is ___.', 'Opposite of “absent” is ___.', [['ill', 'ill'], ['present', 'present'], ['late', 'late'], ['busy', 'busy']], 1, 'absent × present (હાજર).', 'Absent × Present.', 'basic'],
      ['Opposite of “yesterday” is ___.', 'Opposite of “yesterday” is ___.', [['today', 'today'], ['tomorrow', 'tomorrow'], ['last week', 'last week'], ['morning', 'morning']], 1, 'ગઈકાલે × આવતીકાલે.', 'Yesterday × Tomorrow.', 'basic'],
      ['Riya ___ sick last week.', 'Riya ___ sick last week.', [['was', 'was'], ['were', 'were'], ['are', 'are'], ['am', 'am']], 0, 'એકવચન નામ ‘Riya’ સાથે ‘was’.', 'Singular subject → was.', 'basic'],
      ['We ___ very happy after winning the match.', 'We ___ very happy after winning the match.', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['be', 'be']], 1, 'We → were.', 'We → were.', 'basic'],
      ['Choose the correct question:', 'Choose the correct question:', [['Where was you?', 'Where was you?'], ['Where were you?', 'Where were you?'], ['Where you were?', 'Where you were?'], ['Where did you was?', 'Where did you was?']], 1, 'સાચો ક્રમ: Where + were + you?', 'Correct order: Where were you?', 'basic'],
      ['Negative form of “was not” is ___.', 'Contraction of “was not”:', [['wasn’t', 'wasn’t'], ['weren’t', 'weren’t'], ['isn’t', 'isn’t'], ['don’t', 'don’t']], 0, 'was + not = wasn’t.', 'wasn’t.', 'basic'],
      ['My father and mother ___ in Rajkot yesterday.', 'My father and mother ___ in Rajkot yesterday.', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['am', 'am']], 1, 'બે વ્યક્તિ = બહુવચન → were.', 'Compound plural subject → were.', 'basic'],
      ['It ___ very cold last night.', 'It ___ very cold last night.', [['were', 'were'], ['was', 'was'], ['are', 'are'], ['be', 'be']], 1, 'It → was.', 'It → was.', 'basic'],
      ['“___ they at the railway station?” — “Yes, they were.”', '“___ they at the railway station?”', [['Was', 'Was'], ['Were', 'Were'], ['Is', 'Is'], ['Are', 'Are']], 1, 'They → Were.', 'They → Were.', 'basic'],
      ['Synonym of “sick” is ___.', 'Synonym of “sick” is ___.', [['strong', 'strong'], ['ill', 'ill'], ['fast', 'fast'], ['glad', 'glad']], 1, 'sick = ill (બીમાર).', 'ill.', 'basic'],
      ['Choose the right preposition: He was ___ home.', 'He was ___ home.', [['in', 'in'], ['at', 'at'], ['to', 'to'], ['of', 'of']], 1, '‘at home’ સાચો પ્રયોગ છે.', 'Fixed phrase: at home.', 'intermediate'],
      ['Choose the past-time word:', 'Which word signals past tense?', [['tomorrow', 'tomorrow'], ['next year', 'next year'], ['yesterday', 'yesterday'], ['now', 'now']], 2, 'yesterday = ભૂતકાળ સૂચવે છે.', 'yesterday.', 'basic'],
      ['There ___ five books on the table yesterday.', 'There ___ five books on the table yesterday.', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['am', 'am']], 1, 'five books = બહુવચન → were.', 'Plural noun → were.', 'intermediate'],
      ['There ___ a pen in my pocket.', 'There ___ a pen in my pocket.', [['was', 'was'], ['were', 'were'], ['are', 'are'], ['have', 'have']], 0, 'a pen = એકવચન → was.', 'Singular noun → was.', 'basic'],
      ['Which Wh- word asks about a PLACE?', 'Wh- word for place?', [['When', 'When'], ['Where', 'Where'], ['Who', 'Who'], ['Why', 'Why']], 1, 'Where = ક્યાં (સ્થળ).', 'Where.', 'basic'],
      ['Which Wh- word asks about TIME?', 'Wh- word for time?', [['When', 'When'], ['Where', 'Where'], ['What', 'What'], ['Who', 'Who']], 0, 'When = ક્યારે (સમય).', 'When.', 'basic'],
      ['The boys ___ NOT noisy in the library.', 'The boys ___ NOT noisy in the library.', [['was', 'was'], ['were', 'were'], ['is', 'is'], ['am', 'am']], 1, 'boys → were.', 'Plural → were.', 'basic'],
      ['Meaning of “remember” in Gujarati:', 'Meaning of “remember”?', [['ભૂલી જવું', 'Forget'], ['યાદ રાખવું', 'Remember'], ['દોડવું', 'Run'], ['લખવું', 'Write']], 1, 'remember = યાદ રાખવું.', 'Remember = યાદ રાખવું.', 'basic'],
      ['“Was she late?” — Short negative answer:', 'Short negative reply to “Was she late?”', [['No, she weren’t.', 'No, she weren’t.'], ['No, she wasn’t.', 'No, she wasn’t.'], ['No, she isn’t.', 'No, she isn’t.'], ['No, she don’t.', 'No, she don’t.']], 1, 'No, she wasn’t.', 'Correct match.', 'basic'],
      ['Choose correct spelling:', 'Correct spelling?', [['yesturday', 'yesturday'], ['yesterday', 'yesterday'], ['yestrday', 'yestrday'], ['yestardey', 'yestardey']], 1, 'Y-E-S-T-E-R-D-A-Y.', 'yesterday.', 'basic'],
      ['He and I ___ good friends.', 'He and I ___ good friends.', [['was', 'was'], ['were', 'were'], ['am', 'am'], ['is', 'is']], 1, 'He and I = We → were.', 'Two people → were.', 'intermediate'],
      ['What is the plural of “child”?', 'Plural of child?', [['childs', 'childs'], ['children', 'children'], ['childrens', 'childrens'], ['childes', 'childes']], 1, 'child → children (અનિયમિત બહુવચન).', 'Irregular plural: children.', 'intermediate'],
    ], 'g6en1'),
    trueFalse: [
      { statement: { gu: '“You was happy” સાચું અંગ્રેજી વાક્ય છે.', en: '“You was happy” is correct.' }, isTrue: false, explanation: { gu: 'ખોટું — You સાથે હંમેશાં ‘were’ વપરાય.', en: 'Always use “You were”.' } },
      { statement: { gu: '“absent” નો વિરુદ્ધાર્થી “present” થાય.', en: 'Opposite of absent is present.' }, isTrue: true, explanation: { gu: 'સાચું.', en: 'True.' } },
    ],
    fillBlanks: [
      { sentence: { gu: 'Yesterday, I ___ at my uncle’s house.', en: 'Yesterday, I ___ at my uncle’s house.' }, answer: 'was' },
      { sentence: { gu: 'They ___ in the playground at 5 p.m.', en: 'They ___ in the playground at 5 p.m.' }, answer: 'were' },
    ],
    matchFollowing: [
      { left: 'I / He / She / It', right: 'was' },
      { left: 'We / You / They', right: 'were' },
      { left: 'Where', right: 'ક્યાં (Place)' },
      { left: 'When', right: 'ક્યારે (Time)' },
    ],
    comprehension: {
      passage: { gu: '“Last Sunday, Amit and Priya were at the science fair. It was very big. Amit was excited, and Priya was happy to see the robots.”', en: 'Short passage using was/were.' },
      questions: [
        { q: { gu: 'Where were Amit and Priya last Sunday?', en: 'Where were Amit and Priya?' }, a: { gu: 'They were at the science fair.', en: 'At the science fair.' } },
      ],
    },
    examOrientedQs: [
      { q: { gu: 'Change into interrogative: “She was in Surat.”', en: 'Make question.' }, hint: { gu: 'Was she in Surat?', en: 'Move Was to front.' } },
    ],
    pyqStatus: { gu: 'ધોરણ 6 માટે સત્તાવાર બોર્ડ PYQs નથી; આ GCERT આધારિત ભારતજ્ઞાનપથ પ્રેક્ટિસ સેટ છે.', en: 'School-level GCERT unit; no fabricated PYQs.' },
    fastRevisionNotes: [
      { gu: 'I/He/She/It + was · We/You/They + were', en: 'Core rule' },
      { gu: 'at home · in the garden · on the playground', en: 'Place prepositions' },
    ],
    practiceTestNote: { gu: '25 MCQs ની લાઇવ ટેસ્ટ નીચે આપો.', en: 'Take the live 25-MCQ test.' },
  },

  // ================= ENGLISH UNIT 2 =================
  {
    id: 'g6-en-u2',
    standard: 6,
    subject: 'english',
    chapterNo: 2,
    kind: 'prose',
    textbookEdition: 'GCERT Std 6 English (Second Language) — Sem 1',
    sourceLabel: 'Official GCERT Textbook Verified',
    chapterName: {
      gu: 'Unit 2: Two: Mo-Chho (મૂછો અને વાર્તા)',
      en: 'Unit 2: Two: Mo-Chho',
    },
    authorIntro: {
      gu: 'GCERT સંપાદક મંડળ — ધોરણ 6 નું રમૂજી એકમ જે બે મિત્રો / મૂછોના આકાર (Moustache) અને Simple Past verbs (V2) દ્વારા વાંચન તથા વ્યાકરણ શીખવે છે.',
      en: 'A humorous GCERT unit exploring friendship, appearance words, and Simple Past verbs (V2).',
    },
    learningObjectives: [
      { gu: 'નિયમિત (-ed) અને અનિયમિત ભૂતકાળના ક્રિયાપદો (V2) ઓળખવા.', en: 'Recognize regular and irregular past verbs.' },
      { gu: 'કથામાંથી પાત્રવર્ણન અને વિરુદ્ધાર્થી/સમાનાર્થી શબ્દો શીખવા.', en: 'Build descriptive vocabulary.' },
    ],
    introduction: {
      gu: 'આ રસપ્રદ એકમમાં એક વ્યક્તિની મૂછોને લગતી મજેદાર ઘટનાઓ તથા Simple Past Tense (V2) નો રોજિંદા જીવનમાં ઉપયોગ શીખવવામાં આવ્યો છે.',
      en: 'Combines storytelling humor with core grammar: Simple Past forms, opposites, and character description.',
    },
    detailedExplanation: {
      gu: 'ગુજરાતીમાં સમજૂતી: જ્યારે ભૂતકાળની પૂર્ણ થયેલી ક્રિયા દર્શાવવી હોય ત્યારે ક્રિયાપદનું બીજું રૂપ (V2) વપરાય છે — જેમ કે play → played, walk → walked, go → went, see → saw, have → had.',
      en: 'Simple Past describes completed actions using V2 (regular -ed or irregular verb forms).',
    },
    paragraphWise: [
      { label: { gu: 'ભાગ 1: Meet the Characters', en: 'Part 1: Characters & Appearance' }, text: { gu: '‘Mo-Chho’ એટલે મૂછો — પાત્રોના વર્ણનમાં long, short, thick, thin, curly જેવા વિશેષણો.', en: 'Introduces descriptive adjectives.' }, takeaway: { gu: 'Adjectives describe nouns clearly.', en: 'Descriptive vocabulary.' } },
      { label: { gu: 'ભાગ 2: Past Tense Verbs', en: 'Part 2: Action Verbs in Past' }, text: { gu: 'કહાનીના બધા વાક્યો ભૂતકાળ (V2) માં છે.', en: 'Regular (-ed) & irregular verbs.' }, takeaway: { gu: 'didn’t + V1 rule.', en: 'Key exam rule.' } },
    ],
    importantDefinitions: [
      { term: 'Regular Verb', definition: { gu: 'જેની પાછળ -ed લગાવવાથી ભૂતકાળ બને (walk → walked).', en: 'Forms past tense by adding -ed.' } },
      { term: 'Irregular Verb', definition: { gu: 'જેનું ભૂતકાળનું રૂપ અલગ જ બને (go → went, eat → ate).', en: 'Forms past tense uniquely without -ed.' } },
    ],
    importantFacts: [
      { gu: 'Simple Past Formula: Subject + V2 + Object.', en: 'Affirmative rule.' },
      { gu: 'Negative/Question: did / didn’t + V1 (મૂળ ક્રિયાપદ).', en: 'Never use V2 with did!' },
    ],
    vocabulary: [
      { word: 'moustache', meaning: 'મૂછો' },
      { word: 'thick', meaning: 'જાડું / ઘાટું', antonym: 'thin' },
      { word: 'long', meaning: 'લાંબુ', antonym: 'short' },
      { word: 'funny', meaning: 'રમૂજી', antonym: 'serious' },
      { word: 'friend', meaning: 'મિત્ર', antonym: 'enemy' },
      { word: 'clever', meaning: 'ચતુર / હોશિયાર', synonym: 'smart', antonym: 'foolish' },
      { word: 'proud', meaning: 'ગર્વ અનુભવવું', antonym: 'humble' },
      { word: 'smile', meaning: 'સ્મિત કરવું', antonym: 'cry' },
    ],
    importantPoints: [
      { gu: 'go→went · come→came · see→saw · buy→bought · write→wrote.', en: 'Top 5 irregular verbs.' },
    ],
    textbookQA: [
      { q: { gu: 'Write the past form of: walk, play, go, see, buy.', en: 'Past forms?' }, a: { gu: 'walked, played, went, saw, bought.', en: 'walked, played, went, saw, bought.' } },
    ],
    shortAnswers: [
      { q: { gu: 'Change into negative: “He saw a funny movie.”', en: 'Make negative.' }, a: { gu: '“He did not (didn’t) see a funny movie.”', en: 'did not + V1 (see).' } },
    ],
    longAnswers: [
      { q: { gu: 'Describe your best friend in 5 sentences using adjectives.', en: 'Describe your best friend.' }, a: { gu: '1. My best friend’s name is Aarav. 2. He is very clever and helpful. 3. He has short black hair. 4. He always smiles and speaks politely. 5. We play cricket together every evening.', en: 'Simple descriptive paragraph.' } },
    ],
    mcqs: makeMcqs([
      ['Past tense of “go” is ___.', 'Past tense of “go”:', [['goed', 'goed'], ['went', 'went'], ['gone', 'gone'], ['going', 'going']], 1, 'go → went (અનિયમિત ક્રિયાપદ).', 'went.', 'basic'],
      ['Past tense of “see” is ___.', 'Past tense of “see”:', [['seed', 'seed'], ['saw', 'saw'], ['seen', 'seen'], ['sees', 'sees']], 1, 'see → saw.', 'saw.', 'basic'],
      ['Past tense of “buy” is ___.', 'Past tense of “buy”:', [['buyed', 'buyed'], ['bought', 'bought'], ['brought', 'brought'], ['buys', 'buys']], 1, 'buy → bought.', 'bought.', 'basic'],
      ['Past tense of “walk” is ___.', 'Past tense of “walk”:', [['walked', 'walked'], ['walkt', 'walkt'], ['woke', 'woke'], ['walks', 'walks']], 0, 'નિયમિત ક્રિયાપદ → walked.', 'walked.', 'basic'],
      ['He did not ___ to school yesterday.', 'He did not ___ to school yesterday.', [['went', 'went'], ['go', 'go'], ['going', 'going'], ['gone', 'gone']], 1, 'did not પછી હંમેશાં V1 આવે.', 'Use base verb after did not.', 'intermediate'],
      ['Opposite of “thick” is ___.', 'Opposite of “thick”:', [['big', 'big'], ['thin', 'thin'], ['long', 'long'], ['heavy', 'heavy']], 1, 'thick × thin.', 'thin.', 'basic'],
      ['Opposite of “clever” is ___.', 'Opposite of “clever”:', [['smart', 'smart'], ['foolish', 'foolish'], ['kind', 'kind'], ['bright', 'bright']], 1, 'clever × foolish.', 'foolish.', 'basic'],
      ['Opposite of “long” is ___.', 'Opposite of “long”:', [['tall', 'tall'], ['short', 'short'], ['wide', 'wide'], ['big', 'big']], 1, 'long × short.', 'short.', 'basic'],
      ['Past tense of “come” is ___.', 'Past tense of “come”:', [['comed', 'comed'], ['came', 'came'], ['comes', 'comes'], ['coming', 'coming']], 1, 'come → came.', 'came.', 'basic'],
      ['Past tense of “eat” is ___.', 'Past tense of “eat”:', [['eated', 'eated'], ['ate', 'ate'], ['eaten', 'eaten'], ['eats', 'eats']], 1, 'eat → ate.', 'ate.', 'basic'],
      ['Past tense of “write” is ___.', 'Past tense of “write”:', [['writed', 'writed'], ['wrote', 'wrote'], ['written', 'written'], ['writes', 'writes']], 1, 'write → wrote.', 'wrote.', 'basic'],
      ['Past tense of “have” is ___.', 'Past tense of “have”:', [['haved', 'haved'], ['had', 'had'], ['has', 'has'], ['having', 'having']], 1, 'have → had.', 'had.', 'basic'],
      ['Did you ___ your homework?', 'Did you ___ your homework?', [['finished', 'finished'], ['finish', 'finish'], ['finishing', 'finishing'], ['finishes', 'finishes']], 1, 'Did પછી V1 (finish).', 'Base verb after Did.', 'intermediate'],
      ['Synonym of “clever” is ___.', 'Synonym of “clever”:', [['lazy', 'lazy'], ['smart', 'smart'], ['slow', 'slow'], ['sad', 'sad']], 1, 'clever = smart.', 'smart.', 'basic'],
      ['Meaning of “moustache” in Gujarati:', 'Gujarati meaning of moustache:', [['દાઢી', 'Beard'], ['મૂછો', 'Moustache'], ['વાળ', 'Hair'], ['આંખ', 'Eye']], 1, 'moustache = મૂછો.', 'મૂછો.', 'basic'],
      ['She ___ a sweet song last night.', 'She ___ a sweet song last night.', [['sing', 'sing'], ['sang', 'sang'], ['sung', 'sung'], ['sings', 'sings']], 1, 'sing → sang.', 'sang.', 'basic'],
      ['They ___ cricket on Sunday.', 'They ___ cricket on Sunday.', [['played', 'played'], ['play', 'play'], ['plays', 'plays'], ['playing', 'playing']], 0, 'play → played.', 'played.', 'basic'],
      ['Opposite of “funny” is ___.', 'Opposite of “funny”:', [['serious', 'serious'], ['comic', 'comic'], ['happy', 'happy'], ['glad', 'glad']], 0, 'funny × serious.', 'serious.', 'basic'],
      ['Identify the adjective: “He has a long moustache.”', 'Adjective in sentence?', [['He', 'He'], ['has', 'has'], ['long', 'long'], ['moustache', 'moustache']], 2, 'long = ગુણવર્ણન કરતું વિશેષણ.', 'long.', 'basic'],
      ['Past tense of “bring” is ___.', 'Past tense of “bring”:', [['bought', 'bought'], ['brought', 'brought'], ['bringed', 'bringed'], ['brings', 'brings']], 1, 'bring → brought (buy → bought).', 'brought.', 'intermediate'],
      ['Opposite of “friend” is ___.', 'Opposite of “friend”:', [['mate', 'mate'], ['enemy', 'enemy'], ['pal', 'pal'], ['brother', 'brother']], 1, 'friend × enemy.', 'enemy.', 'basic'],
      ['Past tense of “take” is ___.', 'Past tense of “take”:', [['taked', 'taked'], ['took', 'took'], ['taken', 'taken'], ['takes', 'takes']], 1, 'take → took.', 'took.', 'basic'],
      ['Past tense of “give” is ___.', 'Past tense of “give”:', [['gived', 'gived'], ['gave', 'gave'], ['given', 'given'], ['gives', 'gives']], 1, 'give → gave.', 'gave.', 'basic'],
      ['Choose correct spelling:', 'Correct spelling?', [['mustach', 'mustach'], ['moustache', 'moustache'], ['moustash', 'moustash'], ['mustash', 'mustash']], 1, 'M-O-U-S-T-A-C-H-E.', 'moustache.', 'intermediate'],
      ['“Didn’t” is the short form of:', 'Contraction “didn’t” stands for:', [['do not', 'do not'], ['does not', 'does not'], ['did not', 'did not'], ['done not', 'done not']], 2, 'did + not = didn’t.', 'did not.', 'basic'],
    ], 'g6en2'),
    trueFalse: [
      { statement: { gu: '“I didn’t went” સાચું વાક્ય છે.', en: '“I didn’t went” is correct.' }, isTrue: false, explanation: { gu: 'ખોટું — didn’t પછી V1 “go” આવે.', en: 'Use “didn’t go”.' } },
    ],
    fillBlanks: [
      { sentence: { gu: 'He ___ (go) to Ahmedabad yesterday.', en: 'He ___ to Ahmedabad yesterday.' }, answer: 'went' },
      { sentence: { gu: 'She ___ (write) a letter last week.', en: 'She ___ a letter last week.' }, answer: 'wrote' },
    ],
    matchFollowing: [
      { left: 'go', right: 'went' },
      { left: 'see', right: 'saw' },
      { left: 'buy', right: 'bought' },
      { left: 'bring', right: 'brought' },
    ],
    comprehension: {
      passage: { gu: '“Yesterday Rohan bought a new notebook. He wrote neat answers and showed them to his clever friend.”', en: 'Past-tense passage.' },
      questions: [
        { q: { gu: 'What did Rohan buy?', en: 'What did Rohan buy?' }, a: { gu: 'A new notebook.', en: 'A new notebook.' } },
      ],
    },
    examOrientedQs: [
      { q: { gu: 'Distinguish “bought” vs “brought” with examples.', en: 'bought vs brought.' }, hint: { gu: 'buy = ખરીદવું (bought); bring = લાવવું (brought).', en: 'Classic spelling trap.' } },
    ],
    pyqStatus: { gu: 'ધોરણ 6 માટે સત્તાવાર બોર્ડ PYQs નથી; આ GCERT આધારિત ભારતજ્ઞાનપથ પ્રેક્ટિસ સેટ છે.', en: 'No fabricated PYQs.' },
    fastRevisionNotes: [
      { gu: 'Regular (+ed) vs Irregular verbs (go→went, see→saw)', en: 'Core rule' },
      { gu: 'did / didn’t + V1 (ક્યારેય V2 નહીં!)', en: 'Most common mistake rule' },
    ],
    practiceTestNote: { gu: '25 MCQs ની લાઇવ ટેસ્ટ નીચે આપો.', en: 'Take the 25-MCQ test.' },
  },
];
