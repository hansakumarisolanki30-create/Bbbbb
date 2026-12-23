import type {
  AccessTier,
  BilingualText,
  CustomDropdownOption,
  Language,
  PlanTier,
  StudioDropdownOptions,
  Topic,
} from '../types/portal';
import type { BoardSubject } from '../types/gshseb';

export const DEFAULT_STUDY_MODES: CustomDropdownOption[] = [
  {
    id: 'fast_track',
    name: { gu: 'ફાસ્ટ-ટ્રેક રિવિઝન મોડ', en: 'Fast-Track Revision Mode' },
    category: 'study_mode',
    accentColor: '#D97706',
  },
  {
    id: 'prelims_focus',
    name: { gu: 'પ્રિલિમ્સ સ્પેશિયલ', en: 'Prelims Special' },
    category: 'study_mode',
    accentColor: '#0F766E',
  },
  {
    id: 'mains_notes',
    name: { gu: 'મેન્સ નોટ્સ / વર્ણનાત્મક', en: 'Mains Descriptive Notes' },
    category: 'study_mode',
    accentColor: '#1D4ED8',
  },
  {
    id: 'one_liner',
    name: { gu: 'વન-લાઇનર તથ્યો', en: 'One-Liner Facts' },
    category: 'study_mode',
    accentColor: '#059669',
  },
  {
    id: 'pyq_practice',
    name: { gu: 'જૂના પ્રશ્નપત્રો (PYQs)', en: 'Previous Year Questions (PYQs)' },
    category: 'study_mode',
    accentColor: '#7C3AED',
  },
];

const CA_PAID_PLANS = new Set(['starter', 'smart', 'premium', 'ultimate']);

export interface PlanEntitlementSummary {
  hasPaidPlan: boolean;
  planId: string;
  planName: string;
  unlocksCa: boolean;
  unlocksCompetitive: boolean;
  unlocksAllGcert: boolean;
  unlockedGcertStds: number[];
  summaryText: string;
}

export function getPlanEntitlementSummary(
  activePlanId: string | null | undefined,
  plans: PlanTier[],
  gcertPlans: PlanTier[],
  lang: Language,
): PlanEntitlementSummary {
  const id = (activePlanId || '').trim();
  if (!id) {
    return {
      hasPaidPlan: false,
      planId: '',
      planName: lang === 'gu' ? 'મફત ડેમો ખાતું' : 'Free Demo Account',
      unlocksCa: false,
      unlocksCompetitive: false,
      unlocksAllGcert: false,
      unlockedGcertStds: [],
      summaryText:
        lang === 'gu'
          ? 'ડેમો પૂર્વાવલોકન ચાલુ છે — એડમિન દ્વારા ઉમેરેલ પૂર્ણ નોટ્સ, PDFs, MCQs અને ફોલ્ડર્સ સ્ટડી પાસથી અનલોક થશે.'
          : 'Demo preview active — purchase a study pass to unlock full admin-added notes, PDFs, MCQs, and folders.',
    };
  }

  const matched = [...plans, ...gcertPlans].find((p) => p.id === id);
  const planName = matched?.name || id;
  const unlocksCa = CA_PAID_PLANS.has(id);
  const unlocksCompetitive = CA_PAID_PLANS.has(id);
  const unlocksAllGcert = id === 'gcert_all_6_12' || id === 'ultimate';
  const stdMatch = id.match(/^gcert_std_(\d+)$/);
  const unlockedGcertStds = unlocksAllGcert
    ? [6, 7, 8, 9, 10, 11, 12]
    : stdMatch
      ? [Number(stdMatch[1])]
      : [];

  return {
    hasPaidPlan: true,
    planId: id,
    planName,
    unlocksCa,
    unlocksCompetitive,
    unlocksAllGcert,
    unlockedGcertStds,
    summaryText:
      lang === 'gu'
        ? `તમારો "${planName}" પ્લાન સક્રિય છે અને સંબંધિત બધી સામગ્રી અનલોક છે.`
        : `Your "${planName}" plan is active and unlocks all included study content.`,
  };
}

/**
 * Standard content visibility sequence requested across every admin form:
 * 1. Admin Only ('admin')
 * 2. Both — Free & Purchase Plan Students ('both')
 * 3. Free Plan Students ('free')
 * 4. Purchase Plan Students ('locked')
 */
export const ACCESS_TIER_OPTIONS: ReadonlyArray<{
  value: AccessTier;
  labelGu: string;
  labelEn: string;
  shortGu: string;
  shortEn: string;
}> = [
  {
    value: 'admin',
    labelGu: '🛡️ Admin Only — ફક્ત એડમિન માટે',
    labelEn: '🛡️ Admin Only',
    shortGu: 'એડમિન',
    shortEn: 'Admin',
  },
  {
    value: 'both',
    labelGu: '✨ Both — ફ્રી અને પ્લાન ખરીદેલ બંને વિદ્યાર્થીઓ',
    labelEn: '✨ Both — Free & Purchase Plan Students',
    shortGu: 'બંને',
    shortEn: 'Both',
  },
  {
    value: 'free',
    labelGu: '🔓 Free Plan Students — ફ્રી પ્લાન વિદ્યાર્થીઓ',
    labelEn: '🔓 Free Plan Students',
    shortGu: 'ફ્રી',
    shortEn: 'Free',
  },
  {
    value: 'locked',
    labelGu: '🔒 Purchase Plan Students — પ્લાન ખરીદેલ વિદ્યાર્થીઓ',
    labelEn: '🔒 Purchase Plan Students',
    shortGu: 'પ્લાન',
    shortEn: 'Purchase',
  },
];

export function normalizeAccessTier(raw: unknown): AccessTier {
  if (raw === 'admin') return 'admin';
  if (raw === 'both') return 'both';
  if (raw === 'free') return 'free';
  return 'locked';
}

export function canAccessAdminContent(params: {
  scope: 'ca' | 'gcert' | 'competitive';
  accessTier?: AccessTier;
  isAdminAdded?: boolean;
  activePlanId?: string | null;
  isAdmin?: boolean;
  standard?: number;
}): boolean {
  if (params.isAdmin) return true;
  if (params.accessTier === 'admin') return false;
  if (params.accessTier === 'free' || params.accessTier === 'both') return true;
  // Built-in bundled items without explicit lock remain open as free demo content
  if (!params.isAdminAdded && params.accessTier !== 'locked') return true;

  const id = (params.activePlanId || '').trim();
  if (!id) return false;

  if (params.scope === 'ca' || params.scope === 'competitive') {
    return CA_PAID_PLANS.has(id);
  }

  if (id === 'gcert_all_6_12' || id === 'ultimate') return true;
  if (params.standard && id === `gcert_std_${params.standard}`) return true;
  return false;
}

export function getActiveStudyModes(options?: StudioDropdownOptions | null): CustomDropdownOption[] {
  const deleted = new Set(options?.deletedStudyModeIds || []);
  const custom = options?.customStudyModes || [];
  const seen = new Set<string>();
  const out: CustomDropdownOption[] = [];

  for (const mode of DEFAULT_STUDY_MODES) {
    if (deleted.has(mode.id) || seen.has(mode.id)) continue;
    seen.add(mode.id);
    out.push(mode);
  }
  for (const mode of custom) {
    if (deleted.has(mode.id) || seen.has(mode.id)) continue;
    seen.add(mode.id);
    out.push(mode);
  }
  return out;
}

export function filterVisibleTopics(
  baseTopics: Topic[],
  options?: StudioDropdownOptions | null,
): Topic[] {
  const deleted = new Set(options?.deletedTopicIds || []);
  const custom = options?.customTopics || [];
  const seen = new Set<string>();
  const out: Topic[] = [];

  for (const t of baseTopics) {
    if (deleted.has(t.id) || seen.has(t.id)) continue;
    seen.add(t.id);
    out.push(t);
  }
  for (const ct of custom) {
    if (deleted.has(ct.id) || seen.has(ct.id)) continue;
    seen.add(ct.id);
    out.push({
      id: ct.id,
      name: ct.name,
      iconKey: 'sparkles',
      accentColor: ct.accentColor || '#0F766E',
    });
  }
  return out;
}

export function filterVisibleSubjects(
  baseSubjects: BoardSubject[],
  options?: StudioDropdownOptions | null,
): BoardSubject[] {
  const deleted = new Set(options?.deletedSubjectIds || []);
  const custom = options?.customSubjects || [];
  const seen = new Set<string>();
  const out: BoardSubject[] = [];

  for (const s of baseSubjects) {
    if (deleted.has(s.id) || seen.has(s.id)) continue;
    seen.add(s.id);
    out.push(s);
  }
  for (const cs of custom) {
    if (deleted.has(cs.id) || seen.has(cs.id)) continue;
    seen.add(cs.id);
    out.push({
      id: cs.id,
      name: cs.name,
      standards: [6, 7, 8, 9, 10, 11, 12],
      stream: 'general',
      accentColor: cs.accentColor || '#0F766E',
      category: 'elective',
    });
  }
  return out;
}

export function resolveStudyModeLabel(
  studyModeId: string | undefined,
  options: StudioDropdownOptions | null | undefined,
  fallback?: BilingualText,
): BilingualText | null {
  const id = (studyModeId || '').trim();
  if (!id || id === 'not_selected' || id === 'all') return null;
  const found = getActiveStudyModes(options).find((m) => m.id === id);
  if (found) return found.name;
  if (fallback && (fallback.gu || fallback.en)) return fallback;
  return { gu: id, en: id };
}

export const DEFAULT_MAIN_FOLDERS: CustomDropdownOption[] = [
  {
    id: 'current_affairs',
    name: { gu: 'કરંટ અફેર્સ', en: 'Current Affairs' },
    category: 'main_folder',
    accentColor: '#0F766E',
  },
  {
    id: 'gcert_6_12',
    name: { gu: 'GCERT ધો. 6–12', en: 'GCERT Std 6–12' },
    category: 'main_folder',
    accentColor: '#D97706',
  },
  {
    id: 'competitive_exams',
    name: { gu: 'સ્પર્ધાત્મક પરીક્ષાઓ', en: 'Competitive Exams' },
    category: 'main_folder',
    accentColor: '#1D4ED8',
  },
];

export function getActiveMainFolders(options?: StudioDropdownOptions | null): CustomDropdownOption[] {
  const deleted = new Set(options?.deletedMainFolderIds || []);
  const custom = options?.customMainFolders || [];
  const seen = new Set<string>();
  const out: CustomDropdownOption[] = [];

  for (const fld of DEFAULT_MAIN_FOLDERS) {
    if (deleted.has(fld.id) || seen.has(fld.id)) continue;
    seen.add(fld.id);
    out.push(fld);
  }
  for (const fld of custom) {
    if (deleted.has(fld.id) || seen.has(fld.id)) continue;
    seen.add(fld.id);
    out.push(fld);
  }
  return out;
}

