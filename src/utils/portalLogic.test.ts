import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/catalog';
import { CA_MULTI_TYPE_MCQS } from '../data/caMultiTypeMcqs';
import {
  buildCustomQuiz,
  buildDailyQuiz,
  buildMultiTypeQuiz,
  computeDaySummaries,
  computeExamCounts,
  computeTopicCounts,
  enrichArticleMcqs,
  filterArticles,
  formatStudyNotesText,
  inferMcqType,
  scoreQuiz,
} from './portalLogic';
import {
  buildArticleShareText,
  buildArticleShareUrl,
  buildQuizChallengeShareText,
  buildTelegramHref,
  buildWhatsAppHref,
} from './shareUtils';
import {
  formatFirebaseAuthError,
  getFirebaseAuthErrorCode,
  isValidEmailFormat,
  validateSignInForm,
  validateSignUpForm,
} from './authUtils';

test('filterArticles returns latest sorted articles when no filters are active', () => {
  const list = filterArticles(ARTICLES);
  assert.equal(list.length, ARTICLES.length);
  for (let i = 1; i < list.length; i++) {
    assert.ok(list[i - 1].date >= list[i].date, 'articles should be sorted descending by date');
  }
});

test('filterArticles filters by topic, day, exam, imp, and bilingual search query', () => {
  const envOnly = filterArticles(ARTICLES, { topicId: 'environment' });
  assert.ok(envOnly.length > 0);
  assert.ok(envOnly.every((a) => a.topicId === 'environment'));

  const impOnly = filterArticles(ARTICLES, { sortMode: 'imp' });
  assert.ok(impOnly.length > 0);
  assert.ok(impOnly.every((a) => a.isImp));

  const searchEn = filterArticles(ARTICLES, { query: 'Panipat' });
  assert.equal(searchEn.length, 1);
  assert.equal(searchEn[0].id, 'art-saf-flight-2026');

  const searchGu = filterArticles(ARTICLES, { query: 'ભરૂચ' });
  assert.equal(searchGu.length, 1);
  assert.equal(searchGu[0].id, 'art-pm-setu-bharuch-2026');
});

test('computeTopicCounts, computeExamCounts, and computeDaySummaries compute accurate totals', () => {
  const topicCounts = computeTopicCounts(ARTICLES);
  const totalFromTopics = Object.values(topicCounts).reduce((acc, n) => acc + n, 0);
  assert.equal(totalFromTopics, ARTICLES.length);

  const examCounts = computeExamCounts(ARTICLES);
  assert.ok((examCounts['GPSC_CLASS_1_2'] ?? 0) >= 5);

  const days = computeDaySummaries(ARTICLES, '2026-12');
  assert.ok(days.length >= 4);
  assert.equal(days[0].date, '2026-12-19');
  assert.equal(days[0].dayShort, 'Sat');
});

test('buildDailyQuiz and buildCustomQuiz extract valid MCQs', () => {
  const daily = buildDailyQuiz(ARTICLES, '2026-12-18');
  assert.ok(daily.length >= 5);

  const custom = buildCustomQuiz(ARTICLES, { topicId: 'environment', count: 2 });
  assert.equal(custom.length, 2);
});

test('scoreQuiz calculates attempted, correct, wrong, unanswered, and accuracy', () => {
  const questions = buildDailyQuiz(ARTICLES, '2026-12-18').slice(0, 4);
  const answers: Record<string, number> = {
    [questions[0].id]: questions[0].correctIndex,
    [questions[1].id]: (questions[1].correctIndex + 1) % 4,
    [questions[2].id]: questions[2].correctIndex,
  };
  const summary = scoreQuiz(questions, answers);
  assert.equal(summary.total, 4);
  assert.equal(summary.attempted, 3);
  assert.equal(summary.correct, 2);
  assert.equal(summary.wrong, 1);
  assert.equal(summary.unanswered, 1);
  assert.equal(summary.accuracy, 50);
});

test('formatStudyNotesText includes bilingual title, key facts, and MCQs', () => {
  const note = formatStudyNotesText(ARTICLES[0], 'gu');
  assert.ok(note.includes('BharatGyanPath'));
  assert.ok(note.includes(ARTICLES[0].title.gu));
  assert.ok(note.includes('PRACTICE MCQs:'));
});

test('ARTICLES includes full 12-month 2026 archive with unique IDs and MCQs', () => {
  const uniqueIds = new Set(ARTICLES.map((a) => a.id));
  assert.equal(uniqueIds.size, ARTICLES.length, 'every article ID must be unique');

  for (let month = 1; month <= 12; month++) {
    const ym = `2026-${String(month).padStart(2, '0')}`;
    const monthArticles = filterArticles(ARTICLES, { month: ym });
    assert.ok(monthArticles.length >= 2, `expected at least 2 articles for ${ym}`);
    for (const art of monthArticles) {
      assert.ok(art.title.gu.length > 0 && art.title.en.length > 0);
      assert.ok(art.mcqs.length >= 1, `expected MCQs for ${art.id}`);
    }
  }
});

test('shareUtils constructs valid article deep links and viral WhatsApp/Telegram URLs', () => {
  const url = buildArticleShareUrl('my-article-slug', 'https://bharatgyanpathclasses.com');
  assert.equal(url, 'https://bharatgyanpathclasses.com/?article=my-article-slug');

  const artShare = buildArticleShareText(ARTICLES[0], 'gu', 'https://bharatgyanpathclasses.com');
  assert.ok(artShare.text.includes(ARTICLES[0].title.gu));
  assert.ok(buildWhatsAppHref(artShare.text, artShare.url).startsWith('https://wa.me/?text='));
  assert.ok(buildTelegramHref(artShare.text, artShare.url).startsWith('https://t.me/share/url?'));

  const quizShare = buildQuizChallengeShareText(8, 10, 80, 'gu', 'https://bharatgyanpathclasses.com');
  assert.ok(quizShare.text.includes('8/10 (80%)'));
});

test('filterArticles and computeDaySummaries support year-level filtering', () => {
  const year2026 = filterArticles(ARTICLES, { year: '2026' });
  assert.ok(year2026.length > 0);
  assert.ok(year2026.every((a) => a.date.startsWith('2026-')));

  const yearNone = filterArticles(ARTICLES, { year: '2019' });
  assert.equal(yearNone.length, 0);

  const yearDays = computeDaySummaries(ARTICLES, null, '2026');
  assert.ok(yearDays.length >= 12);
  assert.ok(yearDays.every((d) => d.date.startsWith('2026-')));

  const monthDays = computeDaySummaries(ARTICLES, '2026-12', '2026');
  assert.ok(monthDays.every((d) => d.date.startsWith('2026-12-')));
});

test('CA_MULTI_TYPE_MCQS covers all 5 MCQ types and buildMultiTypeQuiz filters accurately', () => {
  const uniqueIds = new Set(CA_MULTI_TYPE_MCQS.map((q) => q.id));
  assert.equal(uniqueIds.size, CA_MULTI_TYPE_MCQS.length);

  const typesPresent = new Set(CA_MULTI_TYPE_MCQS.map((q) => inferMcqType(q)));
  for (const t of ['factual', 'statement', 'assertion', 'matching', 'negative'] as const) {
    assert.ok(typesPresent.has(t), `expected MCQ type ${t}`);
  }

  const combined = [...CA_MULTI_TYPE_MCQS, ...enrichArticleMcqs(ARTICLES)];
  const matching = buildMultiTypeQuiz(combined, { type: 'matching', count: 20 });
  assert.ok(matching.length >= 4);
  assert.ok(matching.every((q) => inferMcqType(q) === 'matching'));

  const gujStmt = buildMultiTypeQuiz(combined, { topicId: 'gujarat', type: 'statement', count: 10 });
  assert.ok(gujStmt.length >= 1);
  assert.ok(gujStmt.every((q) => q.topicId === 'gujarat'));
});

test('GCERT Language Master Course covers Std 6-12, 25 MCQs per Phase 1 chapter, Grammar, Writing & Papers A-G', async () => {
  const { GCERT_LANG_SYLLABUS } = await import('../data/gcertLangSyllabus');
  const { GCERT_PHASE1_STD6_CHAPTERS } = await import('../data/gcertPhase1Std6');
  const { GUJARATI_GRAMMAR_LESSONS, ENGLISH_GRAMMAR_LESSONS } = await import('../data/gcertGrammarData');
  const { WRITING_SKILLS_GUIDES } = await import('../data/gcertWritingData');
  const { GCERT_MODEL_PAPERS } = await import('../data/gcertModelPapers');

  assert.deepEqual(
    GCERT_LANG_SYLLABUS.map((s) => s.standard),
    [6, 7, 8, 9, 10, 11, 12],
  );
  for (const s of GCERT_LANG_SYLLABUS) {
    assert.ok(s.gujaratiTextbook.chapters.length >= 5);
    assert.ok(s.englishTextbook.chapters.length >= 5);
  }

  const seenMcqIds = new Set<string>();
  assert.ok(GCERT_PHASE1_STD6_CHAPTERS.length >= 4);
  for (const ch of GCERT_PHASE1_STD6_CHAPTERS) {
    assert.ok(ch.mcqs.length >= 25, `expected >=25 MCQs in ${ch.id}`);
    for (const q of ch.mcqs) {
      assert.ok(!seenMcqIds.has(q.id), `duplicate MCQ ID ${q.id}`);
      seenMcqIds.add(q.id);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    }
  }

  assert.ok(GUJARATI_GRAMMAR_LESSONS.length >= 10);
  assert.ok(ENGLISH_GRAMMAR_LESSONS.length >= 8);
  assert.ok(WRITING_SKILLS_GUIDES.length >= 8);

  const paperCodes = new Set(GCERT_MODEL_PAPERS.map((p) => p.patternCode));
  for (const code of ['A', 'B', 'C', 'D', 'E', 'F', 'G'] as const) {
    assert.ok(paperCodes.has(code), `missing model paper pattern ${code}`);
  }
});

test('All Std 6-12 standards and streams include ALL required subjects and syllabi', async () => {
  const { BOARD_SUBJECTS } = await import('../data/gshsebCatalog');
  const { COMPLETE_SYLLABUS_ROADMAP } = await import('../data/gshsebSyllabusAll');
  const { ALL_EXTRA_SUBJECT_CHAPTERS } = await import('../data/gcertAllSubjectsChapters');

  const idsFor = (std: 6 | 7 | 8 | 9 | 10 | 11 | 12, stream: 'general' | 'science' | 'commerce' | 'arts') =>
    new Set(BOARD_SUBJECTS.filter((s) => s.standards.includes(std) && s.stream === stream).map((s) => s.id));

  // Std 6-10 MUST include all core + languages (incl. Std 6 English, Hindi, Sanskrit) + Computer
  for (const std of [6, 7, 8, 9, 10] as const) {
    const ids = idsFor(std, 'general');
    for (const req of ['maths', 'science', 'social', 'gujarati', 'english', 'hindi', 'sanskrit', 'computer']) {
      assert.ok(ids.has(req), `Std ${std} missing subject ${req}`);
    }
  }

  // Std 11-12 Science
  for (const std of [11, 12] as const) {
    const sci = idsFor(std, 'science');
    for (const req of ['physics', 'chemistry', 'biology', 'sci_maths', 'sci_gujarati', 'sci_english', 'sci_computer']) {
      assert.ok(sci.has(req), `Std ${std} Science missing ${req}`);
    }
    const com = idsFor(std, 'commerce');
    for (const req of ['accounts', 'statistics', 'economics', 'ba', 'spcc', 'com_gujarati', 'com_english', 'com_computer']) {
      assert.ok(com.has(req), `Std ${std} Commerce missing ${req}`);
    }
    const arts = idsFor(std, 'arts');
    for (const req of ['history', 'geography', 'polsci', 'sociology', 'psychology', 'philosophy', 'arts_economics', 'arts_gujarati', 'arts_english', 'arts_sanskrit', 'arts_hindi']) {
      assert.ok(arts.has(req), `Std ${std} Arts missing ${req}`);
    }
  }

  // Every single subject in every standard MUST have a syllabus roadmap entry
  for (const subj of BOARD_SUBJECTS) {
    for (const std of subj.standards) {
      const hasRoadmap = COMPLETE_SYLLABUS_ROADMAP.some(
        (r) => r.standard === std && r.stream === subj.stream && r.subjectId === subj.id && r.chapters.length > 0,
      );
      assert.ok(hasRoadmap, `Missing syllabus roadmap for Std ${std} ${subj.stream} ${subj.id}`);
    }
  }

  // Ensure unique IDs across extra subject chapters
  const extraIds = new Set(ALL_EXTRA_SUBJECT_CHAPTERS.map((c) => c.id));
  assert.equal(extraIds.size, ALL_EXTRA_SUBJECT_CHAPTERS.length);
});

test('gcertEngine calculates test scores, validates CSV/JSON uploads, and parses SEO URLs', async () => {
  const {
    calculateTestResult,
    validateBulkQuestionsCsv,
    validateBulkQuestionsJson,
    buildGcertPath,
    parseGcertPath,
  } = await import('./gcertEngine');

  const sampleQs = [
    {
      id: 'q1',
      chapterId: 'ch1',
      chapterTitle: 'Chapter 1',
      subjectId: 'science',
      standard: 10 as const,
      stream: 'general' as const,
      question: { gu: 'Q1', en: 'Q1' },
      options: [{ gu: 'A', en: 'A' }, { gu: 'B', en: 'B' }, { gu: 'C', en: 'C' }, { gu: 'D', en: 'D' }],
      correctIndex: 1,
      explanation: { gu: 'exp', en: 'exp' },
    },
    {
      id: 'q2',
      chapterId: 'ch1',
      chapterTitle: 'Chapter 1',
      subjectId: 'science',
      standard: 10 as const,
      stream: 'general' as const,
      question: { gu: 'Q2', en: 'Q2' },
      options: [{ gu: 'A', en: 'A' }, { gu: 'B', en: 'B' }, { gu: 'C', en: 'C' }, { gu: 'D', en: 'D' }],
      correctIndex: 0,
      explanation: { gu: 'exp', en: 'exp' },
    },
    {
      id: 'q3',
      chapterId: 'ch2',
      chapterTitle: 'Chapter 2',
      subjectId: 'science',
      standard: 10 as const,
      stream: 'general' as const,
      question: { gu: 'Q3', en: 'Q3' },
      options: [{ gu: 'A', en: 'A' }, { gu: 'B', en: 'B' }, { gu: 'C', en: 'C' }, { gu: 'D', en: 'D' }],
      correctIndex: 2,
      explanation: { gu: 'exp', en: 'exp' },
    },
  ];

  const res = calculateTestResult(
    sampleQs,
    { q1: 1, q2: 3 },
    { title: 'Mock', mode: 'exam', marksPerQuestion: 2, negativeMark: 0.5, durationMinutes: 10, questionCount: 3, difficulty: 'mixed' },
    { standard: 10, stream: 'general', subjectId: 'science', timeTakenSec: 95 },
  );
  assert.equal(res.correct, 1);
  assert.equal(res.wrong, 1);
  assert.equal(res.unattempted, 1);
  assert.equal(res.score, 1.5);
  assert.equal(res.maxScore, 6);
  assert.equal(res.percentage, 25);
  assert.equal(res.chapterBreakdown.length, 2);

  const csvOk = validateBulkQuestionsCsv(
    'standard,stream,subjectId,questionGu,questionEn,opt1,opt2,opt3,opt4,correctIndex\n10,general,maths,2+2=?,2+2=?,3,4,5,6,1',
  );
  assert.equal(csvOk.errors.length, 0);
  assert.equal(csvOk.items.length, 1);

  const csvBad = validateBulkQuestionsCsv(
    'standard,stream,subjectId,questionGu,questionEn,opt1,opt2,opt3,opt4,correctIndex\n5,general,maths,2+2=?,2+2=?,3,4,5,6,9',
  );
  assert.equal(csvBad.items.length, 0);
  assert.equal(csvBad.errors.length, 1);

  const jsonOk = validateBulkQuestionsJson(
    JSON.stringify([{ standard: 12, stream: 'arts', subjectId: 'philosophy', questionGu: 'Q', questionEn: 'Q', options: ['a', 'b', 'c', 'd'], correctIndex: 0 }]),
  );
  assert.equal(jsonOk.errors.length, 0);
  assert.equal(jsonOk.items.length, 1);

  assert.equal(buildGcertPath(10, 'general', 'science'), '/gcert/standard-10/science');
  assert.equal(buildGcertPath(12, 'arts', 'psychology'), '/gcert/standard-12/arts/psychology');
  assert.deepEqual(parseGcertPath('/gcert/standard-12/commerce/spcc'), {
    isGcert: true,
    standard: 12,
    stream: 'commerce',
    subjectId: 'spcc',
  });
});

test('Every syllabus index chapter resolves to a full 9-tab book-style chapter with MCQs, Q&A & revision', async () => {
  const { buildCompleteBookChapters } = await import('../data/gcertBookContentGenerator');
  const { COMPLETE_SYLLABUS_ROADMAP } = await import('../data/gshsebSyllabusAll');
  const { STD_6_TO_10_CHAPTERS } = await import('../data/gshsebCatalog');
  const { STD_11_12_CHAPTERS } = await import('../data/gshsebSenior');
  const { EXTRA_BOARD_CHAPTERS } = await import('../data/gshsebExtra');
  const { ALL_EXTRA_SUBJECT_CHAPTERS } = await import('../data/gcertAllSubjectsChapters');

  const all = buildCompleteBookChapters([
    ...STD_6_TO_10_CHAPTERS,
    ...STD_11_12_CHAPTERS,
    ...EXTRA_BOARD_CHAPTERS,
    ...ALL_EXTRA_SUBJECT_CHAPTERS,
  ]);
  const keySet = new Set(all.map((c) => `${c.standard}|${c.stream}|${c.subjectId}|${c.chapterNo}`));

  let totalIndexCount = 0;
  for (const entry of COMPLETE_SYLLABUS_ROADMAP) {
    for (const ch of entry.chapters) {
      totalIndexCount++;
      const k = `${entry.standard}|${entry.stream}|${entry.subjectId}|${ch.no}`;
      assert.ok(keySet.has(k), `Missing book-style chapter for syllabus entry ${k}`);
    }
  }
  assert.ok(totalIndexCount >= 100, `Expected 100+ syllabus index chapters, got ${totalIndexCount}`);

  for (const ch of all) {
    assert.ok(ch.mcqs.length >= 1, `Chapter ${ch.id} should have MCQs`);
    assert.ok(ch.theoryQuestions.length >= 1, `Chapter ${ch.id} should have theory Q&A`);
    assert.ok(ch.themeNotes.length >= 1, `Chapter ${ch.id} should have revision theme cards`);
  }
});

test('Plans enforce ₹50 CA savings and exact GCERT ₹100/std + ₹599 bundle pricing, plus Dec 2026 articles', async () => {
  const { GCERT_PLANS, PLANS } = await import('../data/catalog');
  const { DAILY_DEC_2026_ARTICLES } = await import('../data/dailyDec2026');

  for (const p of PLANS) {
    assert.ok(p.originalInr - p.priceInr >= 50, `${p.id} should be at least ₹50 cheaper than reference price`);
  }
  assert.equal(PLANS.find((p) => p.id === 'ultimate')?.priceInr, 199);

  for (const std of [6, 7, 8, 9, 10, 11, 12]) {
    assert.equal(GCERT_PLANS.find((p) => p.id === `gcert_std_${std}`)?.priceInr, 100);
  }
  assert.equal(GCERT_PLANS.find((p) => p.id === 'gcert_all_6_12')?.priceInr, 599);

  assert.equal(DAILY_DEC_2026_ARTICLES.length, 4);
  for (const art of DAILY_DEC_2026_ARTICLES) {
    assert.equal(art.mcqs.length, 5);
  }
});

test('getAutoHelpReply answers core website queries accurately in Gujarati and English without personal name', async () => {
  const { getAutoHelpReply } = await import('../data/helpAutoReplies');

  const payGu = getAutoHelpReply('UPI પેમેન્ટ કેવી રીતે કરવું?', 'gu');
  assert.equal(payGu.id, 'payment');
  assert.ok(payGu.text.includes('7573058063@upi'));
  assert.ok(payGu.text.includes('34611943086'));
  assert.ok(payGu.text.includes('SBIN0013450'));
  assert.ok(!payGu.text.toLowerCase().includes('jayvardhansinh'));

  const utrEn = getAutoHelpReply('My UTR is still pending', 'en');
  assert.equal(utrEn.id, 'utr');
  assert.equal(utrEn.suggestComplaint, true);

  const loginEn = getAutoHelpReply('How to sign in with Google?', 'en');
  assert.equal(loginEn.id, 'login');

  const unknownGu = getAutoHelpReply('zxqwy random gibberish', 'gu');
  assert.equal(unknownGu.id, 'fallback');
  assert.equal(unknownGu.suggestComplaint, true);
});

test('adminContentParser parses JSON fences and ChatGPT/Gemini markdown for Current Affairs', async () => {
  const { parsePastedCurrentAffairs } = await import('./adminContentParser');

  const fencedJson = '```json\n{"title":{"gu":"ગુજરાત નવી યોજના","en":"Gujarat New Scheme"},"inShort":{"gu":"ટૂંકી માહિતી","en":"Short brief"},"topicId":"gujarat","mcqs":[{"question":{"gu":"કયા રાજ્યમાં?","en":"Which state?"},"options":["Gujarat","Rajasthan","MP","UP"],"correctIndex":0,"explanation":{"gu":"ગુજરાત","en":"Gujarat"}}]}\n```';
  const fromJson = parsePastedCurrentAffairs(fencedJson, { date: '2026-12-22', topicId: 'national' });
  assert.equal(fromJson.title.gu, 'ગુજરાત નવી યોજના');
  assert.equal(fromJson.date, '2026-12-22');
  assert.equal(fromJson.topicId, 'gujarat');
  assert.equal(fromJson.mcqs.length, 1);
  assert.equal(fromJson.mcqs[0].options.length, 4);

  const md = `# ISRO NavIC Update
ISRO launched a next-gen navigation satellite from Sriharikota.
- Orbit: Geosynchronous Transfer Orbit
- Launch Vehicle: GSLV-F15
Q1. Where was it launched from?
A) Sriharikota
B) Balasore
C) Thumba
D) Kochi
Answer: A
Explanation: SDSC SHAR Sriharikota.`;
  const fromMd = parsePastedCurrentAffairs(md, { date: '2026-12-22', topicId: 'science' });
  assert.equal(fromMd.topicId, 'science');
  assert.ok(fromMd.keyFacts.length >= 2);
  assert.equal(fromMd.mcqs.length, 1);
  assert.equal(fromMd.mcqs[0].correctIndex, 0);

  assert.throws(() => parsePastedCurrentAffairs('   '));
});

test('adminContentParser parses GCERT Std 6-12 chapter JSON and markdown cleanly', async () => {
  const { parsePastedGcertChapter } = await import('./adminContentParser');

  const chMd = `# રાસાયણિક પ્રક્રિયાઓ અને સમીકરણો
પદાર્થમાં થતા રાસાયણિક ફેરફારને રાસાયણિક પ્રક્રિયા કહેવાય છે.
- સંયોગીકરણ: બે પદાર્થો મળીને એક નવો પદાર્થ બનાવે છે
- વિઘટન: એક પદાર્થ તૂટીને વધુ પદાર્થો બનાવે છે
પ્રશ્ન 1: નીચેનામાંથી કયું સંયોગીકરણ છે?
A) C + O2 -> CO2
B) CaCO3 -> CaO + CO2
C) Zn + HCl
D) H2O electrolysis
જવાબ: A`;
  const ch = parsePastedGcertChapter(chMd, {
    standard: 10,
    stream: 'science', // should normalize to 'general' for Std 10!
    subjectId: 'science',
    chapterNo: 1,
  });
  assert.equal(ch.standard, 10);
  assert.equal(ch.stream, 'general');
  assert.equal(ch.subjectId, 'science');
  assert.equal(ch.chapterNo, 1);
  assert.equal(ch.mcqs.length, 1);
  assert.equal(ch.mcqs[0].correctIndex, 0);
  assert.ok(ch.keyConcepts.length >= 2);
});

test('adminContentParser detects raw master prompts and extracts prose-wrapped JSON', async () => {
  const { looksLikeRawPrompt, parsePastedCurrentAffairs } = await import('./adminContentParser');

  assert.equal(
    looksLikeRawPrompt('MASTER PROMPT: India & Gujarat Complete Current Affairs 2026\nGenerate 5 MCQs.'),
    true,
  );
  assert.equal(
    looksLikeRawPrompt('Here is your JSON:\n{"title":{"gu":"ગુજરાત બજેટ","en":"Gujarat Budget"},"inShort":{"gu":"સાર","en":"Brief"}}'),
    false,
  );
  assert.equal(
    looksLikeRawPrompt('# ગુજરાત બજેટ 2026\nરાજ્ય સરકારે નવું બજેટ રજૂ કર્યું.'),
    false,
  );

  const proseJson = 'Sure! Here is the article:\n{"title":{"gu":"ગુજરાત બજેટ","en":"Gujarat Budget"},"inShort":{"gu":"સાર","en":"Brief"},"topicId":"gujarat"}\nLet me know if you need more.';
  const parsed = parsePastedCurrentAffairs(proseJson, { date: '2026-12-23' });
  assert.equal(parsed.title.gu, 'ગુજરાત બજેટ');
  assert.equal(parsed.topicId, 'gujarat');
  assert.equal(parsed.date, '2026-12-23');
});

test('aiResponseParsers safely handles empty bodies, HTML static responses, Gemini/OpenAI formats, validation, and secret redaction', async () => {
  const {
    parseSafeHttpJsonResponse,
    parseGeminiInteractionResponse,
    parseOpenAiChatResponse,
    validateAiContentPayload,
    redactSensitiveText,
  } = await import('./aiResponseParsers');

  // 1. Empty body never throws Unexpected end of JSON input
  const emptyRes = parseSafeHttpJsonResponse('', 200, 'application/json');
  assert.equal(emptyRes.ok, false);
  assert.equal(emptyRes.errorCode, 'EMPTY_RESPONSE');

  // 2. HTML static-host response detected cleanly
  const htmlRes = parseSafeHttpJsonResponse('<!doctype html><html><body>SPA</body></html>', 200, 'text/html');
  assert.equal(htmlRes.ok, false);
  assert.equal(htmlRes.errorCode, 'STATIC_HOST_HTML');
  assert.equal(htmlRes.isHtml, true);

  // 2b. HTTP 405 Method Not Allowed from static hosts detected cleanly even with empty body
  const err405 = parseSafeHttpJsonResponse('', 405, '');
  assert.equal(err405.ok, false);
  assert.equal(err405.errorCode, 'METHOD_NOT_ALLOWED');

  // 3. Invalid JSON body returns structured error
  const badJsonRes = parseSafeHttpJsonResponse('{bad json', 200, 'application/json');
  assert.equal(badJsonRes.ok, false);
  assert.equal(badJsonRes.errorCode, 'INVALID_JSON');

  // 4. API key redaction strips secrets from debug messages
  const redacted = redactSensitiveText('Failed with Bearer sk-proj1234567890abcdef and AIzaSyD1234567890XYZ');
  assert.ok(!redacted.includes('sk-proj1234567890abcdef'));
  assert.ok(!redacted.includes('AIzaSyD1234567890XYZ'));
  assert.ok(redacted.includes('REDACTED'));

  // 5. Dedicated Gemini parser supports both output_text and steps fallback
  const validCaPayload = {
    title: { gu: 'ગુજરાત સૌર ઊર્જા નીતિ', en: 'Gujarat Solar Energy Policy' },
    inShort: { gu: 'ટૂંકો સાર', en: 'Short summary' },
    keyFacts: [{ term: { gu: 'લક્ષ્ય', en: 'Target' }, definition: { gu: '2030', en: '2030' } }],
    mcqs: [
      {
        question: { gu: 'કયું રાજ્ય?', en: 'Which state?' },
        options: [
          { gu: 'ગુજરાત', en: 'Gujarat' },
          { gu: 'મહારાષ્ટ્ર', en: 'Maharashtra' },
          { gu: 'રાજસ્થાન', en: 'Rajasthan' },
          { gu: 'ગોવા', en: 'Goa' },
        ],
        correctIndex: 0,
        explanation: { gu: 'ગુજરાત', en: 'Gujarat' },
      },
    ],
  };

  const gemFromText = parseGeminiInteractionResponse(
    { output_text: `\`\`\`json\n${JSON.stringify(validCaPayload)}\n\`\`\`` },
    'ca',
  );
  assert.equal(gemFromText.ok, true);
  assert.equal(gemFromText.parserUsed, 'gemini_parser');

  const gemFromSteps = parseGeminiInteractionResponse(
    {
      steps: [
        { type: 'model_output', content: [{ type: 'text', text: JSON.stringify(validCaPayload) }] },
      ],
    },
    'ca',
  );
  assert.equal(gemFromSteps.ok, true);

  const gemEmpty = parseGeminiInteractionResponse({ output_text: '   ' }, 'ca');
  assert.equal(gemEmpty.ok, false);
  assert.equal(gemEmpty.errorCode, 'EMPTY_RESPONSE');

  // 6. Dedicated OpenAI / ChatGPT parser handles valid payload, refusal, and empty body
  const openAiBody = JSON.stringify({
    choices: [{ message: { content: JSON.stringify(validCaPayload) } }],
  });
  const openAiOk = parseOpenAiChatResponse(openAiBody, 200, 'application/json', 'ca');
  assert.equal(openAiOk.ok, true);
  assert.equal(openAiOk.parserUsed, 'openai_parser');

  const openAiRefusal = JSON.stringify({
    choices: [{ message: { refusal: 'Cannot comply with request.' } }],
  });
  const openAiRef = parseOpenAiChatResponse(openAiRefusal, 200, 'application/json', 'ca');
  assert.equal(openAiRef.ok, false);
  assert.equal(openAiRef.errorCode, 'REFUSAL');

  const openAiEmpty = parseOpenAiChatResponse('', 502, 'application/json', 'ca');
  assert.equal(openAiEmpty.ok, false);
  assert.equal(openAiEmpty.errorCode, 'EMPTY_RESPONSE');

  // 7. Validation blocks incomplete payloads from saving to Firestore
  const badCa = validateAiContentPayload('ca', { title: { gu: 'ફક્ત ગુજરાતી' } });
  assert.equal(badCa.valid, false);
  assert.ok(badCa.errors.length >= 1);

  const badGcert = validateAiContentPayload('gcert', {
    title: { gu: 'પ્રકરણ 1', en: 'Chapter 1' },
    quickBrief: { gu: 'સાર', en: 'Brief' },
  });
  assert.equal(badGcert.valid, false);
});

test('attachmentUtils validates safe URLs, transforms Google Drive links, sanitizes multiple attachments and custom options', async () => {
  const {
    normalizeAttachmentUrl,
    extractGoogleDriveFileId,
    getAttachmentImageSrc,
    getAttachmentOpenUrl,
    detectAttachmentKind,
    formatFileSize,
    slugifyOptionId,
    normalizeTopicIdForStorage,
    normalizeSubjectIdForStorage,
    sanitizeAttachmentList,
    sanitizeStudioOptions,
    mergeTopicsWithStudioOptions,
  } = await import('./attachmentUtils');
  const { sanitizeCustomArticle, sanitizeCustomGcertChapter } = await import('./adminContentParser');
  const { TOPICS } = await import('../data/catalog');

  // Block dangerous schemes
  assert.equal(normalizeAttachmentUrl('javascript:alert(1)'), '');
  assert.equal(normalizeAttachmentUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(normalizeAttachmentUrl('https://bharatgyanpathclasses.com/file.pdf'), 'https://bharatgyanpathclasses.com/file.pdf');

  // Google Drive extraction & preview/thumbnail transforms
  const driveShare = 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrSt/view?usp=sharing';
  assert.equal(extractGoogleDriveFileId(driveShare), '1AbCdEfGhIjKlMnOpQrSt');
  assert.equal(
    getAttachmentImageSrc({ url: driveShare }),
    'https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrSt&sz=w1200',
  );
  assert.equal(
    getAttachmentOpenUrl({ url: driveShare, kind: 'pdf' }),
    'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrSt/preview',
  );

  // Kind detection & file size formatting
  assert.equal(detectAttachmentKind('notes.pdf'), 'pdf');
  assert.equal(detectAttachmentKind('slides.pptx'), 'ppt');
  assert.equal(detectAttachmentKind('diagram.png'), 'image');
  assert.equal(detectAttachmentKind('archive.zip'), 'other');
  assert.equal(detectAttachmentKind(''), 'not_selected');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(2 * 1024 * 1024), '2.0 MB');

  // All & Not Selected normalization
  assert.equal(normalizeTopicIdForStorage(''), 'not_selected');
  assert.equal(normalizeTopicIdForStorage('not_selected'), 'not_selected');
  assert.equal(normalizeTopicIdForStorage('all'), 'all');
  assert.equal(normalizeSubjectIdForStorage(''), 'not_selected');
  assert.equal(normalizeSubjectIdForStorage('all'), 'all');

  // Sanitize attachment list deduplicates & drops invalid URLs
  const cleanAtts = sanitizeAttachmentList([
    { id: '1', kind: 'pdf', url: 'https://example.com/a.pdf', title: 'Notes PDF' },
    { id: '2', kind: 'pdf', url: 'https://example.com/a.pdf', title: 'Duplicate PDF' },
    { id: '3', kind: 'image', url: 'javascript:evil()', title: 'Unsafe' },
    { id: '4', kind: 'ppt', url: 'https://example.com/deck.pptx', title: 'Revision PPT' },
  ]);
  assert.equal(cleanAtts.length, 2);
  assert.equal(cleanAtts[0].kind, 'pdf');
  assert.equal(cleanAtts[1].kind, 'ppt');

  // Custom options sanitize & merge with built-in topics
  assert.ok(slugifyOptionId('ગુજરાતી સાહિત્ય', 'top').startsWith('top_'));
  const opts = sanitizeStudioOptions({
    customTopics: [
      { id: 'all', name: { gu: 'Skip', en: 'Skip' } },
      { id: 'literature', name: { gu: 'ગુજરાતી સાહિત્ય', en: 'Gujarati Literature' } },
    ],
    customSubjects: [{ name: { gu: 'યોગ', en: 'Yoga' } }],
    customAttachmentTypes: [{ name: { gu: 'ઓડિયો નોટ્સ', en: 'Audio Notes' } }],
  });
  assert.equal(opts.customTopics.length, 1);
  assert.equal(opts.customSubjects.length, 1);
  assert.equal(opts.customAttachmentTypes.length, 1);
  const merged = mergeTopicsWithStudioOptions(TOPICS, opts.customTopics);
  assert.ok(merged.some((t) => t.id === 'literature'));

  // adminContentParser preserves all / not_selected / attachments
  const art = sanitizeCustomArticle(
    {
      title: { gu: 'PDF પેક', en: 'PDF Pack' },
      topicId: 'all',
      attachments: cleanAtts,
      contentCategory: 'material',
    },
    { date: '2026-12-23' },
  );
  assert.equal(art.topicId, 'all');
  assert.equal(art.contentCategory, 'material');
  assert.equal(art.attachments?.length, 2);

  const ch = sanitizeCustomGcertChapter(
    {
      title: { gu: 'બધા ધોરણ નોટ્સ', en: 'All Standards Notes' },
      isAllStandards: true,
      subjectId: 'not_selected',
      attachments: cleanAtts,
    },
    { standard: 10, stream: 'general', subjectId: 'not_selected', chapterNo: 1 },
  );
  assert.equal(ch.subjectId, 'not_selected');
  assert.equal(ch.isAllStandards, true);
  assert.equal(ch.attachments?.length, 2);
});

test('authUtils validates signup/signin forms and maps Firebase Auth errors bilingually', () => {
  assert.equal(isValidEmailFormat('student@example.com'), true);
  assert.equal(isValidEmailFormat('not-an-email'), false);

  // Sign up validation
  assert.equal(
    validateSignUpForm(
      {
        name: 'A',
        email: 'student@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        acceptedTerms: true,
      },
      'en',
    ).valid,
    false,
  );
  assert.equal(
    validateSignUpForm(
      {
        name: 'Aarav Patel',
        email: 'student@example.com',
        password: 'short',
        confirmPassword: 'mismatch',
        acceptedTerms: true,
      },
      'gu',
    ).valid,
    false,
  );
  assert.equal(
    validateSignUpForm(
      {
        name: 'Aarav Patel',
        email: 'student@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        acceptedTerms: false,
      },
      'en',
    ).valid,
    false,
  );
  assert.equal(
    validateSignUpForm(
      {
        name: 'Aarav Patel',
        email: 'student@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        acceptedTerms: true,
      },
      'gu',
    ).valid,
    true,
  );

  // Sign in validation
  assert.equal(validateSignInForm({ email: 'bad', password: 'abc' }, 'en').valid, false);
  assert.equal(validateSignInForm({ email: 'ok@example.com', password: '' }, 'en').valid, false);
  assert.equal(
    validateSignInForm({ email: 'ok@example.com', password: 'secret' }, 'gu').valid,
    true,
  );

  // Error mapping
  assert.equal(
    getFirebaseAuthErrorCode({ code: 'auth/operation-not-allowed' }),
    'auth/operation-not-allowed',
  );
  assert.match(
    formatFirebaseAuthError({ code: 'auth/operation-not-allowed' }, 'en'),
    /Google/,
  );
  assert.match(
    formatFirebaseAuthError({ code: 'auth/email-already-in-use' }, 'gu'),
    /સાઇન ઇન/,
  );
  assert.match(
    formatFirebaseAuthError(new Error('Firebase: Error (auth/invalid-credential).'), 'en'),
    /Incorrect email or password/,
  );
});

test('entitlementUtils enforces admin-content locking, plan access, and deletable dropdown defaults', async () => {
  const {
    canAccessAdminContent,
    filterVisibleSubjects,
    filterVisibleTopics,
    getActiveStudyModes,
    getPlanEntitlementSummary,
    resolveStudyModeLabel,
  } = await import('./entitlementUtils');
  const { sanitizeStudioOptions } = await import('./attachmentUtils');
  const { GCERT_PLANS, PLANS, TOPICS } = await import('../data/catalog');
  const { BOARD_SUBJECTS } = await import('../data/gshsebCatalog');

  // Plan summary checks
  assert.equal(getPlanEntitlementSummary(null, PLANS, GCERT_PLANS, 'en').hasPaidPlan, false);
  assert.equal(getPlanEntitlementSummary('starter', PLANS, GCERT_PLANS, 'en').unlocksCa, true);
  assert.equal(getPlanEntitlementSummary('starter', PLANS, GCERT_PLANS, 'en').unlocksCompetitive, true);
  assert.equal(getPlanEntitlementSummary('starter', PLANS, GCERT_PLANS, 'en').unlocksAllGcert, false);
  assert.equal(getPlanEntitlementSummary('gcert_std_10', PLANS, GCERT_PLANS, 'en').unlockedGcertStds.includes(10), true);
  assert.equal(getPlanEntitlementSummary('gcert_all_6_12', PLANS, GCERT_PLANS, 'en').unlocksAllGcert, true);
  assert.equal(getPlanEntitlementSummary('ultimate', PLANS, GCERT_PLANS, 'en').unlocksAllGcert, true);

  // Locking checks
  assert.equal(
    canAccessAdminContent({ scope: 'ca', isAdminAdded: false, activePlanId: null, isAdmin: false }),
    true,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'ca',
      isAdminAdded: true,
      accessTier: 'locked',
      activePlanId: null,
      isAdmin: false,
    }),
    false,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'ca',
      isAdminAdded: true,
      accessTier: 'free',
      activePlanId: null,
      isAdmin: false,
    }),
    true,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'competitive',
      isAdminAdded: true,
      accessTier: 'locked',
      activePlanId: 'smart',
      isAdmin: false,
    }),
    true,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'gcert',
      standard: 10,
      isAdminAdded: true,
      accessTier: 'locked',
      activePlanId: 'gcert_std_9',
      isAdmin: false,
    }),
    false,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'gcert',
      standard: 10,
      isAdminAdded: true,
      accessTier: 'locked',
      activePlanId: 'gcert_std_10',
      isAdmin: false,
    }),
    true,
  );

  // Sanitization preserves customStudyModes and deleted*Ids
  const sanitized = sanitizeStudioOptions({
    customTopics: [{ id: 'top_new', name: { gu: 'નવું', en: 'New' }, category: 'topic' }],
    customStudyModes: [
      { id: 'mode_super', name: { gu: 'સુપર મોડ', en: 'Super Mode' }, category: 'study_mode' },
    ],
    deletedTopicIds: [TOPICS[0].id],
    deletedSubjectIds: [BOARD_SUBJECTS[0].id],
    deletedStudyModeIds: ['pyq_practice'],
  });
  assert.equal(sanitized.customStudyModes.length, 1);
  assert.deepEqual(sanitized.deletedTopicIds, [TOPICS[0].id]);
  assert.deepEqual(sanitized.deletedSubjectIds, [BOARD_SUBJECTS[0].id]);
  assert.deepEqual(sanitized.deletedStudyModeIds, ['pyq_practice']);

  // Filtering hides deleted defaults & appends custom options
  const visibleTopics = filterVisibleTopics(TOPICS, sanitized);
  assert.equal(visibleTopics.some((t) => t.id === TOPICS[0].id), false);
  assert.equal(visibleTopics.some((t) => t.id === 'top_new'), true);

  const visibleSubjects = filterVisibleSubjects(BOARD_SUBJECTS, sanitized);
  assert.equal(visibleSubjects.some((s) => s.id === BOARD_SUBJECTS[0].id), false);

  const modes = getActiveStudyModes(sanitized);
  assert.equal(modes.some((m) => m.id === 'pyq_practice'), false);
  assert.equal(modes.some((m) => m.id === 'fast_track'), true);
  assert.equal(modes.some((m) => m.id === 'mode_super'), true);
  assert.equal(resolveStudyModeLabel('fast_track', sanitized)?.en, 'Fast-Track Revision Mode');
});

test('getActiveMainFolders allows adding custom main folders and deleting/hiding defaults', async () => {
  const { DEFAULT_MAIN_FOLDERS, getActiveMainFolders } = await import('./entitlementUtils');
  const { sanitizeStudioOptions } = await import('./attachmentUtils');

  const opts = sanitizeStudioOptions({
    customMainFolders: [
      { id: 'tet_tat', name: { gu: 'TET / TAT પરીક્ષા', en: 'TET / TAT Exams' }, category: 'main_folder' },
    ],
    deletedMainFolderIds: ['gcert_6_12'],
  });
  const active = getActiveMainFolders(opts);
  assert.equal(DEFAULT_MAIN_FOLDERS.length, 3);
  assert.equal(active.some((f) => f.id === 'current_affairs'), true);
  assert.equal(active.some((f) => f.id === 'gcert_6_12'), false);
  assert.equal(active.some((f) => f.id === 'tet_tat'), true);
});

test('rankEngine validates URLs, parses DigiALM HTML, calculates negative marks, and scales to 25,000+ students in one compact doc', async () => {
  const {
    applySubmissionToStats,
    calculateCbrtScore,
    createEmptyExamStats,
    DEFAULT_CBRT_EXAMS,
    maskRollNumber,
    parseCbrtHtmlResponse,
    predictRankAndNormalization,
    validateCbrtUrl,
  } = await import('./rankEngine');

  // SSRF URL guards
  assert.equal(validateCbrtUrl('https://cdn.digialm.com/per/g28/pub/sheet.html').ok, true);
  assert.equal(validateCbrtUrl('http://127.0.0.1:8080/secret').ok, false);
  assert.equal(validateCbrtUrl('http://localhost/admin').ok, false);
  assert.equal(validateCbrtUrl('http://192.168.1.5/test').ok, false);
  assert.equal(validateCbrtUrl('javascript:alert(1)').ok, false);

  // Roll masking
  assert.equal(maskRollNumber('202698765432'), '****5432');

  // Score calculation with +1 / -0.25
  const score = calculateCbrtScore({
    correct: 70,
    wrong: 16,
    unattempted: 14,
    marksPerCorrect: 1,
    negativePerWrong: 0.25,
  });
  assert.equal(score.positiveMarks, 70);
  assert.equal(score.negativeDeducted, 4);
  assert.equal(score.rawScore, 66);
  assert.equal(score.maxMarks, 100);
  assert.equal(score.attempted, 86);
  assert.equal(score.attemptPct, 86);

  // DigiALM HTML response parser
  const sampleHtml = `
    <div class="section-lbl">Reasoning</div>
    <table class="question-pnl"><tr><td class="rightAns">2. Option B</td></tr><tr><td>Chosen Option</td><td>2</td></tr></table>
    <table class="question-pnl"><tr><td class="rightAns">1. Option A</td></tr><tr><td>Chosen Option</td><td>3</td></tr></table>
    <table class="question-pnl"><tr><td class="rightAns">4. Option D</td></tr><tr><td>Chosen Option</td><td>--</td></tr></table>
    <div class="section-lbl">Gujarati</div>
    <table class="question-pnl"><tr><td class="rightAns">3. Option C</td></tr><tr><td>Chosen Option</td><td>3</td></tr></table>
  `;
  const parsed = parseCbrtHtmlResponse(sampleHtml);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.correct, 2);
  assert.equal(parsed.wrong, 1);
  assert.equal(parsed.unattempted, 1);
  assert.equal(parsed.sections.length, 2);

  // 25,000-student cohort histogram stress test + multi-shift z-score normalization
  let stats = createEmptyExamStats(DEFAULT_CBRT_EXAMS[0].id);
  const cats = ['UR', 'EWS', 'SEBC', 'SC', 'ST'] as const;
  for (let i = 0; i < 25000; i++) {
    const shiftId = i % 2 === 0 ? 'shift_1' : 'shift_2';
    // Shift 1 slightly easier (+6 mean), Shift 2 harder
    const base = 40 + (i % 45) + (shiftId === 'shift_1' ? 6 : 0);
    stats = applySubmissionToStats(stats, null, {
      rawScore: base,
      category: cats[i % cats.length],
      gender: i % 3 === 0 ? 'F' : 'M',
      shiftId,
    });
  }
  assert.equal(stats.totalCount, 25000);
  const serializedSize = JSON.stringify(stats).length;
  assert.ok(serializedSize < 40000, `Expected compact stats JSON < 40KB for 25k students, got ${serializedSize}`);

  // Harder shift (shift_2) score of 70 should normalize UP compared to shift_1
  const predShift2 = predictRankAndNormalization(
    70,
    'SEBC',
    'F',
    'shift_2',
    stats,
    DEFAULT_CBRT_EXAMS[0],
    true,
  );
  const predShift1 = predictRankAndNormalization(
    70,
    'SEBC',
    'F',
    'shift_1',
    stats,
    DEFAULT_CBRT_EXAMS[0],
    true,
  );
  assert.equal(predShift2.isNormalizedMultiShift, true);
  assert.ok(predShift2.normalizedScore > predShift1.normalizedScore, 'Harder shift should normalize higher than easier shift for equal raw score');
  assert.ok(predShift2.overallRank >= 1 && predShift2.overallRank <= 25000);
  assert.ok(predShift2.categoryRank >= 1 && predShift2.categoryRank <= 5000);
});

test('both access tier allows free and paid plan students while locked remains plan-gated', async () => {
  const { canAccessAdminContent, normalizeAccessTier } = await import('./entitlementUtils');

  assert.equal(normalizeAccessTier('both'), 'both');
  assert.equal(normalizeAccessTier('free'), 'free');
  assert.equal(normalizeAccessTier('locked'), 'locked');
  assert.equal(normalizeAccessTier('unknown'), 'locked');

  assert.equal(
    canAccessAdminContent({
      scope: 'ca',
      accessTier: 'both',
      isAdminAdded: true,
      activePlanId: '',
      isAdmin: false,
    }),
    true,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'competitive',
      accessTier: 'both',
      isAdminAdded: true,
      activePlanId: 'premium',
      isAdmin: false,
    }),
    true,
  );
  assert.equal(
    canAccessAdminContent({
      scope: 'ca',
      accessTier: 'locked',
      isAdminAdded: true,
      activePlanId: '',
      isAdmin: false,
    }),
    false,
  );
});

test('parseGujRankExamList splits JSON, embedded HTML, select options, and plain text into separate editable exams', async () => {
  const { parseGujRankExamList } = await import('./rankEngine');

  // 1. Direct JSON array
  const fromJson = parseGujRankExamList(
    JSON.stringify({
      exams: [
        { id: 'cce_2026', name: 'GSSSB CCE Group A/B', totalQuestions: 100, marksPerCorrect: 1, negativePerWrong: 0.25 },
        { id: 'talati_2026', name: 'GPSSB Talati cum Mantri', totalQuestions: 100, marksPerCorrect: 1, negativePerWrong: 0.33 },
      ],
    }),
  );
  assert.equal(fromJson.ok, true);
  assert.equal(fromJson.formatDetected, 'json');
  assert.equal(fromJson.exams.length, 2);
  assert.equal(fromJson.exams[1].boardName, 'GPSSB');
  assert.equal(fromJson.exams[1].negativePerWrong, 0.33);

  // 2. HTML <select> dropdown options
  const fromSelect = parseGujRankExamList(`
    <select name="exam">
      <option value="">Select Exam</option>
      <option value="gsssb_cce">GSSSB CCE Prelims 2026 (100 Qs, -0.25)</option>
      <option value="gpsc_sti">GPSC STI Class 3 (200 Qs, -0.3)</option>
      <option value="lrd_constable">GPRB LRD Constable 2026</option>
    </select>
  `);
  assert.equal(fromSelect.ok, true);
  assert.equal(fromSelect.formatDetected, 'html_select');
  assert.equal(fromSelect.exams.length, 3);
  assert.equal(fromSelect.exams[1].boardName, 'GPSC');
  assert.equal(fromSelect.exams[1].totalQuestions, 200);

  // 3. Embedded __NEXT_DATA__ JSON
  const fromNext = parseGujRankExamList(
    `<html><body><script id="__NEXT_DATA__" type="application/json">${JSON.stringify({
      props: { pageProps: { examList: [{ title: 'TAT Secondary 2026', questions: 200 }] } },
    })}</script></body></html>`,
  );
  assert.equal(fromNext.ok, true);
  assert.equal(fromNext.formatDetected, 'embedded_json');
  assert.equal(fromNext.exams[0].boardName, 'SEB Gujarat');
  assert.equal(fromNext.exams[0].negativePerWrong, 0);

  // 4. Plain text lines
  const fromText = parseGujRankExamList(
    'GSSSB CCE 2026 | 100 | +1 | -0.25\nGPSSB Junior Clerk 2026 | 100 | +1 | -0.33\nGSRTC Conductor 2026 | 100 | +1 | -0.25',
  );
  assert.equal(fromText.ok, true);
  assert.equal(fromText.formatDetected, 'plain_text');
  assert.equal(fromText.exams.length, 3);
  assert.equal(fromText.exams[2].boardName, 'GSRTC');

  // 4b. Comma-separated GSSSB/GPSSB paragraph catalogs (e.g. gujrank.in)
  const fromCatalog = parseGujRankExamList(
    '<p>Check marks for GSSSB Exams: 331 Planning Assistant, 304 Work Assistant, 335 Forest Guard.</p><p>Calculate cut-offs for GPSSB Exams: GPSSB 14 Talati Cum Mantri, GPSSB 13 Junior Clerk.</p>',
  );
  assert.equal(fromCatalog.ok, true);
  assert.equal(fromCatalog.exams.length, 5);
  assert.equal(fromCatalog.exams[0].boardName, 'GSSSB');
  assert.equal(fromCatalog.exams[3].boardName, 'GPSSB');
  assert.equal(fromCatalog.exams[3].negativePerWrong, 0.33);

  // 5. Empty / unparseable HTML returns honest failure
  const empty = parseGujRankExamList('<html><body><div>Loading...</div></body></html>');
  assert.equal(empty.ok, false);
  assert.equal(empty.exams.length, 0);
});

test('attachmentUtils accepts any image format, sanitizes thumbnails, and safely serializes announcement attachments', async () => {
  const {
    detectAttachmentKind,
    sanitizeThumbnail,
    serializeAnnouncementAttachments,
    parseAnnouncementAttachments,
    getAttachmentImageSrc,
  } = await import('./attachmentUtils');

  // Any image format supported
  for (const ext of ['jpg', 'jpeg', 'jfif', 'png', 'webp', 'gif', 'svg', 'bmp', 'avif', 'heic', 'heif', 'tiff', 'ico', 'apng']) {
    assert.equal(detectAttachmentKind(`banner.${ext}`), 'image', `expected image for .${ext}`);
  }
  assert.equal(detectAttachmentKind('photo.bin', 'image/heic'), 'image');
  assert.equal(detectAttachmentKind('notes.pdf'), 'pdf');
  assert.equal(detectAttachmentKind('slides.pptx'), 'ppt');

  // Drive image preview transform
  const driveThumb = getAttachmentImageSrc({ url: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQr/view?usp=sharing' });
  assert.ok(driveThumb.includes('drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQr'));

  // Thumbnail sanitization blocks unsafe protocols & respects not_selected
  assert.equal(sanitizeThumbnail({ kind: 'not_selected', url: 'https://example.com/a.png' }), undefined);
  assert.equal(sanitizeThumbnail({ kind: 'image', url: 'javascript:alert(1)' }), undefined);
  const validThumb = sanitizeThumbnail({ kind: 'pdf', url: 'https://example.com/today.pdf', title: 'આજનું કરંટ અફેર્સ' });
  assert.ok(validThumb);
  assert.equal(validThumb.kind, 'pdf');
  assert.equal(validThumb.title, 'આજનું કરંટ અફેર્સ');

  // Announcement attachment serialization round-trip filters invalid items
  const serialized = serializeAnnouncementAttachments([
    { id: '1', kind: 'image', url: 'https://example.com/cover.heic', title: 'Cover HEIC' },
    { id: '2', kind: 'pdf', url: 'https://example.com/ca.pdf', title: 'Today CA PDF' },
    { id: '3', kind: 'other', url: 'javascript:void(0)', title: 'Bad Link' },
  ]);
  const parsed = parseAnnouncementAttachments(serialized);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].kind, 'image');
  assert.equal(parsed[1].kind, 'pdf');
  assert.deepEqual(parseAnnouncementAttachments('{broken-json'), []);
});




