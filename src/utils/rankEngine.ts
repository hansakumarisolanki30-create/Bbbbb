import type {
  AccessTier,
  CbrtCategory,
  CbrtExamConfig,
  CbrtExamStats,
  CbrtGender,
  CbrtGroupStat,
  CbrtHorizontalCategory,
  CbrtRankPrediction,
  CbrtScoreResult,
  CbrtSectionInput,
  CbrtSectionResult,
  CbrtShiftStat,
  HomePromoAd,
} from '../types/portal';

export const CBRT_CATEGORIES: { id: CbrtCategory; labelGu: string; labelEn: string }[] = [
  { id: 'UR', labelGu: 'General / UR (ઓપન)', labelEn: 'General / UR' },
  { id: 'EWS', labelGu: 'EWS (આર્થિક પછાત)', labelEn: 'EWS' },
  { id: 'SEBC', labelGu: 'SEBC / OBC (સા.શૈ.પ.)', labelEn: 'SEBC / OBC' },
  { id: 'SC', labelGu: 'SC (અનુસૂચિત જાતિ)', labelEn: 'SC' },
  { id: 'ST', labelGu: 'ST (અનુસૂચિત જનજાતિ)', labelEn: 'ST' },
];

export const CBRT_GENDERS: { id: CbrtGender; labelGu: string; labelEn: string }[] = [
  { id: 'M', labelGu: 'પુરુષ (Male)', labelEn: 'Male' },
  { id: 'F', labelGu: 'મહિલા (Female)', labelEn: 'Female' },
];

export const CBRT_HORIZONTAL_CATEGORIES: {
  id: CbrtHorizontalCategory;
  labelGu: string;
  labelEn: string;
}[] = [
  { id: 'NONE', labelGu: 'કોઈ નહીં (None)', labelEn: 'None' },
  { id: 'EX_SERVICEMAN', labelGu: 'માજી સૈનિક (Ex-Serviceman)', labelEn: 'Ex-Serviceman' },
  { id: 'PH', labelGu: 'દિવ્યાંગ (PH / PwD)', labelEn: 'PH / PwD' },
  { id: 'WIDOW', labelGu: 'વિધવા (Widow)', labelEn: 'Widow' },
];

export const DEFAULT_CBRT_EXAMS: CbrtExamConfig[] = [
  {
    id: 'gsssb_cce_2026',
    nameGu: 'GSSSB CCE (Class 3) — CBRT 2026',
    nameEn: 'GSSSB CCE (Class 3) — CBRT 2026',
    boardName: 'GSSSB',
    examDate: '2026-11-15',
    totalQuestions: 100,
    marksPerCorrect: 1,
    negativePerWrong: 0.25,
    syllabusGu: 'રીઝનિંગ (40), ક્વોન્ટિટેટિવ એપ્ટિટ્યુડ (30), અંગ્રેજી (15), ગુજરાતી (15) — કુલ 100 પ્રશ્નો, નેગેટિવ -0.25',
    syllabusEn: 'Reasoning (40), Quantitative Aptitude (30), English (15), Gujarati (15) — 100 Qs, -0.25 negative marking',
    shifts: [
      { id: 'shift_1', label: 'Shift 1 (Morning)' },
      { id: 'shift_2', label: 'Shift 2 (Afternoon)' },
      { id: 'shift_3', label: 'Shift 3 (Evening)' },
    ],
    promoTitle: 'GSSSB CCE ફાસ્ટ-ટ્રેક રિવિઝન અને MCQ સિરીઝ',
    promoUrl: '',
    promoBadge: 'LIVE',
    expectedCutoffs: { UR: 64, EWS: 58, SEBC: 59, SC: 54, ST: 48 },
    active: true,
  },
  {
    id: 'gpssb_talati_clerk_2026',
    nameGu: 'GPSSB તલાટી / જુનિયર ક્લાર્ક — CBRT / OMR',
    nameEn: 'GPSSB Talati / Junior Clerk — CBRT / OMR',
    boardName: 'GPSSB',
    examDate: '2026-12-06',
    totalQuestions: 100,
    marksPerCorrect: 1,
    negativePerWrong: 0.33,
    syllabusGu: 'સામાન્ય જ્ઞાન (50), ગુજરાતી ભાષા-વ્યાકરણ (20), અંગ્રેજી (20), ગણિત-રીઝનિંગ (10) — નેગેટિવ -0.33',
    syllabusEn: 'General Awareness (50), Gujarati Grammar (20), English (20), Maths & Reasoning (10) — -0.33 negative marking',
    shifts: [
      { id: 'shift_1', label: 'Shift 1 (Single / Morning)' },
      { id: 'shift_2', label: 'Shift 2 (Afternoon)' },
    ],
    promoTitle: 'GPSSB તલાટી & ક્લાર્ક PDF અને દૈનિક ટેસ્ટ',
    promoUrl: '',
    promoBadge: 'POPULAR',
    expectedCutoffs: { UR: 62, EWS: 56, SEBC: 57, SC: 52, ST: 46 },
    active: true,
  },
];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function maskRollNumber(raw?: string | null): string {
  const cleaned = (raw || '').trim().replace(/[^a-zA-Z0-9]/g, '');
  if (!cleaned) return '****';
  if (cleaned.length <= 4) return `****${cleaned}`;
  return `****${cleaned.slice(-4)}`;
}

export function validateCbrtUrl(rawUrl: string): { ok: boolean; normalized: string; error?: string } {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return { ok: false, normalized: '', error: 'Please paste a valid https:// response sheet link.' };
  }
  if (trimmed.length > 1000) {
    return { ok: false, normalized: '', error: 'URL is too long (max 1000 characters).' };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, normalized: '', error: 'Invalid URL format. Include https://' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, normalized: '', error: 'Only http:// or https:// links are allowed.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '::1' ||
    host === '[::1]' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^0\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return { ok: false, normalized: '', error: 'Private or local network URLs are blocked for safety.' };
  }
  return { ok: true, normalized: parsed.toString() };
}

export function calculateCbrtScore(input: {
  correct: number;
  wrong: number;
  unattempted: number;
  marksPerCorrect: number;
  negativePerWrong: number;
  sections?: CbrtSectionInput[];
}): CbrtScoreResult {
  const marksPerCorrect = Math.max(0.1, Math.min(10, Number(input.marksPerCorrect) || 1));
  const negativePerWrong = Math.max(0, Math.min(5, Number(input.negativePerWrong) || 0));

  const sections: CbrtSectionResult[] = Array.isArray(input.sections) && input.sections.length > 0
    ? input.sections.map((s) => {
        const c = Math.max(0, Math.round(Number(s.correct) || 0));
        const w = Math.max(0, Math.round(Number(s.wrong) || 0));
        const u = Math.max(0, Math.round(Number(s.unattempted) || 0));
        return {
          name: (s.name || 'Section').trim().slice(0, 60),
          correct: c,
          wrong: w,
          unattempted: u,
          total: c + w + u,
          marks: round2(c * marksPerCorrect - w * negativePerWrong),
        };
      })
    : [];

  const correct =
    sections.length > 0
      ? sections.reduce((sum, s) => sum + s.correct, 0)
      : Math.max(0, Math.round(Number(input.correct) || 0));
  const wrong =
    sections.length > 0
      ? sections.reduce((sum, s) => sum + s.wrong, 0)
      : Math.max(0, Math.round(Number(input.wrong) || 0));
  const unattempted =
    sections.length > 0
      ? sections.reduce((sum, s) => sum + s.unattempted, 0)
      : Math.max(0, Math.round(Number(input.unattempted) || 0));

  const attempted = correct + wrong;
  const totalQuestions = attempted + unattempted;
  const positiveMarks = round2(correct * marksPerCorrect);
  const negativeDeducted = round2(wrong * negativePerWrong);
  const rawScore = round2(positiveMarks - negativeDeducted);
  const maxMarks = round2(totalQuestions * marksPerCorrect);
  const accuracyPct = attempted > 0 ? round2((correct / attempted) * 100) : 0;
  const attemptPct = totalQuestions > 0 ? round2((attempted / totalQuestions) * 100) : 0;

  return {
    totalQuestions,
    attempted,
    correct,
    wrong,
    unattempted,
    positiveMarks,
    negativeDeducted,
    rawScore,
    maxMarks,
    accuracyPct,
    attemptPct,
    sections,
  };
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ParsedCbrtSheet {
  ok: boolean;
  correct: number;
  wrong: number;
  unattempted: number;
  bonus?: number;
  sections: CbrtSectionInput[];
  detectedExamName?: string;
  detectedBoard?: string;
  detectedShift?: string;
  detectedDate?: string;
  detectedRollMasked?: string;
  detectedCandidateName?: string;
  detectedVenue?: string;
  formatUsed?: string;
  message: string;
}

function normalizeChoiceToken(raw: string): string {
  const cleaned = stripHtmlTags(raw || '')
    .replace(/[\s.:()\-–—]+/g, '')
    .toUpperCase();
  if (!cleaned || cleaned === 'NA' || cleaned === 'NOTANSWERED' || cleaned === 'NONE' || cleaned === 'NULL') {
    return '';
  }
  const mapLetter: Record<string, string> = { A: '1', B: '2', C: '3', D: '4', E: '5' };
  if (cleaned in mapLetter) return mapLetter[cleaned];
  if (/^[1-5]$/.test(cleaned)) return cleaned;
  return cleaned;
}

function extractRightOptionFromPanel(panel: string): string {
  // 1. Classic DigiALM class="rightAns" on td / div / span / tr (quoted or unquoted)
  const rightClsMatches = panel.matchAll(
    /<(?:td|div|span|p|li)\b[^>]*class\s*=\s*(?:["'][^"']*rightAns[^"']*["']|rightAns\b)[^>]*>([\s\S]*?)<\/(?:td|div|span|p|li)>/gi,
  );
  for (const m of rightClsMatches) {
    const cleanedRight = stripHtmlTags(m[1] || '');
    const numLead = cleanedRight.match(/^(?:ans(?:wer)?\s*[:.-]?\s*)?\(?([1-5A-E])\)?\s*[.):\-\s]/i)
      || cleanedRight.match(/^([1-5A-E])$/i);
    if (numLead) return normalizeChoiceToken(numLead[1]);
  }

  // 2. Option row containing tick/correct/right icon or green highlight color
  const rowMatches = panel.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi);
  for (const rm of rowMatches) {
    const rowHtml = rm[1] || '';
    const isMarkedRight =
      /\b(?:rightAns|correct[-_]?ans|correct[-_]?opt|ans[-_]?right)\b/i.test(rowHtml) ||
      /<img\b[^>]*?(?:tick|correct|right|check)[^>]*>/i.test(rowHtml) ||
      /color\s*:\s*(?:green|#008000|#00a65a|#198754|#0a7|#28a745|rgb\(\s*0\s*,\s*(?:12[0-9]|13[0-9]|14[0-9]|15[0-9]|16[0-9]|17[0-9]|18[0-9]|20[0-9]|255)\s*,)/i.test(rowHtml) ||
      /background(?:-color)?\s*:\s*(?:#d4edda|#c3e6cb|#dcfce7|#bbf7d0|#e6ffed|green)/i.test(rowHtml);
    if (isMarkedRight) {
      const text = stripHtmlTags(rowHtml);
      const lead = text.match(/^(?:option\s*)?\(?([1-5A-E])\)?\s*[.):\-\s]/i);
      if (lead) return normalizeChoiceToken(lead[1]);
    }
  }

  // 3. Explicit text label: "Correct Answer : 2" / "Right Answer : B" / "Answer Key : 3"
  const explicitMatch =
    panel.match(
      /(?:Correct|Right|Official)\s*(?:Answer|Option|Ans|Key)\s*(?:<\/td>\s*<td[^>]*>|[:\-=])\s*(?:<[^>]+>\s*)*\(?([1-5A-E])\)?/i,
    ) ||
    panel.match(/Answer\s*Key\s*(?:<\/td>\s*<td[^>]*>|[:\-=])\s*(?:<[^>]+>\s*)*\(?([1-5A-E])\)?/i);
  if (explicitMatch) {
    return normalizeChoiceToken(explicitMatch[1]);
  }

  // 4. Inline Unicode checkmark (✔ / ✓) directly in option text
  const checkMatches = panel.matchAll(/<(?:td|div|li|span)[^>]*>([\s\S]{1,180}?(?:✔|✓)[\s\S]{0,180}?)<\/(?:td|div|li|span)>/gi);
  for (const cm of checkMatches) {
    const t = stripHtmlTags(cm[1] || '');
    const lead = t.match(/^(?:✔|✓)?\s*\(?([1-5A-E])\)?\s*[.):\-]/i);
    if (lead) return normalizeChoiceToken(lead[1]);
  }

  return '';
}

function extractChosenOptionFromPanel(panel: string): string {
  const patterns = [
    /(?:Chosen|Selected|Given|Candidate|Marked|Your)\s*(?:Option|Answer|Ans|Response)\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i,
    /(?:Chosen|Selected|Given|Candidate|Marked|Your)\s*(?:Option|Answer|Ans|Response)\s*<\/(?:span|div|strong|b|th)>\s*<(?:span|div|td|b)[^>]*>([\s\S]*?)<\/(?:span|div|td|b)>/i,
    /(?:Chosen|Selected|Given|Candidate|Marked|Your)\s*(?:Option|Answer|Ans|Response)\s*[:\-=]\s*(?:<[^>]+>\s*)*([0-9A-Ea-e\-–—]{1,20})/i,
  ];
  for (const pat of patterns) {
    const m = panel.match(pat);
    if (m && m[1] !== undefined) {
      return normalizeChoiceToken(m[1]);
    }
  }
  return '';
}

function evaluatePanel(panel: string): 'correct' | 'wrong' | 'unattempted' | 'bonus' {
  // Check dropped / bonus / discrepancy questions
  if (/discrepancy\s+is\s+found|marks?\s+given\s+to\s+all|question\s+is\s+dropped|status\s*[:\-]?\s*dropped/i.test(panel)) {
    return 'bonus';
  }

  const statusMatch =
    panel.match(/Status\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i) ||
    panel.match(/Status\s*[:\-]\s*([A-Za-z ]{3,30})/i);
  const statusRaw = statusMatch ? stripHtmlTags(statusMatch[1]).toLowerCase() : '';

  const chosenNorm = extractChosenOptionFromPanel(panel);
  const rightNorm = extractRightOptionFromPanel(panel);

  const isUnanswered =
    !chosenNorm ||
    statusRaw.includes('not answered') ||
    statusRaw.includes('not attempted');

  if (isUnanswered) {
    return 'unattempted';
  }

  // Handle Option ID matching when TCS iON stores long numeric IDs in Chosen Option
  if (rightNorm && chosenNorm === rightNorm) {
    return 'correct';
  }
  if (chosenNorm.length > 2) {
    const optIdMatch = panel.match(
      new RegExp(`Option\\s*([1-5])\\s*ID\\s*(?:<\\/td>\\s*<td[^>]*>|[:\\-])\\s*${chosenNorm}\\b`, 'i'),
    );
    if (optIdMatch && rightNorm) {
      return normalizeChoiceToken(optIdMatch[1]) === rightNorm ? 'correct' : 'wrong';
    }
  }
  if (rightNorm) {
    return 'wrong';
  }
  return 'unattempted';
}

function splitQuestionPanels(chunk: string): { panels: string[]; format: string } {
  // 1. Standard DigiALM question-pnl (quoted or unquoted class)
  let parts = chunk.split(/<(?:div|table)\b[^>]*class\s*=\s*(?:["'][^"']*question[-_]?pnl[^"']*["']|question[-_]?pnl\b)[^>]*>/i).slice(1);
  if (parts.length > 0) return { panels: parts, format: 'digialm_question_pnl' };

  // 2. Fallback split on raw class="...question-pnl..."
  parts = chunk.split(/class\s*=\s*["'][^"']*question[-_]?pnl[^"']*["']/i).slice(1);
  if (parts.length > 0) return { panels: parts, format: 'question_pnl_class' };

  // 3. DigiALM / TCS iON grp-cntnr or questionRowTbl or questionPnlTbl
  parts = chunk.split(/<(?:div|table)\b[^>]*class\s*=\s*["'][^"']*(?:grp-cntnr|questionPnlTbl|questionRowTbl|q[-_]?(?:box|card|panel|container))[^"']*["'][^>]*>/i).slice(1);
  if (parts.length > 0) return { panels: parts, format: 'grp_cntnr_tbl' };

  // 4. Generic split by "Question ID" occurrences (works on stripped/saved DigiALM/Eduquity/GSSSB HTML)
  const qIdParts = chunk.split(/(?=Question\s*(?:ID|No\.?|Number)\s*(?:<\/td>\s*<td[^>]*>|[:\-]))/i);
  if (qIdParts.length > 2) {
    const filtered = qIdParts.slice(1).filter((p) => /Chosen|Selected|Given|rightAns|Correct|Answer|Option/i.test(p));
    if (filtered.length > 0) return { panels: filtered, format: 'question_id_blocks' };
  }

  // 5. Generic split by "Q.1", "Q. 2", "Question 1" blocks that carry option/answer cues
  const qNumParts = chunk.split(/(?=(?:Q\.?\s*\d{1,3}\b|Question\s+\d{1,3}\b))/i);
  if (qNumParts.length > 2) {
    const filtered = qNumParts.slice(1).filter((p) => /Chosen|Selected|Given|rightAns|Correct\s*(?:Answer|Option)|Answer\s*Key/i.test(p));
    if (filtered.length > 0) return { panels: filtered, format: 'question_num_blocks' };
  }

  return { panels: [], format: 'none' };
}

function extractHeaderField(html: string, labelPattern: RegExp): string | undefined {
  const m = html.match(labelPattern);
  if (!m || !m[1]) return undefined;
  const val = stripHtmlTags(m[1]).trim();
  return val && val.length >= 1 ? val : undefined;
}

/**
 * Pure DOM-free parser for official TCS iON / DigiALM / Eduquity / GSSSB CBRT HTML response sheets.
 * Safe to run in both Node.js server routes and browser clients.
 */
export function parseCbrtHtmlResponse(html: string): ParsedCbrtSheet {
  if (!html || typeof html !== 'string' || html.length < 40) {
    return {
      ok: false,
      correct: 0,
      wrong: 0,
      unattempted: 0,
      sections: [],
      message: 'Response HTML is empty or too short.',
    };
  }

  // Clean scripts/styles so regex scanning won't get tripped by CSS/JS rules
  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');

  // Split by DigiALM section markers if present to build section-wise counts
  const sectionSplits = cleaned.split(/class\s*=\s*(?:["'][^"']*section-lbl[^"']*["']|section-lbl\b)[^>]*>/i);
  const sections: CbrtSectionInput[] = [];
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalUnattempted = 0;
  let totalBonus = 0;
  let formatUsed = 'none';

  const parseBlock = (chunk: string) => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    let bonus = 0;

    const { panels, format } = splitQuestionPanels(chunk);
    if (format !== 'none' && formatUsed === 'none') formatUsed = format;

    for (const panel of panels) {
      const outcome = evaluatePanel(panel);
      if (outcome === 'correct') correct += 1;
      else if (outcome === 'wrong') wrong += 1;
      else if (outcome === 'bonus') bonus += 1;
      else unattempted += 1;
    }
    return { correct, wrong, unattempted, bonus, count: panels.length };
  };

  if (sectionSplits.length > 1) {
    for (let i = 1; i < sectionSplits.length; i++) {
      const part = sectionSplits[i];
      const nameEnd = part.search(/<\/(?:div|span|td|h[1-6])>/i);
      const secNameRaw = nameEnd > 0 ? stripHtmlTags(part.slice(0, nameEnd)) : `Section ${i}`;
      const secName = secNameRaw.replace(/^section\s*:\s*/i, '').trim().slice(0, 60) || `Section ${i}`;
      const res = parseBlock(part);
      if (res.count > 0) {
        sections.push({
          name: secName,
          correct: res.correct + res.bonus,
          wrong: res.wrong,
          unattempted: res.unattempted,
        });
        totalCorrect += res.correct + res.bonus;
        totalWrong += res.wrong;
        totalUnattempted += res.unattempted;
        totalBonus += res.bonus;
      }
    }
  }

  // If section-lbl split found zero question panels, try parsing whole HTML
  if (totalCorrect + totalWrong + totalUnattempted === 0) {
    const res = parseBlock(cleaned);
    if (res.count > 0) {
      totalCorrect = res.correct + res.bonus;
      totalWrong = res.wrong;
      totalUnattempted = res.unattempted;
      totalBonus = res.bonus;
      sections.push({
        name: 'Overall Paper',
        correct: totalCorrect,
        wrong: res.wrong,
        unattempted: res.unattempted,
      });
    }
  }

  const totalParsed = totalCorrect + totalWrong + totalUnattempted;
  if (totalParsed === 0) {
    return {
      ok: false,
      correct: 0,
      wrong: 0,
      unattempted: 0,
      sections: [],
      message:
        'Could not detect TCS iON/DigiALM question panels automatically. Make sure the link opens the full response sheet HTML (not a login page), or paste the page source in Paste HTML / enter counts manually.',
    };
  }

  const detectedShift = extractHeaderField(
    cleaned,
    /(?:Test\s*Time|Exam\s*Time|Shift)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,90}?)(?:<\/td>|<\/div>|<br|\n)/i,
  )?.slice(0, 60);
  const detectedDate = extractHeaderField(
    cleaned,
    /(?:Test\s*Date|Exam\s*Date)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,60}?)(?:<\/td>|<\/div>|<br|\n)/i,
  )?.slice(0, 40);
  const detectedExamName = extractHeaderField(
    cleaned,
    /(?:Subject|Post\s*Name|Exam\s*Name|Paper\s*Name)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,120}?)(?:<\/td>|<\/div>|<br|\n)/i,
  )?.slice(0, 90);
  const rawRoll = extractHeaderField(
    cleaned,
    /(?:Roll\s*No\.?|Roll\s*Number|Participant\s*ID|Registration\s*No\.?|Seat\s*No\.?)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,40}?)(?:<\/td>|<\/div>|<br|\n)/i,
  );
  const detectedRollMasked = rawRoll ? maskRollNumber(rawRoll) : undefined;
  const detectedCandidateName = extractHeaderField(
    cleaned,
    /(?:Candidate\s*Name|Participant\s*Name)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,80}?)(?:<\/td>|<\/div>|<br|\n)/i,
  )?.slice(0, 60);
  const detectedVenue = extractHeaderField(
    cleaned,
    /(?:Test\s*Center\s*Name|Test\s*Centre|Venue)\s*(?:<\/td>\s*<td[^>]*>|[:\-])\s*([\s\S]{1,120}?)(?:<\/td>|<\/div>|<br|\n)/i,
  )?.slice(0, 90);
  const detectedBoard = detectedExamName ? detectBoardName(detectedExamName) : undefined;

  const bonusNote = totalBonus > 0 ? ` (+${totalBonus} bonus/dropped)` : '';
  return {
    ok: true,
    correct: totalCorrect,
    wrong: totalWrong,
    unattempted: totalUnattempted,
    bonus: totalBonus,
    sections,
    detectedExamName,
    detectedBoard,
    detectedShift,
    detectedDate,
    detectedRollMasked,
    detectedCandidateName,
    detectedVenue,
    formatUsed,
    message: `Auto-calculated ${totalParsed} questions (${totalCorrect} right, ${totalWrong} wrong, ${totalUnattempted} skipped${bonusNote}).`,
  };
}

export function matchExamFromParsedSheet(
  exams: CbrtExamConfig[],
  parsed: ParsedCbrtSheet,
): CbrtExamConfig | null {
  if (!exams.length || !parsed.detectedExamName) return null;
  const needle = parsed.detectedExamName.toLowerCase();
  const tokens = needle.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);
  let best: { exam: CbrtExamConfig; score: number } | null = null;
  for (const ex of exams) {
    const hay = `${ex.nameEn} ${ex.nameGu} ${ex.boardName}`.toLowerCase();
    let score = 0;
    if (needle.includes(ex.nameEn.toLowerCase().slice(0, 12))) score += 5;
    if (ex.nameEn.toLowerCase().includes(needle.slice(0, 12))) score += 5;
    if (ex.boardName && needle.includes(ex.boardName.toLowerCase())) score += 3;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 1;
    }
    if (score >= 3 && (!best || score > best.score)) {
      best = { exam: ex, score };
    }
  }
  return best?.exam ?? null;
}

export function scoreBucketKey(score: number): string {
  const clamped = Math.max(-100, Math.min(500, Math.floor(Number(score) || 0)));
  return String(clamped);
}

export function createEmptyExamStats(examId: string): CbrtExamStats {
  return {
    examId,
    totalCount: 0,
    sumRaw: 0,
    sumSqRaw: 0,
    maxRaw: 0,
    minRaw: 0,
    buckets: {},
    categoryStats: {},
    genderCategoryStats: {},
    shiftStats: {},
  };
}

function updateGroupStat(
  map: Record<string, CbrtGroupStat>,
  key: string,
  score: number,
  delta: 1 | -1,
): void {
  const cur: CbrtGroupStat = map[key]
    ? {
        count: map[key].count,
        sum: map[key].sum,
        buckets: { ...map[key].buckets },
      }
    : { count: 0, sum: 0, buckets: {} };
  const bKey = scoreBucketKey(score);
  cur.count = Math.max(0, cur.count + delta);
  cur.sum = round2(cur.sum + delta * score);
  const nextBucket = (cur.buckets[bKey] || 0) + delta;
  if (nextBucket <= 0) {
    delete cur.buckets[bKey];
  } else {
    cur.buckets[bKey] = nextBucket;
  }
  if (cur.count === 0) {
    delete map[key];
  } else {
    map[key] = cur;
  }
}

function updateShiftStat(
  map: Record<string, CbrtShiftStat>,
  shiftId: string,
  score: number,
  delta: 1 | -1,
): void {
  const cur: CbrtShiftStat = map[shiftId]
    ? { ...map[shiftId] }
    : { count: 0, sum: 0, sumSq: 0, min: score, max: score };
  cur.count = Math.max(0, cur.count + delta);
  cur.sum = round2(cur.sum + delta * score);
  cur.sumSq = round2(Math.max(0, cur.sumSq + delta * score * score));
  if (delta === 1) {
    if (cur.count === 1) {
      cur.min = score;
      cur.max = score;
    } else {
      cur.min = Math.min(cur.min, score);
      cur.max = Math.max(cur.max, score);
    }
  }
  if (cur.count === 0) {
    delete map[shiftId];
  } else {
    map[shiftId] = cur;
  }
}

export interface StatsEntryPayload {
  rawScore: number;
  category: CbrtCategory;
  gender: CbrtGender;
  shiftId: string;
}

/**
 * Updates compact histogram aggregate stats in O(1) — designed to hold 25,000+ students
 * inside a single Firestore document (~3-6 KB) with zero query explosions.
 */
export function applySubmissionToStats(
  stats: CbrtExamStats,
  prev: StatsEntryPayload | null,
  next: StatsEntryPayload,
): CbrtExamStats {
  const out: CbrtExamStats = {
    examId: stats.examId,
    totalCount: stats.totalCount,
    sumRaw: stats.sumRaw,
    sumSqRaw: stats.sumSqRaw,
    maxRaw: stats.maxRaw,
    minRaw: stats.minRaw,
    buckets: { ...stats.buckets },
    categoryStats: { ...stats.categoryStats },
    genderCategoryStats: { ...stats.genderCategoryStats },
    shiftStats: { ...stats.shiftStats },
    updatedAt: new Date().toISOString(),
  };

  if (prev) {
    const pb = scoreBucketKey(prev.rawScore);
    out.totalCount = Math.max(0, out.totalCount - 1);
    out.sumRaw = round2(out.sumRaw - prev.rawScore);
    out.sumSqRaw = round2(Math.max(0, out.sumSqRaw - prev.rawScore * prev.rawScore));
    const rem = (out.buckets[pb] || 0) - 1;
    if (rem <= 0) delete out.buckets[pb];
    else out.buckets[pb] = rem;
    updateGroupStat(out.categoryStats, prev.category, prev.rawScore, -1);
    updateGroupStat(out.genderCategoryStats, `${prev.category}_${prev.gender}`, prev.rawScore, -1);
    updateShiftStat(out.shiftStats, prev.shiftId || 'shift_1', prev.rawScore, -1);
  }

  const nb = scoreBucketKey(next.rawScore);
  out.totalCount += 1;
  out.sumRaw = round2(out.sumRaw + next.rawScore);
  out.sumSqRaw = round2(out.sumSqRaw + next.rawScore * next.rawScore);
  if (out.totalCount === 1) {
    out.maxRaw = next.rawScore;
    out.minRaw = next.rawScore;
  } else {
    out.maxRaw = Math.max(out.maxRaw, next.rawScore);
    out.minRaw = Math.min(out.minRaw, next.rawScore);
  }
  out.buckets[nb] = (out.buckets[nb] || 0) + 1;
  updateGroupStat(out.categoryStats, next.category, next.rawScore, 1);
  updateGroupStat(out.genderCategoryStats, `${next.category}_${next.gender}`, next.rawScore, 1);
  updateShiftStat(out.shiftStats, next.shiftId || 'shift_1', next.rawScore, 1);

  return out;
}

function countStrictlyHigher(buckets: Record<string, number>, score: number): number {
  const myBucket = Math.floor(score);
  let higher = 0;
  for (const [k, cnt] of Object.entries(buckets)) {
    const b = Number(k);
    if (!Number.isFinite(b) || !Number.isFinite(cnt) || cnt <= 0) continue;
    if (b > myBucket) {
      higher += cnt;
    } else if (b === myBucket) {
      // Smooth fractional interpolation inside the 1-mark bucket
      const frac = Math.max(0, Math.min(1, score - myBucket));
      higher += Math.round(cnt * (1 - frac) * 0.5);
    }
  }
  return higher;
}

function scoreAtTopFraction(buckets: Record<string, number>, total: number, topFraction: number): number | null {
  if (total < 15) return null;
  const targetAhead = Math.max(1, Math.round(total * topFraction));
  const sortedKeys = Object.keys(buckets)
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => b - a);
  let acc = 0;
  for (const k of sortedKeys) {
    acc += buckets[String(k)] || 0;
    if (acc >= targetAhead) return k;
  }
  return sortedKeys[sortedKeys.length - 1] ?? 0;
}

export function predictRankAndNormalization(
  rawScore: number,
  category: CbrtCategory,
  gender: CbrtGender,
  shiftId: string,
  stats: CbrtExamStats | null,
  exam: CbrtExamConfig,
  alreadyIncludedInStats = false,
): CbrtRankPrediction {
  const maxMarks = Math.max(1, exam.totalQuestions * exam.marksPerCorrect);
  const safeStats = stats && stats.totalCount > 0 ? stats : createEmptyExamStats(exam.id);
  const effectiveStats = alreadyIncludedInStats
    ? safeStats
    : applySubmissionToStats(safeStats, null, { rawScore, category, gender, shiftId: shiftId || 'shift_1' });

  const totalCandidates = Math.max(1, effectiveStats.totalCount);
  const overallMean = effectiveStats.sumRaw / totalCandidates;
  const overallVar = Math.max(0, effectiveStats.sumSqRaw / totalCandidates - overallMean * overallMean);
  const overallStd = Math.sqrt(overallVar);

  // Multi-shift z-score normalization (activates when >= 2 shifts each have >= 5 submissions)
  const activeShifts = Object.entries(effectiveStats.shiftStats).filter(([, s]) => s.count >= 5);
  let normalizedScore = round2(rawScore);
  let isNormalizedMultiShift = false;

  if (activeShifts.length >= 2 && overallStd > 0.01) {
    const myShift = effectiveStats.shiftStats[shiftId || 'shift_1'];
    if (myShift && myShift.count >= 5) {
      const sMean = myShift.sum / myShift.count;
      const sVar = Math.max(0, myShift.sumSq / myShift.count - sMean * sMean);
      const sStd = Math.sqrt(sVar);
      if (sStd > 0.01) {
        const z = (rawScore - sMean) / sStd;
        normalizedScore = round2(Math.max(0, Math.min(maxMarks, overallMean + z * overallStd)));
        isNormalizedMultiShift = true;
      }
    }
  }

  const shiftAdjustment = round2(normalizedScore - rawScore);
  const evalScore = isNormalizedMultiShift ? normalizedScore : rawScore;

  const overallRank = Math.max(1, Math.min(totalCandidates, countStrictlyHigher(effectiveStats.buckets, evalScore) + 1));

  const catGroup = effectiveStats.categoryStats[category];
  const categoryTotal = Math.max(1, catGroup?.count || 1);
  const categoryRank = Math.max(
    1,
    Math.min(categoryTotal, countStrictlyHigher(catGroup?.buckets || {}, rawScore) + 1),
  );

  const gcKey = `${category}_${gender}`;
  const gcGroup = effectiveStats.genderCategoryStats[gcKey];
  const genderCategoryTotal = Math.max(1, gcGroup?.count || 1);
  const genderCategoryRank = Math.max(
    1,
    Math.min(genderCategoryTotal, countStrictlyHigher(gcGroup?.buckets || {}, rawScore) + 1),
  );

  const percentile =
    totalCandidates <= 1
      ? 100
      : round2(Math.max(0, Math.min(100, ((totalCandidates - overallRank) / (totalCandidates - 1)) * 100)));

  const defaultsPct: Record<CbrtCategory, number> = {
    UR: 0.64,
    EWS: 0.58,
    SEBC: 0.59,
    SC: 0.54,
    ST: 0.48,
  };
  const topFractions: Record<CbrtCategory, number> = {
    UR: 0.14,
    EWS: 0.2,
    SEBC: 0.24,
    SC: 0.3,
    ST: 0.36,
  };

  const categoryCutoffs: Record<CbrtCategory, number> = {
    UR: 0,
    EWS: 0,
    SEBC: 0,
    SC: 0,
    ST: 0,
  };

  for (const cat of ['UR', 'EWS', 'SEBC', 'SC', 'ST'] as CbrtCategory[]) {
    const adminOverride = exam.expectedCutoffs?.[cat];
    const fromHistogram = scoreAtTopFraction(effectiveStats.buckets, effectiveStats.totalCount, topFractions[cat]);
    if (typeof adminOverride === 'number' && Number.isFinite(adminOverride) && adminOverride > 0) {
      categoryCutoffs[cat] = round2(adminOverride);
    } else if (fromHistogram !== null) {
      categoryCutoffs[cat] = round2(fromHistogram);
    } else {
      categoryCutoffs[cat] = round2(maxMarks * defaultsPct[cat]);
    }
  }

  const genderRelief = gender === 'F' ? round2(maxMarks * 0.03) : 0;
  const estimatedCutoff = round2(Math.max(0, categoryCutoffs[category] - genderRelief));
  const cutoffGap = round2(evalScore - estimatedCutoff);
  const status: CbrtRankPrediction['status'] =
    cutoffGap >= 3 ? 'safe' : cutoffGap >= -4 ? 'borderline' : 'improve';

  return {
    overallRank,
    totalCandidates,
    categoryRank,
    categoryTotal,
    genderCategoryRank,
    genderCategoryTotal,
    percentile,
    normalizedScore,
    shiftAdjustment,
    isNormalizedMultiShift,
    estimatedCutoff,
    cutoffGap,
    status,
    categoryCutoffs,
  };
}

export function computeHistogramBars(stats: CbrtExamStats | null, maxMarks: number, bins = 10) {
  const safeMax = Math.max(10, Math.ceil(maxMarks));
  const step = Math.max(1, Math.ceil(safeMax / bins));
  const bars: { label: string; from: number; to: number; count: number }[] = [];
  for (let start = 0; start < safeMax; start += step) {
    const end = Math.min(safeMax, start + step - 1);
    let count = 0;
    if (stats?.buckets) {
      for (const [k, cnt] of Object.entries(stats.buckets)) {
        const b = Number(k);
        if (b >= start && b <= end) count += cnt;
      }
    }
    bars.push({ label: `${start}–${end}`, from: start, to: end, count });
  }
  return bars;
}

export function sanitizeHomePromoAd(id: string, raw: Record<string, unknown>): HomePromoAd {
  return {
    id,
    titleGu: String(raw.titleGu || raw.titleEn || 'Promo').slice(0, 140),
    titleEn: String(raw.titleEn || raw.titleGu || 'Promo').slice(0, 140),
    bodyGu: String(raw.bodyGu || '').slice(0, 600),
    bodyEn: String(raw.bodyEn || '').slice(0, 600),
    imageUrl: String(raw.imageUrl || '').slice(0, 800),
    linkUrl: String(raw.linkUrl || '').slice(0, 800),
    ctaLabelGu: String(raw.ctaLabelGu || 'વધુ જુઓ').slice(0, 50),
    ctaLabelEn: String(raw.ctaLabelEn || 'Open Now').slice(0, 50),
    badgeText: String(raw.badgeText || '').slice(0, 32),
    targetExamId: String(raw.targetExamId || 'ALL').slice(0, 40),
    sortOrder: Number.isFinite(Number(raw.sortOrder)) ? Math.max(0, Math.min(999, Math.round(Number(raw.sortOrder)))) : 0,
    active: Boolean(raw.active ?? true),
    accessTier: (
      raw.accessTier === 'admin' ||
      raw.accessTier === 'both' ||
      raw.accessTier === 'free' ||
      raw.accessTier === 'locked'
        ? raw.accessTier
        : 'both'
    ) as AccessTier,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

export function sanitizeCbrtExamConfig(id: string, raw: Record<string, unknown>): CbrtExamConfig {
  const rawPayload = typeof raw.payloadJson === 'string' ? raw.payloadJson : '';
  let parsed: Partial<CbrtExamConfig> = {};
  if (rawPayload) {
    try {
      parsed = JSON.parse(rawPayload) as Partial<CbrtExamConfig>;
    } catch {
      parsed = {};
    }
  }
  const shifts = Array.isArray(parsed.shifts) && parsed.shifts.length > 0
    ? parsed.shifts.slice(0, 20).map((s, idx) => ({
        id: String(s?.id || `shift_${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || `shift_${idx + 1}`,
        label: String(s?.label || `Shift ${idx + 1}`).slice(0, 60),
      }))
    : [{ id: 'shift_1', label: 'Shift 1' }];

  return {
    id,
    nameGu: String(raw.nameGu || parsed.nameGu || parsed.nameEn || 'CBRT Exam').slice(0, 140),
    nameEn: String(raw.nameEn || parsed.nameEn || parsed.nameGu || 'CBRT Exam').slice(0, 140),
    boardName: String(parsed.boardName || 'GSSSB').slice(0, 40),
    examDate: String(parsed.examDate || '2026-12-01').slice(0, 10),
    totalQuestions: Math.max(10, Math.min(400, Math.round(Number(parsed.totalQuestions) || 100))),
    marksPerCorrect: Math.max(0.1, Math.min(10, Number(parsed.marksPerCorrect) || 1)),
    negativePerWrong: Math.max(0, Math.min(5, Number(parsed.negativePerWrong) || 0.25)),
    syllabusGu: String(parsed.syllabusGu || '').slice(0, 1000),
    syllabusEn: String(parsed.syllabusEn || '').slice(0, 1000),
    shifts,
    promoTitle: typeof parsed.promoTitle === 'string' ? parsed.promoTitle.slice(0, 140) : undefined,
    promoUrl: typeof parsed.promoUrl === 'string' ? parsed.promoUrl.slice(0, 800) : undefined,
    promoBadge: typeof parsed.promoBadge === 'string' ? parsed.promoBadge.slice(0, 32) : undefined,
    expectedCutoffs: parsed.expectedCutoffs && typeof parsed.expectedCutoffs === 'object' ? parsed.expectedCutoffs : undefined,
    active: Boolean(raw.active ?? parsed.active ?? true),
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

export function sanitizeCbrtExamStats(examId: string, raw: Record<string, unknown>): CbrtExamStats {
  const payloadJson = typeof raw.payloadJson === 'string' ? raw.payloadJson : '';
  if (!payloadJson) return createEmptyExamStats(examId);
  try {
    const parsed = JSON.parse(payloadJson) as Partial<CbrtExamStats>;
    return {
      examId,
      totalCount: Math.max(0, Math.round(Number(parsed.totalCount) || 0)),
      sumRaw: Number.isFinite(Number(parsed.sumRaw)) ? round2(Number(parsed.sumRaw)) : 0,
      sumSqRaw: Number.isFinite(Number(parsed.sumSqRaw)) ? round2(Math.max(0, Number(parsed.sumSqRaw))) : 0,
      maxRaw: Number.isFinite(Number(parsed.maxRaw)) ? round2(Number(parsed.maxRaw)) : 0,
      minRaw: Number.isFinite(Number(parsed.minRaw)) ? round2(Number(parsed.minRaw)) : 0,
      buckets: parsed.buckets && typeof parsed.buckets === 'object' ? parsed.buckets : {},
      categoryStats: parsed.categoryStats && typeof parsed.categoryStats === 'object' ? parsed.categoryStats : {},
      genderCategoryStats:
        parsed.genderCategoryStats && typeof parsed.genderCategoryStats === 'object'
          ? parsed.genderCategoryStats
          : {},
      shiftStats: parsed.shiftStats && typeof parsed.shiftStats === 'object' ? parsed.shiftStats : {},
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : undefined,
    };
  } catch {
    return createEmptyExamStats(examId);
  }
}

export interface ParsedGujRankImport {
  ok: boolean;
  formatDetected: 'json' | 'embedded_json' | 'html_select' | 'html_cards' | 'plain_text' | 'none';
  exams: CbrtExamConfig[];
  message: string;
}

const GUJARAT_EXAM_KEYWORDS =
  /\b(GSSSB|GPSSB|GPSC|GPRB|LRD|PSI|ASI|CCE|TAT|TET|HTAT|GSRTC|GETCO|PGVCL|UGVCL|DGVCL|MGVCL|GSECL|AMC|SMC|VMC|RMC|GMC|BMC|ATDO|STI|DySO|PI|HC|Talati|Clerk|Constable|Bin\s*Sachivalay|Sachivalay|Forest|Guard|Revenue|Conductor|Driver|Nurse|MPH|FHW|Gram\s*Sevak|Mukhya\s*Sevika|Auditor|Accountant|Surveyor|Inspector|Supervisor|Work\s*Assistant|Planning\s*Assistant|Staff\s*Nurse|Lab\s*Technician|Pharmacist|Sanitary|Librarian|Patwari|Forester|Bailiff|Peon|Assistant|Officer|Engineer)\b/i;

export function slugifyExamId(name: string): string {
  const ascii = (name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  if (ascii && ascii.length >= 2) return ascii;
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return `exam_${Math.abs(hash).toString(36)}`;
}

export function detectBoardName(text: string): string {
  const upper = (text || '').toUpperCase();
  if (upper.includes('GPSSB') || upper.includes('TALATI') || upper.includes('GRAM SEVAK') || upper.includes('MUKHYA SEVIKA') || upper.includes('FHW') || upper.includes('MPHW')) return 'GPSSB';
  if (upper.includes('GPSC') || upper.includes('DYSO') || upper.includes('STI') || upper.includes('CLASS 1') || upper.includes('CLASS 2')) return 'GPSC';
  if (upper.includes('GPRB') || upper.includes('LRD') || upper.includes('PSI') || upper.includes('CONSTABLE') || upper.includes('POLICE')) return 'GPRB';
  if (upper.includes('GSRTC') || upper.includes('CONDUCTOR')) return 'GSRTC';
  if (upper.includes('SEB') || upper.includes('TAT') || upper.includes('TET') || upper.includes('HTAT')) return 'SEB Gujarat';
  if (upper.includes('HIGH COURT') || upper.includes('HC ') || upper.includes('BAILIFF')) return 'Gujarat HC';
  if (upper.includes('GSSSB') || upper.includes('CCE') || upper.includes('BIN SACHIVALAY') || upper.includes('HEAD CLERK') || upper.includes('SENIOR CLERK')) return 'GSSSB';
  if (upper.includes('FOREST') || upper.includes('VAN RAKSHAK')) return 'Forest Dept';
  if (upper.includes('PGVCL') || upper.includes('UGVCL') || upper.includes('DGVCL') || upper.includes('MGVCL') || upper.includes('GETCO') || upper.includes('GUVNL')) return 'GUVNL';
  if (upper.includes('AMC') || upper.includes('SMC') || upper.includes('VMC') || upper.includes('RMC')) return 'Municipal Corp';
  return 'GSSSB / Gujarat';
}

function inferMarkingScheme(text: string): { totalQuestions: number; marksPerCorrect: number; negativePerWrong: number } {
  const t = text || '';
  const qMatch = t.match(/(\d{2,3})\s*(?:questions|qs|q\b|mcq|marks|પ્રશ્ન)/i);
  const posMatch = t.match(/\+\s*(\d+(?:\.\d{1,2})?)\s*(?:marks?|pts?|correct|right|સાચા)?/i);
  const negMatch = t.match(/(?:negative|neg|wrong|penalty|ખોટા)[^\d]{0,14}-?\s*(\d+(?:\.\d{1,2})?)/i)
    || t.match(/-\s*(0?\.\d{1,2}|1(?:\.0+)?|1\/3|1\/4)\b/);

  let totalQuestions = qMatch ? Number(qMatch[1]) : 100;
  if (!Number.isFinite(totalQuestions) || totalQuestions < 15 || totalQuestions > 400) {
    totalQuestions = /constable|lrd|psi/i.test(t) ? 200 : /gpsc|sti|dyso/i.test(t) ? 200 : 100;
  }

  let marksPerCorrect = posMatch ? Number(posMatch[1]) : 1;
  if (!Number.isFinite(marksPerCorrect) || marksPerCorrect < 0.1 || marksPerCorrect > 10) marksPerCorrect = 1;

  let negativePerWrong = 0.25;
  if (negMatch) {
    if (negMatch[1] === '1/3') negativePerWrong = 0.33;
    else if (negMatch[1] === '1/4') negativePerWrong = 0.25;
    else {
      const parsed = Number(negMatch[1]);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 5) negativePerWrong = parsed;
    }
  } else if (/gpssb|talati|junior\s*clerk|panchayat/i.test(t)) {
    negativePerWrong = 0.33;
  } else if (/tet|tat|htat/i.test(t)) {
    negativePerWrong = 0;
  }

  return { totalQuestions, marksPerCorrect, negativePerWrong };
}

function buildExamFromObject(obj: Record<string, unknown>, fallbackSourceUrl?: string): CbrtExamConfig | null {
  const rawName = String(
    obj.nameGu || obj.name || obj.title || obj.examName || obj.exam_name || obj.label || obj.exam || '',
  ).trim();
  const rawNameEn = String(obj.nameEn || obj.titleEn || rawName).trim();
  if (!rawName || rawName.length < 3 || rawName.length > 140) return null;

  const boardName = String(obj.boardName || obj.board || detectBoardName(rawName)).trim().slice(0, 40) || 'GSSSB';
  const inferred = inferMarkingScheme(`${rawName} ${String(obj.syllabus || obj.syllabusGu || '')}`);
  const totalQuestions = Math.max(
    10,
    Math.min(400, Math.round(Number(obj.totalQuestions || obj.total_questions || obj.questions || inferred.totalQuestions) || 100)),
  );
  const marksPerCorrect = Math.max(
    0.1,
    Math.min(10, Number(obj.marksPerCorrect || obj.marks_per_correct || obj.positive || inferred.marksPerCorrect) || 1),
  );
  const negativeRaw =
    obj.negativePerWrong ?? obj.negative_per_wrong ?? obj.negative ?? obj.negativeMarks ?? inferred.negativePerWrong;
  const negativePerWrong = Math.max(0, Math.min(5, Number(negativeRaw ?? 0.25) || 0));

  const rawShifts = Array.isArray(obj.shifts) ? obj.shifts : [];
  const shifts = rawShifts.length > 0
    ? rawShifts
        .slice(0, 20)
        .map((s, idx) => {
          if (typeof s === 'string') return { id: `shift_${idx + 1}`, label: s.trim().slice(0, 60) || `Shift ${idx + 1}` };
          const so = (s || {}) as Record<string, unknown>;
          return {
            id: slugifyExamId(String(so.id || so.label || `shift_${idx + 1}`)).slice(0, 32),
            label: String(so.label || so.name || `Shift ${idx + 1}`).trim().slice(0, 60),
          };
        })
    : [
        { id: 'shift_1', label: 'Shift 1 (Morning)' },
        { id: 'shift_2', label: 'Shift 2 (Afternoon)' },
      ];

  const examDateRaw = String(obj.examDate || obj.exam_date || obj.date || '').trim();
  const examDate = /^\d{4}-\d{2}-\d{2}$/.test(examDateRaw) ? examDateRaw : new Date().toISOString().slice(0, 10);
  const maxMarks = totalQuestions * marksPerCorrect;

  const customId = String(obj.id || obj.slug || '').trim();
  const id = customId ? slugifyExamId(customId) : slugifyExamId(rawNameEn || rawName);

  return {
    id,
    nameGu: rawName.slice(0, 140),
    nameEn: (rawNameEn || rawName).slice(0, 140),
    boardName,
    examDate,
    totalQuestions,
    marksPerCorrect: round2(marksPerCorrect),
    negativePerWrong: round2(negativePerWrong),
    syllabusGu: String(
      obj.syllabusGu || obj.syllabus || `${boardName} · કુલ ${totalQuestions} પ્રશ્નો (+${round2(marksPerCorrect)} / -${round2(negativePerWrong)})`,
    ).slice(0, 1000),
    syllabusEn: String(
      obj.syllabusEn || obj.syllabus || `${boardName} · ${totalQuestions} Qs (+${round2(marksPerCorrect)} / -${round2(negativePerWrong)})`,
    ).slice(0, 1000),
    shifts,
    promoTitle: typeof obj.promoTitle === 'string' ? obj.promoTitle.slice(0, 140) : undefined,
    promoUrl:
      typeof obj.promoUrl === 'string' && /^https?:\/\//i.test(obj.promoUrl)
        ? obj.promoUrl.slice(0, 800)
        : fallbackSourceUrl && /^https?:\/\//i.test(fallbackSourceUrl)
          ? undefined
          : undefined,
    promoBadge: typeof obj.promoBadge === 'string' ? obj.promoBadge.slice(0, 32) : 'AUTO',
    expectedCutoffs:
      obj.expectedCutoffs && typeof obj.expectedCutoffs === 'object'
        ? (obj.expectedCutoffs as CbrtExamConfig['expectedCutoffs'])
        : {
            UR: round2(maxMarks * 0.64),
            EWS: round2(maxMarks * 0.58),
            SEBC: round2(maxMarks * 0.59),
            SC: round2(maxMarks * 0.54),
            ST: round2(maxMarks * 0.48),
          },
    active: obj.active !== false,
  };
}

function collectExamObjectsFromJson(node: unknown, out: Record<string, unknown>[], depth = 0): void {
  if (depth > 6 || !node || out.length >= 60) return;
  if (Array.isArray(node)) {
    for (const item of node) {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        const o = item as Record<string, unknown>;
        const label = String(o.nameGu || o.name || o.title || o.examName || o.exam_name || o.label || '');
        if (label && label.length >= 3 && (GUJARAT_EXAM_KEYWORDS.test(label) || o.totalQuestions || o.negativePerWrong || o.marksPerCorrect || o.board)) {
          out.push(o);
        }
      }
      collectExamObjectsFromJson(item, out, depth + 1);
    }
    return;
  }
  if (typeof node === 'object') {
    const obj = node as Record<string, unknown>;
    const candidateKeys = ['exams', 'examList', 'data', 'items', 'tests', 'results', 'categories'];
    for (const k of candidateKeys) {
      if (k in obj) collectExamObjectsFromJson(obj[k], out, depth + 1);
    }
    for (const val of Object.values(obj)) {
      if (val && typeof val === 'object') {
        collectExamObjectsFromJson(val, out, depth + 1);
      }
    }
  }
}

/**
 * Pure DOM-free multi-exam parser for GujRank / Gujarat answer-key portals.
 * Accepts JSON, HTML pages (Next.js/embedded JSON, <select> dropdown options, exam cards),
 * or plain text lines like "GSSSB CCE 2026 | 100 | +1 | -0.25".
 */
export function parseGujRankExamList(input: string, sourceUrl?: string): ParsedGujRankImport {
  const raw = (input || '').trim();
  if (!raw || raw.length < 4) {
    return {
      ok: false,
      formatDetected: 'none',
      exams: [],
      message: 'Input is empty. Paste a GujRank link, page HTML, JSON, or exam list.',
    };
  }

  const dedupe = new Map<string, CbrtExamConfig>();
  const addExam = (exam: CbrtExamConfig | null) => {
    if (!exam) return;
    if (!dedupe.has(exam.id)) {
      dedupe.set(exam.id, exam);
    }
  };

  // 1. Direct JSON input
  const trimmedNoFence = raw.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  if (trimmedNoFence.startsWith('{') || trimmedNoFence.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmedNoFence) as unknown;
      const found: Record<string, unknown>[] = [];
      collectExamObjectsFromJson(parsed, found);
      for (const obj of found) addExam(buildExamFromObject(obj, sourceUrl));
      if (dedupe.size > 0) {
        return {
          ok: true,
          formatDetected: 'json',
          exams: Array.from(dedupe.values()),
          message: `Detected ${dedupe.size} exam(s) from JSON cleanly.`,
        };
      }
    } catch {
      // Fall through to HTML/text parsing
    }
  }

  // 2. Embedded JSON inside HTML (<script id="__NEXT_DATA__"> or application/json)
  if (/<script/i.test(raw)) {
    const scriptMatches = raw.matchAll(/<script[^>]*?(?:id=["']__NEXT_DATA__["']|type=["']application\/(?:ld\+)?json["'])[^>]*>([\s\S]*?)<\/script>/gi);
    for (const m of scriptMatches) {
      const body = (m[1] || '').trim();
      if (!body || body.length < 10) continue;
      try {
        const parsed = JSON.parse(body) as unknown;
        const found: Record<string, unknown>[] = [];
        collectExamObjectsFromJson(parsed, found);
        for (const obj of found) addExam(buildExamFromObject(obj, sourceUrl));
      } catch {
        // Ignore non-JSON script chunks
      }
    }
    if (dedupe.size > 0) {
      return {
        ok: true,
        formatDetected: 'embedded_json',
        exams: Array.from(dedupe.values()),
        message: `Auto-extracted ${dedupe.size} separate exam(s) from page data.`,
      };
    }
  }

  // 3. HTML <select><option> exam dropdowns
  if (/<option/i.test(raw)) {
    const optionMatches = raw.matchAll(/<option[^>]*value=["']([^"']*)["'][^>]*>([\s\S]*?)<\/option>/gi);
    for (const m of optionMatches) {
      const val = (m[1] || '').trim();
      const label = stripHtmlTags(m[2] || '').slice(0, 120);
      if (!label || label.length < 4 || /^(select|choose|--|all\b|none)/i.test(label)) continue;
      if (!GUJARAT_EXAM_KEYWORDS.test(label) && !/exam|test|202\d/i.test(label)) continue;
      const inferred = inferMarkingScheme(label);
      addExam(
        buildExamFromObject(
          {
            id: val && /^[a-zA-Z0-9_-]{2,40}$/.test(val) ? val : slugifyExamId(label),
            nameGu: label,
            nameEn: label,
            boardName: detectBoardName(label),
            ...inferred,
          },
          sourceUrl,
        ),
      );
    }
    if (dedupe.size > 0) {
      return {
        ok: true,
        formatDetected: 'html_select',
        exams: Array.from(dedupe.values()),
        message: `Extracted ${dedupe.size} exam(s) from dropdown options.`,
      };
    }
  }

  // 3b. Comma-separated exam lists in paragraphs (e.g., "GSSSB Exams: 331 Planning Assistant, 304 Work Assistant, ...")
  if (/<p\b/i.test(raw)) {
    const cleanedParaHtml = raw
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ');
    const paraMatches = cleanedParaHtml.matchAll(/<p[^>]*>([\s\S]{20,8000}?)<\/p>/gi);
    for (const m of paraMatches) {
      const pText = stripHtmlTags(m[1] || '').replace(/\s+/g, ' ').trim();
      const colonIdx = pText.search(/\b(GSSSB|GPSSB|GPSC|GPRB|Gujarat)\s+Exams?\s*:/i);
      if (colonIdx === -1) continue;
      const prefix = pText.slice(colonIdx, pText.indexOf(':', colonIdx));
      const boardHint = detectBoardName(prefix);
      const listPart = pText.slice(pText.indexOf(':', colonIdx) + 1).replace(/\.$/, '');
      const entries = listPart.split(',').map((e) => e.trim()).filter((e) => e.length >= 4 && e.length <= 110);
      if (entries.length < 2) continue;
      for (const entry of entries) {
        if (/^(check marks|calculate marks|predict live|supported )/i.test(entry)) continue;
        const displayName =
          boardHint !== 'GSSSB / Gujarat' && !entry.toUpperCase().startsWith(boardHint.split(' ')[0].toUpperCase())
            ? `${boardHint} ${entry}`
            : entry;
        const inferred = inferMarkingScheme(displayName);
        addExam(
          buildExamFromObject(
            {
              nameGu: displayName,
              nameEn: displayName,
              boardName: boardHint,
              ...inferred,
            },
            sourceUrl,
          ),
        );
        if (dedupe.size >= 100) break;
      }
    }
    if (dedupe.size >= 2) {
      return {
        ok: true,
        formatDetected: 'html_cards',
        exams: Array.from(dedupe.values()),
        message: `Auto-extracted ${dedupe.size} separate Gujarat exam(s) cleanly.`,
      };
    }
  }

  // 4. HTML headings / links / cards mentioning Gujarat competitive exams
  if (/<(?:a|h1|h2|h3|h4|button|li)\b/i.test(raw)) {
    const cleanedHtml = raw
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ');
    const elMatches = cleanedHtml.matchAll(/<(?:a|h2|h3|h4|button|li)[^>]*>([\s\S]{4,240}?)<\/(?:a|h2|h3|h4|button|li)>/gi);
    for (const m of elMatches) {
      const text = stripHtmlTags(m[1] || '').replace(/\s+/g, ' ').trim();
      if (text.length < 5 || text.length > 100) continue;
      if (!GUJARAT_EXAM_KEYWORDS.test(text)) continue;
      if (/^(home|about|contact|login|sign\s*in|privacy|terms|disclaimer|share|faq|supported\s+gujarat)/i.test(text)) continue;
      if (/predictor:?$|analyzer:?$|calculator:?$/i.test(text)) continue;
      const inferred = inferMarkingScheme(text);
      addExam(
        buildExamFromObject(
          {
            nameGu: text,
            nameEn: text,
            boardName: detectBoardName(text),
            ...inferred,
          },
          sourceUrl,
        ),
      );
      if (dedupe.size >= 100) break;
    }
    if (dedupe.size > 0) {
      return {
        ok: true,
        formatDetected: 'html_cards',
        exams: Array.from(dedupe.values()),
        message: `Detected ${dedupe.size} separate Gujarat exam(s) from page HTML.`,
      };
    }
  }

  // 5. Plain text lines (e.g., "GSSSB CCE 2026 | 100 | +1 | -0.25" or simple bullet list)
  if (!/<[a-z]+[\s>]/i.test(raw)) {
    const lines = raw.split(/\r?\n/).map((l) => l.replace(/^[\s\-•*\d.)]+/, '').trim()).filter((l) => l.length >= 4);
    for (const line of lines) {
      const parts = line.split(/[|,;]/).map((p) => p.trim());
      const name = parts[0] || '';
      if (!name || name.length < 3 || name.length > 120) continue;
      if (lines.length > 1 && !GUJARAT_EXAM_KEYWORDS.test(line) && parts.length < 2) continue;
      const inferred = inferMarkingScheme(line);
      const qNum = parts[1] ? Number(parts[1].replace(/[^\d.]/g, '')) : inferred.totalQuestions;
      const posNum = parts[2] ? Number(parts[2].replace(/[^\d.]/g, '')) : inferred.marksPerCorrect;
      const negNum = parts[3] ? Number(parts[3].replace(/[^\d.]/g, '')) : inferred.negativePerWrong;
      addExam(
        buildExamFromObject(
          {
            nameGu: name,
            nameEn: name,
            boardName: detectBoardName(name),
            totalQuestions: Number.isFinite(qNum) && qNum >= 10 ? qNum : inferred.totalQuestions,
            marksPerCorrect: Number.isFinite(posNum) && posNum > 0 ? posNum : inferred.marksPerCorrect,
            negativePerWrong: Number.isFinite(negNum) && negNum >= 0 ? negNum : inferred.negativePerWrong,
            syllabusGu: parts[4] || undefined,
          },
          sourceUrl,
        ),
      );
      if (dedupe.size >= 40) break;
    }
    if (dedupe.size > 0) {
      return {
        ok: true,
        formatDetected: 'plain_text',
        exams: Array.from(dedupe.values()),
        message: `Parsed ${dedupe.size} separate exam(s) from text lines.`,
      };
    }
  }

  return {
    ok: false,
    formatDetected: 'none',
    exams: [],
    message:
      'Could not auto-detect exam list from this page (it may load exams dynamically via JavaScript or block automated reads). Paste the exam HTML/JSON or list one exam per line below (e.g., "GSSSB CCE 2026 | 100 | +1 | -0.25").',
  };
}

