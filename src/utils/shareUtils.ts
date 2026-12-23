import { Article, Language } from '../types/portal';

const FALLBACK_BASE_URL = 'https://bharatgyanpathclasses.com/';

export function resolveShareBaseUrl(originUrl?: string): string {
  if (originUrl && originUrl.startsWith('http')) {
    return originUrl.endsWith('/') ? originUrl : `${originUrl}/`;
  }
  if (typeof window !== 'undefined' && window.location?.origin?.startsWith('http')) {
    return `${window.location.origin}/`;
  }
  return FALLBACK_BASE_URL;
}

export function buildArticleShareUrl(slug: string, originUrl?: string): string {
  const base = resolveShareBaseUrl(originUrl);
  return `${base}?article=${encodeURIComponent(slug)}`;
}

export function buildArticleShareText(
  article: Pick<Article, 'title' | 'slug' | 'displayDate'>,
  lang: Language,
  originUrl?: string,
): { url: string; text: string } {
  const url = buildArticleShareUrl(article.slug, originUrl);
  const text =
    lang === 'gu'
      ? `📌 *${article.title.gu}*\n📅 ${article.displayDate} · 100% મફત GPSC / UPSC / CCE કરંટ અફેર્સ\n\n👉 અહીં વાંચો અને MCQ ટેસ્ટ આપો:`
      : `📌 *${article.title.en}*\n📅 ${article.displayDate} · 100% Free GPSC / UPSC / CCE Current Affairs\n\n👉 Read full brief & solve MCQs:`;
  return { url, text };
}

export function buildQuizChallengeShareText(
  score: number,
  total: number,
  accuracy: number,
  lang: Language,
  originUrl?: string,
): { url: string; text: string } {
  const url = resolveShareBaseUrl(originUrl);
  const text =
    lang === 'gu'
      ? `🏆 મેં BharatGyanPath દૈનિક કરંટ અફેર્સ ક્વિઝમાં *${score}/${total} (${accuracy}%)* સ્કોર કર્યો!\n\nશું તમે મારો સ્કોર તોડી શકો છો? 100% મફત ક્વિઝ અને PDF નોટ્સ અહીં આપો:`
      : `🏆 I scored *${score}/${total} (${accuracy}%)* on BharatGyanPath Daily Current Affairs Quiz!\n\nThink you can beat my score? Try the free quiz & PDF notes here:`;
  return { url, text };
}

export function buildPortalInviteText(
  lang: Language,
  originUrl?: string,
): { url: string; text: string } {
  const url = resolveShareBaseUrl(originUrl);
  const text =
    lang === 'gu'
      ? `📚 *BharatGyanPath*\nGPSC, UPSC, GSSSB CCE, તલાટી, પોલીસ અને ધોરણ 6 થી 12 GCERT માટે દૈનિક કરંટ અફેર્સ, બુક-ટાઇપ નોટ્સ, પ્રેક્ટિસ ક્વિઝ અને PDF:`
      : `📚 *BharatGyanPath*\nDaily bilingual current affairs, complete GCERT Std 6–12 book notes, practice MCQs & PDF notes:`;
  return { url, text };
}

export function buildWhatsAppHref(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
}

export function buildTelegramHref(text: string, url: string): string {
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
}
