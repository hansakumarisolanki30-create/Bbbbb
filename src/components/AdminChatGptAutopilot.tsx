import {
  AlertCircle,
  Bot,
  CheckCircle2,
  Clock,
  CloudUpload,
  Loader2,
  Megaphone,
  Play,
  RefreshCw,
  Save,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { TOPICS } from '../data/catalog';
import { createAnnouncement, syncDailyDigestToCloud } from '../firebase';
import type { AccessTier, AdminAnnouncement, Article, Language } from '../types/portal';
import { parseSafeHttpJsonResponse, redactSensitiveText } from '../utils/aiResponseParsers';
import { ACCESS_TIER_OPTIONS, normalizeAccessTier } from '../utils/entitlementUtils';

type AutopilotProvider = 'openai' | 'auto' | 'gemini';
type AutopilotDetailLevel = 'standard' | 'detailed' | 'comprehensive';

interface AutopilotRunLog {
  id: string;
  timestamp: string;
  dateIst: string;
  provider: string;
  model: string;
  trigger: 'scheduled' | 'manual' | 'startup';
  status: 'success' | 'error';
  articlesGenerated: number;
  detailLevel: AutopilotDetailLevel;
  message: string;
}

interface AutopilotConfig {
  enabled: boolean;
  provider: AutopilotProvider;
  articlesPerDay: number;
  detailLevel: AutopilotDetailLevel;
  focusTopics: string[];
  scheduleTimeIst: string;
  defaultAccessTier: AccessTier;
  autoAnnouncementDraft: boolean;
  customInstructions: string;
  lastRunIso: string | null;
  lastRunDate: string | null;
  lastRunStatus: 'idle' | 'success' | 'error';
  lastRunProvider: string | null;
  lastRunCount: number;
  lastRunSummary: string | null;
  runHistory: AutopilotRunLog[];
}

interface AutopilotStatusResponse {
  config: AutopilotConfig;
  serverAi: {
    openai: { configured: boolean; model: string };
    gemini: { configured: boolean; model: string };
  };
  digestMeta: {
    todayIst: string;
    lastGeneratedDate: string | null;
    lastUpdatedIso: string | null;
    articleCount: number;
    todayCount: number;
    generating: boolean;
    warning: string | null;
  };
}

interface AdminChatGptAutopilotProps {
  lang: Language;
  adminUid: string;
  onDigestUpdated?: (articles: Article[], dateIst: string) => void;
  onAnnouncementCreated?: () => Promise<void> | void;
}

function formatTime(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminChatGptAutopilot({
  lang,
  adminUid,
  onDigestUpdated,
  onAnnouncementCreated,
}: AdminChatGptAutopilotProps) {
  const gu = lang === 'gu';

  const [status, setStatus] = useState<AutopilotStatusResponse | null>(null);
  const [draft, setDraft] = useState<AutopilotConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [syncingCloud, setSyncingCloud] = useState(false);
  const [draftingAnn, setDraftingAnn] = useState(false);
  const [publishingAnn, setPublishingAnn] = useState(false);
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [annDraft, setAnnDraft] = useState<{ title: string; message: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/autopilot/status');
      const raw = await res.text();
      const parsed = parseSafeHttpJsonResponse<AutopilotStatusResponse>(
        raw,
        res.status,
        res.headers.get('content-type') || '',
      );
      if (!parsed.ok || !parsed.data?.config) {
        throw new Error(parsed.error || 'Autopilot backend status unavailable.');
      }
      setStatus(parsed.data);
      setDraft(parsed.data.config);
    } catch (err) {
      setErrorMsg(
        redactSensitiveText(
          err instanceof Error ? err.message : 'Could not load ChatGPT autopilot status.',
        ),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleSaveConfig = async (nextOverride?: Partial<AutopilotConfig>) => {
    if (!draft) return;
    const payload = { ...draft, ...(nextOverride || {}) };
    setSaving(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/autopilot/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const raw = await res.text();
      const parsed = parseSafeHttpJsonResponse<{ ok?: boolean; config?: AutopilotConfig; error?: string }>(
        raw,
        res.status,
        res.headers.get('content-type') || '',
      );
      if (!parsed.ok || !parsed.data?.config) {
        throw new Error(parsed.error || 'Could not save autopilot settings.');
      }
      setDraft(parsed.data.config);
      setStatus((prev) => (prev ? { ...prev, config: parsed.data!.config! } : prev));
      setNotice(
        gu
          ? '✅ ChatGPT ઓટો-પાયલટ સેટિંગ્સ સેવ થઈ ગયા!'
          : '✅ ChatGPT Auto-Pilot settings saved!',
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Save failed.'));
    } finally {
      setSaving(false);
    }
  };

  const handleRunNow = async (overrideProvider?: AutopilotProvider) => {
    setRunning(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      // Save current config first so the run honors latest depth/count/instructions
      if (draft) {
        await fetch('/api/admin/autopilot/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(draft),
        }).catch(() => {});
      }

      const res = await fetch('/api/admin/autopilot/run-now', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: overrideProvider ?? draft?.provider ?? 'openai' }),
      });
      const raw = await res.text();
      const parsed = parseSafeHttpJsonResponse<{
        ok?: boolean;
        todayIst?: string;
        generatedCount?: number;
        providerUsed?: string;
        modelUsed?: string;
        articles?: Article[];
        config?: AutopilotConfig;
        error?: string;
      }>(raw, res.status, res.headers.get('content-type') || '');

      if (!parsed.ok || !parsed.data?.ok) {
        throw new Error(parsed.error || 'ChatGPT generation failed.');
      }

      const allArts = Array.isArray(parsed.data.articles) ? parsed.data.articles : [];
      const dateIst = parsed.data.todayIst || status?.digestMeta.todayIst || '';
      const todayArts = allArts.filter((a) => a.date === dateIst);
      setLatestArticles(todayArts.slice(0, 6));
      if (parsed.data.config) setDraft(parsed.data.config);
      onDigestUpdated?.(allArts, dateIst);

      // Sync freshly generated batch to Firestore permanent archive right away
      if (adminUid && todayArts.length > 0 && dateIst) {
        try {
          await syncDailyDigestToCloud(adminUid, dateIst, todayArts);
        } catch {
          // Non-fatal if offline/quota
        }
      }

      await loadStatus();
      setNotice(
        gu
          ? `✅ ${parsed.data.providerUsed === 'openai' ? 'ChatGPT' : 'AI'} દ્વારા ${parsed.data.generatedCount ?? todayArts.length} વિગતવાર કરંટ અફેર્સ આર્ટિકલ્સ તૈયાર કરીને લાઈવ કરી દીધા છે!`
          : `✅ Generated & published ${parsed.data.generatedCount ?? todayArts.length} detailed articles via ${parsed.data.providerUsed} (${parsed.data.modelUsed})!`,
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Run failed.'));
      await loadStatus();
    } finally {
      setRunning(false);
    }
  };

  const handleSyncToCloud = async () => {
    const todayIst = status?.digestMeta.todayIst || '';
    if (!adminUid || !todayIst) return;
    setSyncingCloud(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const digestRes = await fetch('/api/digest/auto');
      const digestRaw = await digestRes.text();
      const parsed = parseSafeHttpJsonResponse<{ articles?: Article[] }>(
        digestRaw,
        digestRes.status,
        digestRes.headers.get('content-type') || '',
      );
      const batch = (parsed.data?.articles || []).filter((a) => a.date === todayIst);
      if (batch.length === 0) {
        throw new Error(
          gu
            ? 'આજના કોઈ નવા ઓટો આર્ટિકલ્સ મળ્યા નથી. પહેલા ChatGPT રન કરો.'
            : 'No articles found for today yet. Run ChatGPT first.',
        );
      }
      await syncDailyDigestToCloud(adminUid, todayIst, batch);
      setLatestArticles(batch);
      setNotice(
        gu
          ? `✅ ${batch.length} આર્ટિકલ્સ Firestore ક્લાઉડ આર્કાઈવમાં સેવ થઈ ગયા!`
          : `✅ Synced ${batch.length} articles to Firestore cloud archive!`,
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Cloud sync failed.'));
    } finally {
      setSyncingCloud(false);
    }
  };

  const handleDraftAnnouncement = async () => {
    setDraftingAnn(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/autopilot/generate-announcement', {
        method: 'POST',
      });
      const raw = await res.text();
      const parsed = parseSafeHttpJsonResponse<{ title?: string; message?: string; error?: string }>(
        raw,
        res.status,
        res.headers.get('content-type') || '',
      );
      if (!parsed.ok || !parsed.data?.title || !parsed.data?.message) {
        throw new Error(parsed.error || 'Could not draft announcement.');
      }
      setAnnDraft({ title: parsed.data.title, message: parsed.data.message });
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Draft failed.'));
    } finally {
      setDraftingAnn(false);
    }
  };

  const handlePublishDraftAnnouncement = async () => {
    if (!annDraft?.title.trim() || !annDraft?.message.trim()) return;
    setPublishingAnn(true);
    setErrorMsg(null);
    try {
      const payload: Omit<AdminAnnouncement, 'id'> = {
        title: annDraft.title.trim(),
        message: annDraft.message.trim(),
        kind: 'update',
        active: true,
        accessTier: draft?.defaultAccessTier ?? 'both',
      };
      await createAnnouncement(payload);
      setAnnDraft(null);
      await onAnnouncementCreated?.();
      setNotice(
        gu
          ? '✅ ChatGPT દ્વારા બનાવેલ નોટિફિકેશન બધા વિદ્યાર્થીઓ માટે લાઈવ થઈ ગયું!'
          : '✅ Notification published live to website & mobile alerts!',
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Publish failed.'));
    } finally {
      setPublishingAnn(false);
    }
  };

  const toggleTopic = (topicId: string) => {
    if (!draft) return;
    const exists = draft.focusTopics.includes(topicId);
    const next = exists
      ? draft.focusTopics.filter((id) => id !== topicId)
      : [...draft.focusTopics, topicId];
    if (next.length === 0) return;
    setDraft({ ...draft, focusTopics: next });
  };

  if (loading && !draft) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-8 flex items-center justify-center gap-2 text-xs text-slate-600">
        <Loader2 className="w-4 h-4 animate-spin text-[#0F766E]" />
        <span>{gu ? 'ChatGPT ઓટો-પાયલટ લોડ થઈ રહ્યું છે...' : 'Loading ChatGPT Auto-Pilot...'}</span>
      </div>
    );
  }

  if (!draft || !status) {
    return (
      <div className="bg-white rounded-2xl border border-rose-200 p-5 space-y-3 text-xs">
        <div className="flex items-start gap-2 text-rose-800 font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {errorMsg ||
              (gu
                ? 'આ સ્ટેટિક હોસ્ટિંગ પર બેકએન્ડ ઓટો-પાયલટ API ઉપલબ્ધ નથી. AI Studio સર્વર URL પરથી ચલાવો.'
                : 'Backend Auto-Pilot API is unavailable on this static host.')}
          </span>
        </div>
        <button
          type="button"
          onClick={() => void loadStatus()}
          className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer inline-flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{gu ? 'ફરી પ્રયાસ કરો' : 'Retry'}</span>
        </button>
      </div>
    );
  }

  const openAiReady = status.serverAi.openai.configured;
  const geminiReady = status.serverAi.gemini.configured;

  return (
    <div className="space-y-4 text-xs">
      {/* Status Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#0F4C46] text-white rounded-2xl p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6 text-teal-300" />
            </div>
            <div>
              <h3 className="text-base font-extrabold">
                {gu
                  ? 'ChatGPT ઓટો-પાયલટ — વેબસાઈટ કન્ટ્રોલ સેન્ટર'
                  : 'ChatGPT Auto-Pilot — Automatic Website Control'}
              </h3>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                {gu
                  ? 'ChatGPT દરરોજ નક્કી કરેલા સમયે વિગતવાર ગુજરાતી + અંગ્રેજી કરંટ અફેર્સ, MCQs અને એક્ઝામ પોઈન્ટ્સ આપમેળે બનાવીને વેબસાઈટ પર અપડેટ કરશે.'
                  : 'Automatically generates in-detail bilingual current affairs, key facts, exam points, and MCQs on schedule and publishes straight to your portal.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveConfig({ enabled: !draft.enabled })}
            className={`px-4 py-2 rounded-full font-extrabold text-xs cursor-pointer transition-colors shrink-0 ${
              draft.enabled
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/25'
            }`}
          >
            {draft.enabled
              ? gu
                ? 'AUTO: ચાલુ (ON)'
                : 'AUTO: ON'
              : gu
                ? 'AUTO: બંધ (OFF)'
                : 'AUTO: OFF'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">
              ChatGPT / OpenAI
            </p>
            <p className="font-extrabold mt-0.5 flex items-center gap-1.5">
              {openAiReady ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Connected ({status.serverAi.openai.model})</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-amber-300" />
                  <span className="text-amber-200">
                    {gu ? 'OPENAI_API_KEY બાકી' : 'Key Missing in Secrets'}
                  </span>
                </>
              )}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">
              Gemini Backup
            </p>
            <p className="font-extrabold mt-0.5 flex items-center gap-1.5">
              {geminiReady ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ready ({status.serverAi.gemini.model})</span>
                </>
              ) : (
                <span className="text-slate-300">{gu ? 'સેટ નથી' : 'Not configured'}</span>
              )}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">
              {gu ? `આજના આર્ટિકલ્સ (${status.digestMeta.todayIst})` : `Today (${status.digestMeta.todayIst})`}
            </p>
            <p className="font-extrabold mt-0.5">
              {status.digestMeta.todayCount} {gu ? 'તૈયાર' : 'live'} · {status.digestMeta.articleCount}{' '}
              {gu ? 'કુલ આર્કાઈવ' : 'total'}
            </p>
          </div>
        </div>

        {!openAiReady && (
          <div className="rounded-xl bg-amber-400/15 border border-amber-300/40 px-3.5 py-2.5 text-[11px] text-amber-100 leading-relaxed">
            {gu
              ? 'સુરક્ષા માટે API key સીધી વેબસાઈટમાં નથી મુકવામાં આવતી. ChatGPT ઓટોમેશન ચાલુ કરવા AI Studio → Settings → Secrets માં OPENAI_API_KEY (અને મરજીયાત OPENAI_MODEL, દા.ત. gpt-4o-mini અથવા gpt-4o) ઉમેરો.'
              : 'For security, API keys stay server-side only. Add OPENAI_API_KEY (and optional OPENAI_MODEL such as gpt-4o-mini or gpt-4o) in Settings → Secrets to activate ChatGPT autopilot.'}
          </div>
        )}
      </div>

      {notice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
          {notice}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
          {errorMsg}
        </div>
      )}

      {/* One-Click Actions */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          disabled={running}
          onClick={() => void handleRunNow()}
          className="px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          <span>
            {running
              ? gu
                ? 'ChatGPT આર્ટિકલ્સ લખી રહ્યું છે...'
                : 'ChatGPT Generating Detailed Articles...'
              : gu
                ? 'હમણાં જ ChatGPT રન કરો (આજનું કરંટ અફેર્સ)'
                : 'Run ChatGPT Now (Generate Today)'}
          </span>
        </button>

        <button
          type="button"
          disabled={syncingCloud}
          onClick={() => void handleSyncToCloud()}
          className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          {syncingCloud ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <CloudUpload className="w-3.5 h-3.5" />
          )}
          <span>{gu ? 'Cloud Archive માં સેવ કરો' : 'Sync to Firestore Cloud'}</span>
        </button>

        <button
          type="button"
          disabled={draftingAnn}
          onClick={() => void handleDraftAnnouncement()}
          className="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          {draftingAnn ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Megaphone className="w-3.5 h-3.5" />
          )}
          <span>
            {gu ? 'આજના સમાચારનું નોટિફિકેશન બનાવો' : 'Draft Today Notification'}
          </span>
        </button>
      </div>

      {/* Auto-Drafted Student Notification Preview */}
      {annDraft && (
        <div className="bg-amber-50/60 rounded-2xl border border-amber-200 p-4 space-y-2.5">
          <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span>
              {gu ? 'ChatGPT નોટિફિકેશન ડ્રાફ્ટ (એક ક્લિકમાં લાઈવ કરો)' : 'AI Notification Draft'}
            </span>
          </div>
          <input
            type="text"
            value={annDraft.title}
            onChange={(e) => setAnnDraft({ ...annDraft, title: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
          />
          <textarea
            rows={2}
            value={annDraft.message}
            onChange={(e) => setAnnDraft({ ...annDraft, message: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={publishingAnn}
              onClick={() => void handlePublishDraftAnnouncement()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              {publishingAnn ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Megaphone className="w-3.5 h-3.5" />
              )}
              <span>{gu ? 'વિદ્યાર્થીઓને મોકલો (Live)' : 'Publish Live Alert'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnDraft(null)}
              className="px-3 py-2 rounded-xl bg-white border border-stone-300 text-slate-700 font-bold cursor-pointer"
            >
              {gu ? 'રદ કરો' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Configuration Form */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
        <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-[#0F766E]" />
          <span>{gu ? 'ઓટોમેશન નિયમો અને વિગત સ્તર' : 'Autopilot Rules & Detail Depth'}</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="space-y-1">
            <span className="font-bold text-slate-700">
              {gu ? 'AI એન્જિન' : 'AI Provider'}
            </span>
            <select
              value={draft.provider}
              onChange={(e) => setDraft({ ...draft, provider: e.target.value as AutopilotProvider })}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
            >
              <option value="openai">ChatGPT (OpenAI Only)</option>
              <option value="auto">Auto (ChatGPT → Gemini Backup)</option>
              <option value="gemini">Gemini Only</option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-bold text-slate-700">
              {gu ? 'રોજના કેટલા આર્ટિકલ' : 'Articles Per Day'}
            </span>
            <select
              value={draft.articlesPerDay}
              onChange={(e) => setDraft({ ...draft, articlesPerDay: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {gu ? 'આર્ટિકલ્સ / દિવસ' : 'Articles / Day'}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-bold text-slate-700">
              {gu ? 'વિગતનું સ્તર (Depth)' : 'Detail Depth'}
            </span>
            <select
              value={draft.detailLevel}
              onChange={(e) =>
                setDraft({ ...draft, detailLevel: e.target.value as AutopilotDetailLevel })
              }
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
            >
              <option value="standard">
                {gu ? 'Standard (ટૂંકું • 2 MCQs)' : 'Standard (Brief • 2 MCQs)'}
              </option>
              <option value="detailed">
                {gu ? 'Detailed (વિગતવાર • 3 MCQs)' : 'Detailed (Rich • 3 MCQs)'}
              </option>
              <option value="comprehensive">
                {gu ? 'Comprehensive (ખૂબ ઊંડાણપૂર્વક • 4 MCQs)' : 'Comprehensive (Deep • 4 MCQs)'}
              </option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-bold text-slate-700">
              {gu ? 'રોજનો સમય (IST)' : 'Daily Schedule (IST)'}
            </span>
            <input
              type="time"
              value={draft.scheduleTimeIst}
              onChange={(e) => setDraft({ ...draft, scheduleTimeIst: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
            />
          </label>
        </div>

        <label className="block space-y-1 max-w-sm">
          <span className="font-bold text-slate-700">
            {gu ? 'ડિફોલ્ટ એક્સેસ (કોને દેખાય)' : 'Default Visibility Tier'}
          </span>
          <select
            value={draft.defaultAccessTier}
            onChange={(e) =>
              setDraft({ ...draft, defaultAccessTier: normalizeAccessTier(e.target.value) })
            }
            className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
          >
            {ACCESS_TIER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {gu ? opt.labelGu : opt.labelEn}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5">
          <span className="font-bold text-slate-700 block">
            {gu ? 'ફોકસ વિષયો (જેના પર ChatGPT વધારે લખશે)' : 'Focus Topics'}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((t) => {
              const active = draft.focusTopics.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTopic(t.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-[#FAF8F4] text-slate-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {t.name[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block space-y-1">
          <span className="font-bold text-slate-700">
            {gu
              ? 'ChatGPT માટે ખાસ સૂચના (Editorial Instructions)'
              : 'Custom Instructions for ChatGPT'}
          </span>
          <textarea
            rows={3}
            maxLength={1200}
            value={draft.customInstructions}
            onChange={(e) => setDraft({ ...draft, customInstructions: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white leading-relaxed"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveConfig()}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{gu ? 'સેટિંગ્સ સેવ કરો' : 'Save Autopilot Settings'}</span>
          </button>
        </div>
      </div>

      {/* Freshly Generated Preview */}
      {latestArticles.length > 0 && (
        <div className="bg-teal-50/40 rounded-2xl border border-teal-200 p-4 space-y-2.5">
          <h4 className="font-extrabold text-[#0F766E]">
            {gu
              ? `નવા તૈયાર થયેલા આર્ટિકલ્સ (${latestArticles.length})`
              : `Latest Generated Articles (${latestArticles.length})`}
          </h4>
          <div className="space-y-2">
            {latestArticles.map((art) => (
              <div
                key={art.id}
                className="rounded-xl bg-white border border-teal-100 p-3 space-y-1"
              >
                <p className="font-extrabold text-slate-900">
                  {art.title[lang] || art.title.gu || art.title.en}
                </p>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  {art.inShort[lang] || art.inShort.gu || art.inShort.en}
                </p>
                <p className="text-[10px] font-bold text-[#0F766E]">
                  {art.date} · {art.keyFacts.length} Facts · {art.story.length} Sections ·{' '}
                  {art.examPoints.length} Exam Pts · {art.mcqs.length} MCQs
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Run History */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="font-extrabold text-slate-900">
            {gu ? 'તાજેતરનો ઓટો-રન ઇતિહાસ' : 'Recent Autopilot Run History'}
          </h4>
          <button
            type="button"
            onClick={() => void loadStatus()}
            className="text-[11px] font-bold text-[#0F766E] hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{gu ? 'રીફ્રેશ' : 'Refresh'}</span>
          </button>
        </div>

        {draft.runHistory.length === 0 ? (
          <p className="text-slate-500 py-3 text-center">
            {gu ? 'હજી સુધી કોઈ ઓટો-રન નોંધાયો નથી.' : 'No autopilot runs recorded yet.'}
          </p>
        ) : (
          <div className="divide-y divide-stone-100 max-h-60 overflow-y-auto">
            {draft.runHistory.map((log) => (
              <div key={log.id} className="py-2 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                        log.status === 'success'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {log.status}
                    </span>
                    <span className="font-bold text-slate-800">
                      {log.provider} ({log.model})
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {log.trigger} · {log.detailLevel}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{log.message}</p>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0">
                  {formatTime(log.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
