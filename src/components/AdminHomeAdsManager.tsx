import {
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
  Megaphone,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { EXAMS } from '../data/catalog';
import { deleteHomePromoAd, loadHomePromoAds, saveHomePromoAd } from '../firebase';
import type { AccessTier, HomePromoAd, Language } from '../types/portal';
import { normalizeAttachmentUrl } from '../utils/attachmentUtils';
import { ACCESS_TIER_OPTIONS, normalizeAccessTier } from '../utils/entitlementUtils';

interface AdminHomeAdsManagerProps {
  lang: Language;
  onAdsUpdated?: () => void;
}

const EMPTY_AD = {
  titleGu: '',
  titleEn: '',
  bodyGu: '',
  bodyEn: '',
  imageUrl: '',
  linkUrl: '',
  ctaLabelGu: 'વધુ જુઓ',
  ctaLabelEn: 'Open Now',
  badgeText: 'NEW',
  targetExamId: 'ALL',
  sortOrder: 0,
  active: true,
  accessTier: 'both' as AccessTier,
};

export function AdminHomeAdsManager({ lang, onAdsUpdated }: AdminHomeAdsManagerProps) {
  const [ads, setAds] = useState<HomePromoAd[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState(EMPTY_AD);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const list = await loadHomePromoAds(false);
      setAds(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load promo cards.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const resetForm = () => {
    setEditingId(null);
    setDraft(EMPTY_AD);
  };

  const handleSave = async () => {
    if (!draft.titleGu.trim() && !draft.titleEn.trim()) {
      setErrorMsg(lang === 'gu' ? 'કૃપા કરીને જાહેરાતનું શીર્ષક લખો.' : 'Please enter a title.');
      return;
    }
    const safeImg = draft.imageUrl.trim() ? normalizeAttachmentUrl(draft.imageUrl) : '';
    const safeLink = draft.linkUrl.trim() ? normalizeAttachmentUrl(draft.linkUrl) : '';
    if (draft.imageUrl.trim() && !safeImg) {
      setErrorMsg(lang === 'gu' ? 'યોગ્ય https:// Image URL નાખો.' : 'Please enter a valid https:// Image URL.');
      return;
    }
    if (draft.linkUrl.trim() && !safeLink) {
      setErrorMsg(lang === 'gu' ? 'યોગ્ય https:// Link URL નાખો.' : 'Please enter a valid https:// Link URL.');
      return;
    }

    setSaving(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      await saveHomePromoAd(
        {
          titleGu: draft.titleGu.trim() || draft.titleEn.trim(),
          titleEn: draft.titleEn.trim() || draft.titleGu.trim(),
          bodyGu: draft.bodyGu.trim(),
          bodyEn: draft.bodyEn.trim(),
          imageUrl: safeImg,
          linkUrl: safeLink,
          ctaLabelGu: draft.ctaLabelGu.trim() || 'વધુ જુઓ',
          ctaLabelEn: draft.ctaLabelEn.trim() || 'Open Now',
          badgeText: draft.badgeText.trim(),
          targetExamId: draft.targetExamId || 'ALL',
          sortOrder: Number(draft.sortOrder) || 0,
          active: draft.active,
          accessTier: draft.accessTier,
        },
        editingId ?? undefined,
      );
      resetForm();
      await refresh();
      onAdsUpdated?.();
      setNotice(
        lang === 'gu'
          ? '✅ હોમ પેજ જાહેરાત / પ્રોમો કાર્ડ સેવ થઈ ગયું!'
          : '✅ Home promo card saved live!',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save promo card.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (ad: HomePromoAd) => {
    setErrorMsg(null);
    try {
      await saveHomePromoAd(
        {
          titleGu: ad.titleGu,
          titleEn: ad.titleEn,
          bodyGu: ad.bodyGu,
          bodyEn: ad.bodyEn,
          imageUrl: ad.imageUrl,
          linkUrl: ad.linkUrl,
          ctaLabelGu: ad.ctaLabelGu,
          ctaLabelEn: ad.ctaLabelEn,
          badgeText: ad.badgeText,
          targetExamId: ad.targetExamId,
          sortOrder: ad.sortOrder,
          active: !ad.active,
          accessTier: ad.accessTier ?? 'both',
        },
        ad.id,
      );
      await refresh();
      onAdsUpdated?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update visibility.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(lang === 'gu' ? 'શું આ જાહેરાત કાર્ડ ડિલીટ કરવું છે?' : 'Delete this promo card?')) {
      return;
    }
    try {
      await deleteHomePromoAd(id);
      if (editingId === id) resetForm();
      await refresh();
      onAdsUpdated?.();
      setNotice(lang === 'gu' ? 'જાહેરાત કાર્ડ દૂર કરવામાં આવ્યું.' : 'Promo card deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete promo card.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#0F766E]" />
              <span>
                {lang === 'gu'
                  ? 'હોમ પેજ જાહેરાત અને પ્રોમો કાર્ડ્સ (પ્લાન સિવાયની અલગ જગ્યા)'
                  : 'Home Page Promo & Ad Cards (Separate from Paid Plans)'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {lang === 'gu'
                ? 'અહીંથી ઇમેજ, લખાણ, લિંક, બટન અને પસંદ કરેલ પરીક્ષા ટેગ સાથે હોમ પેજ પર જાહેરાત કે અપડેટ મૂકો.'
                : 'Publish custom image, text, CTA link, and exam-targeted announcements directly on the Home feed.'}
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-bold text-slate-700 cursor-pointer"
            >
              {lang === 'gu' ? 'નવું કાર્ડ બનાવો' : 'New Card'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-bold text-slate-700">{lang === 'gu' ? 'શીર્ષક (ગુજરાતી) *' : 'Title (Gujarati) *'}</span>
            <input
              type="text"
              value={draft.titleGu}
              onChange={(e) => setDraft({ ...draft, titleGu: e.target.value })}
              placeholder="દા.ત. નવી GSSSB CCE મોક ટેસ્ટ બેચ શરૂ"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-slate-700">{lang === 'gu' ? 'શીર્ષક (English)' : 'Title (English)'}</span>
            <input
              type="text"
              value={draft.titleEn}
              onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
              placeholder="e.g. New GSSSB CCE Mock Test Series Live"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-slate-700">{lang === 'gu' ? 'ટૂંકું લખાણ (ગુજરાતી)' : 'Description (Gujarati)'}</span>
            <textarea
              rows={2}
              value={draft.bodyGu}
              onChange={(e) => setDraft({ ...draft, bodyGu: e.target.value })}
              placeholder="વિદ્યાર્થીઓને બતાવવાની માહિતી..."
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-slate-700">{lang === 'gu' ? 'ટૂંકું લખાણ (English)' : 'Description (English)'}</span>
            <textarea
              rows={2}
              value={draft.bodyEn}
              onChange={(e) => setDraft({ ...draft, bodyEn: e.target.value })}
              placeholder="Short promo message..."
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-slate-700 inline-flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-[#0F766E]" />
              {lang === 'gu' ? 'ઇમેજ લિંક (Image URL — વૈકલ્પિક)' : 'Image URL (optional)'}
            </span>
            <input
              type="url"
              value={draft.imageUrl}
              onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
              placeholder="https://example.com/banner.jpg"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-slate-700 inline-flex items-center gap-1">
              <ExternalLink className="w-3.5 h-3.5 text-[#0F766E]" />
              {lang === 'gu' ? 'ક્લિક કરવાથી ખુલતી લિંક (Link URL — વૈકલ્પિક)' : 'Target Link URL (optional)'}
            </span>
            <input
              type="url"
              value={draft.linkUrl}
              onChange={(e) => setDraft({ ...draft, linkUrl: e.target.value })}
              placeholder="https://bharatgyanpathclasses.com/..."
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'બટન લખાણ (GU)' : 'CTA Label (GU)'}</span>
              <input
                type="text"
                value={draft.ctaLabelGu}
                onChange={(e) => setDraft({ ...draft, ctaLabelGu: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'બટન લખાણ (EN)' : 'CTA Label (EN)'}</span>
              <input
                type="text"
                value={draft.ctaLabelEn}
                onChange={(e) => setDraft({ ...draft, ctaLabelEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'લેબલ / ટેગ' : 'Badge'}</span>
              <input
                type="text"
                value={draft.badgeText}
                onChange={(e) => setDraft({ ...draft, badgeText: e.target.value })}
                placeholder="NEW / FREE"
                className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'પરીક્ષા' : 'Exam'}</span>
              <select
                value={draft.targetExamId}
                onChange={(e) => setDraft({ ...draft, targetExamId: e.target.value })}
                className="w-full px-2 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              >
                <option value="ALL">{lang === 'gu' ? 'Not Selected / બધી' : 'Not Selected / All'}</option>
                {EXAMS.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.shortLabel}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'કોને બતાવવું?' : 'Visibility'}</span>
              <select
                aria-label="Promo card visibility"
                value={draft.accessTier}
                onChange={(e) => setDraft({ ...draft, accessTier: normalizeAccessTier(e.target.value) })}
                className="w-full px-2 py-2 rounded-lg border border-stone-300 bg-white font-bold"
              >
                {ACCESS_TIER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'gu' ? opt.labelGu : opt.labelEn}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'ક્રમ' : 'Order'}</span>
              <input
                type="number"
                min={0}
                max={999}
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) || 0 })}
                className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
              className="rounded border-stone-300"
            />
            <span>{lang === 'gu' ? 'હોમ પેજ પર તરત લાઇવ બતાવો' : 'Show live on Home feed'}</span>
          </label>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            <span>
              {editingId
                ? lang === 'gu'
                  ? 'ફેરફાર સેવ કરો'
                  : 'Update Card'
                : lang === 'gu'
                  ? 'જાહેરાત કાર્ડ ઉમેરો'
                  : 'Publish Promo Card'}
            </span>
          </button>
        </div>

        {notice && <p className="text-xs font-bold text-emerald-700">{notice}</p>}
        {errorMsg && <p className="text-xs font-bold text-rose-700">{errorMsg}</p>}
      </div>

      {/* Existing Cards */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {lang === 'gu' ? `ઉમેરેલ જાહેરાત કાર્ડ્સ (${ads.length})` : `Saved Promo Cards (${ads.length})`}
        </h4>
        {loading ? (
          <p className="text-xs text-slate-500 py-4 text-center">{lang === 'gu' ? 'લોડ થઈ રહ્યું છે...' : 'Loading...'}</p>
        ) : ads.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            {lang === 'gu' ? 'હજી કોઈ જાહેરાત કાર્ડ ઉમેરાયું નથી.' : 'No custom promo cards published yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ads.map((ad) => (
              <div
                key={ad.id}
                className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-3.5 flex gap-3 items-start"
              >
                {ad.imageUrl && (
                  <img
                    src={ad.imageUrl}
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0 bg-white"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-extrabold text-slate-900 truncate">{lang === 'gu' ? ad.titleGu : ad.titleEn}</p>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-50 border border-teal-200 text-[#0F766E]">
                        {(() => {
                          const tier = ad.accessTier ?? 'both';
                          const opt = ACCESS_TIER_OPTIONS.find((o) => o.value === tier);
                          return opt ? (lang === 'gu' ? opt.labelGu : opt.labelEn) : tier;
                        })()}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          ad.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {ad.active ? (lang === 'gu' ? 'લાઇવ' : 'Live') : lang === 'gu' ? 'બંધ' : 'Hidden'}
                      </span>
                    </div>
                  </div>
                  {(ad.bodyGu || ad.bodyEn) && (
                    <p className="text-[11px] text-slate-600 line-clamp-2">{lang === 'gu' ? ad.bodyGu : ad.bodyEn}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(ad.id);
                        setDraft({
                          titleGu: ad.titleGu,
                          titleEn: ad.titleEn,
                          bodyGu: ad.bodyGu,
                          bodyEn: ad.bodyEn,
                          imageUrl: ad.imageUrl,
                          linkUrl: ad.linkUrl,
                          ctaLabelGu: ad.ctaLabelGu,
                          ctaLabelEn: ad.ctaLabelEn,
                          badgeText: ad.badgeText,
                          targetExamId: ad.targetExamId,
                          sortOrder: ad.sortOrder,
                          active: ad.active,
                          accessTier: normalizeAccessTier(ad.accessTier ?? 'both'),
                        });
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-stone-300 font-bold text-slate-700 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>{lang === 'gu' ? 'એડિટ' : 'Edit'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggle(ad)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-stone-300 font-bold text-slate-700 cursor-pointer"
                    >
                      {ad.active ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{ad.active ? (lang === 'gu' ? 'છુપાવો' : 'Hide') : lang === 'gu' ? 'બતાવો' : 'Show'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(ad.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-rose-50 border border-rose-200 font-bold text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{lang === 'gu' ? 'ડિલીટ' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
