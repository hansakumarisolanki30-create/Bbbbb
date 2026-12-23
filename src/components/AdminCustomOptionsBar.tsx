import { ChevronDown, ChevronUp, Loader2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TOPICS } from '../data/catalog';
import { BOARD_SUBJECTS } from '../data/gshsebCatalog';
import type { CustomDropdownOption, Language, StudioDropdownOptions } from '../types/portal';
import { MAX_CUSTOM_OPTIONS_PER_LIST, slugifyOptionId } from '../utils/attachmentUtils';
import { DEFAULT_MAIN_FOLDERS, DEFAULT_STUDY_MODES } from '../utils/entitlementUtils';

interface AdminCustomOptionsBarProps {
  lang: Language;
  options: StudioDropdownOptions;
  onSaveOptions: (next: StudioDropdownOptions) => Promise<void>;
}

type TargetList = 'main_folder' | 'study_mode' | 'topic' | 'subject' | 'attachment_type';

interface DisplayedItem {
  id: string;
  label: string;
  isDefault: boolean;
}

export function AdminCustomOptionsBar({
  lang,
  options,
  onSaveOptions,
}: AdminCustomOptionsBarProps) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<TargetList>('study_mode');
  const [labelGu, setLabelGu] = useState('');
  const [labelEn, setLabelEn] = useState('');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const totalCustom =
    options.customTopics.length +
    options.customSubjects.length +
    options.customAttachmentTypes.length +
    options.customStudyModes.length +
    (options.customMainFolders?.length ?? 0);

  const listKey: 'customTopics' | 'customSubjects' | 'customStudyModes' | 'customAttachmentTypes' | 'customMainFolders' =
    target === 'main_folder'
      ? 'customMainFolders'
      : target === 'topic'
        ? 'customTopics'
        : target === 'subject'
          ? 'customSubjects'
          : target === 'study_mode'
            ? 'customStudyModes'
            : 'customAttachmentTypes';

  const deletedKey: 'deletedMainFolderIds' | 'deletedTopicIds' | 'deletedSubjectIds' | 'deletedStudyModeIds' | null =
    target === 'main_folder'
      ? 'deletedMainFolderIds'
      : target === 'topic'
        ? 'deletedTopicIds'
        : target === 'subject'
          ? 'deletedSubjectIds'
          : target === 'study_mode'
            ? 'deletedStudyModeIds'
            : null;

  const hiddenDefaultCount = useMemo(() => {
    if (!deletedKey) return 0;
    return (options[deletedKey] ?? []).length;
  }, [options, deletedKey]);

  const activeDisplayedItems = useMemo<DisplayedItem[]>(() => {
    const out: DisplayedItem[] = [];
    if (target === 'topic') {
      const deleted = new Set(options.deletedTopicIds ?? []);
      for (const t of TOPICS) {
        if (!deleted.has(t.id)) {
          out.push({ id: t.id, label: t.name[lang], isDefault: true });
        }
      }
      for (const c of options.customTopics) {
        out.push({ id: c.id, label: c.name[lang], isDefault: false });
      }
    } else if (target === 'subject') {
      const deleted = new Set(options.deletedSubjectIds ?? []);
      for (const s of BOARD_SUBJECTS) {
        if (!deleted.has(s.id)) {
          out.push({ id: s.id, label: s.name[lang], isDefault: true });
        }
      }
      for (const c of options.customSubjects) {
        out.push({ id: c.id, label: c.name[lang], isDefault: false });
      }
    } else if (target === 'study_mode') {
      const deleted = new Set(options.deletedStudyModeIds ?? []);
      for (const m of DEFAULT_STUDY_MODES) {
        if (!deleted.has(m.id)) {
          out.push({ id: m.id, label: m.name[lang], isDefault: true });
        }
      }
      for (const c of options.customStudyModes) {
        out.push({ id: c.id, label: c.name[lang], isDefault: false });
      }
    } else if (target === 'main_folder') {
      const deleted = new Set(options.deletedMainFolderIds ?? []);
      for (const fld of DEFAULT_MAIN_FOLDERS) {
        if (!deleted.has(fld.id)) {
          out.push({ id: fld.id, label: fld.name[lang], isDefault: true });
        }
      }
      for (const c of options.customMainFolders ?? []) {
        out.push({ id: c.id, label: c.name[lang], isDefault: false });
      }
    } else {
      for (const c of options.customAttachmentTypes) {
        out.push({ id: c.id, label: c.name[lang], isDefault: false });
      }
    }
    return out;
  }, [target, options, lang]);

  const totalDeleted =
    (options.deletedTopicIds?.length ?? 0) +
    (options.deletedSubjectIds?.length ?? 0) +
    (options.deletedStudyModeIds?.length ?? 0) +
    (options.deletedMainFolderIds?.length ?? 0);

  const handleAdd = async () => {
    const gu = labelGu.trim();
    const en = labelEn.trim();
    if (!gu && !en) {
      setErr(
        lang === 'gu'
          ? 'કૃપા કરીને નવા ઓપ્શનનું નામ (ગુજરાતી અથવા અંગ્રેજી) લખો.'
          : 'Please enter a label in Gujarati or English.',
      );
      return;
    }
    const existingList = options[listKey] ?? [];
    if (existingList.length >= MAX_CUSTOM_OPTIONS_PER_LIST) {
      setErr(
        lang === 'gu'
          ? `વધુમાં વધુ ${MAX_CUSTOM_OPTIONS_PER_LIST} કસ્ટમ ઓપ્શન ઉમેરી શકાય છે.`
          : `Maximum ${MAX_CUSTOM_OPTIONS_PER_LIST} custom options allowed per list.`,
      );
      return;
    }
    const prefix =
      target === 'main_folder'
        ? 'fld'
        : target === 'topic'
          ? 'top'
          : target === 'subject'
            ? 'sub'
            : target === 'study_mode'
              ? 'mode'
              : 'att';
    const idBase = slugifyOptionId(en || gu, prefix);
    const uniqueId = existingList.some((it) => it.id === idBase)
      ? `${idBase}_${Date.now().toString(36).slice(-4)}`
      : idBase;

    const newOption: CustomDropdownOption = {
      id: uniqueId,
      name: { gu: gu || en, en: en || gu },
      category: target,
      accentColor: target === 'study_mode' ? '#D97706' : '#0F766E',
    };

    const next: StudioDropdownOptions = {
      ...options,
      [listKey]: [...existingList, newOption],
    };

    setSaving(true);
    setErr(null);
    setOkMsg(null);
    try {
      await onSaveOptions(next);
      setLabelGu('');
      setLabelEn('');
      setOkMsg(
        lang === 'gu'
          ? `✅ "${newOption.name.gu}" સ્ક્રોલ-ડાઉન લિસ્ટમાં ઉમેરાઈ ગયું!`
          : `✅ "${newOption.name.en}" added to dropdown list!`,
      );
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not save custom option.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (item: DisplayedItem) => {
    setSaving(true);
    setErr(null);
    setOkMsg(null);
    try {
      let next: StudioDropdownOptions;
      if (item.isDefault && deletedKey) {
        const currentDeleted = options[deletedKey] ?? [];
        next = {
          ...options,
          [deletedKey]: currentDeleted.includes(item.id)
            ? currentDeleted
            : [...currentDeleted, item.id],
        };
      } else {
        next = {
          ...options,
          [listKey]: (options[listKey] ?? []).filter((it) => it.id !== item.id),
        };
      }
      await onSaveOptions(next);
      setOkMsg(
        lang === 'gu'
          ? `🗑️ "${item.label}" લિસ્ટમાંથી દૂર કરવામાં આવ્યું.`
          : `🗑️ Removed "${item.label}" from dropdown.`,
      );
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not remove option.');
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreDefaults = async () => {
    if (!deletedKey) return;
    setSaving(true);
    setErr(null);
    setOkMsg(null);
    try {
      const next: StudioDropdownOptions = {
        ...options,
        [deletedKey]: [],
      };
      await onSaveOptions(next);
      setOkMsg(
        lang === 'gu'
          ? '✅ બધા ડિફોલ્ટ ઓપ્શન ફરી ચાલુ થઈ ગયા!'
          : '✅ Restored all hidden default options!',
      );
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not restore defaults.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs space-y-2.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 text-left font-bold text-[#0F766E] cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          <span>
            {lang === 'gu'
              ? `સ્ક્રોલ-ડાઉન ઓપ્શન મેનેજ કરો — નવા ઉમેરો અથવા કોઈ પણ ડિલીટ કરો (${totalCustom} કસ્ટમ${totalDeleted > 0 ? ` · ${totalDeleted} છુપાવેલ` : ''})`
              : `Manage Dropdown Options — Add New or Delete Any (${totalCustom} custom${totalDeleted > 0 ? ` · ${totalDeleted} hidden` : ''})`}
          </span>
        </span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {open && (
        <div className="pt-2 border-t border-stone-100 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr_1fr_auto] gap-2 items-end">
            <label className="space-y-1">
              <span className="text-[10px] font-bold text-slate-600">
                {lang === 'gu' ? 'કયું સ્ક્રોલ-ડાઉન લિસ્ટ?' : 'Target Dropdown'}
              </span>
              <select
                aria-label="Custom option target list"
                value={target}
                onChange={(e) => {
                  setTarget(e.target.value as TargetList);
                  setErr(null);
                  setOkMsg(null);
                }}
                className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold"
              >
                <option value="main_folder">
                  {lang === 'gu' ? 'મુખ્ય ફોલ્ડર (CA / 6–12 / Competitive / નવું)' : 'Main Website Folders'}
                </option>
                <option value="study_mode">
                  {lang === 'gu' ? 'સ્ટડી / રિવિઝન મોડ (Fast-Track વગેરે)' : 'Study / Revision Modes'}
                </option>
                <option value="topic">
                  {lang === 'gu' ? 'કરંટ અફેર્સ વિષય (Topics)' : 'Current Affairs Topics'}
                </option>
                <option value="subject">
                  {lang === 'gu' ? 'GCERT 6–12 વિષય (Subjects)' : 'GCERT 6–12 Subjects'}
                </option>
                <option value="attachment_type">
                  {lang === 'gu' ? 'ફાઇલ પ્રકાર (PDF/PPT/Other)' : 'Attachment Types'}
                </option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold text-slate-600">
                {lang === 'gu' ? 'ગુજરાતી નામ' : 'Gujarati Label'}
              </span>
              <input
                type="text"
                value={labelGu}
                onChange={(e) => setLabelGu(e.target.value)}
                placeholder={
                  target === 'study_mode'
                    ? lang === 'gu'
                      ? 'દા.ત. ફાસ્ટ-ટ્રેક રિવિઝન મોડ'
                      : 'e.g. ફાસ્ટ-ટ્રેક રિવિઝન'
                    : lang === 'gu'
                      ? 'દા.ત. ગુજરાતી સાહિત્ય / ક્વિઝ PDF'
                      : 'e.g. ગુજરાતી સાહિત્ય'
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold text-slate-600">
                {lang === 'gu' ? 'અંગ્રેજી નામ (વૈકલ્પિક)' : 'English Label (Optional)'}
              </span>
              <input
                type="text"
                value={labelEn}
                onChange={(e) => setLabelEn(e.target.value)}
                placeholder={
                  target === 'study_mode'
                    ? 'e.g. Fast-Track Revision Mode'
                    : 'e.g. Literature / Quiz PDF'
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
              />
            </label>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleAdd()}
              className="px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold inline-flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 h-[34px]"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{lang === 'gu' ? 'ઉમેરો' : 'Add'}</span>
            </button>
          </div>

          {err && <p className="text-[11px] font-semibold text-rose-700">{err}</p>}
          {okMsg && <p className="text-[11px] font-semibold text-emerald-700">{okMsg}</p>}

          {/* Active options (BOTH defaults and custom — all deletable) */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {lang === 'gu'
                  ? `હાલના ઓપ્શન (${activeDisplayedItems.length}) — જે દૂર કરવા હોય તે 🗑️ થી ડિલીટ કરો:`
                  : `Active Options (${activeDisplayedItems.length}) — click trash to remove any:`}
              </p>
              {hiddenDefaultCount > 0 && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleRestoreDefaults()}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0F766E] hover:underline cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>
                    {lang === 'gu'
                      ? `છુપાવેલ ${hiddenDefaultCount} ડિફોલ્ટ પાછા લાવો`
                      : `Restore ${hiddenDefaultCount} hidden defaults`}
                  </span>
                </button>
              )}
            </div>

            {activeDisplayedItems.length === 0 ? (
              <p className="text-[11px] text-slate-400 italic py-1">
                {lang === 'gu' ? 'આ લિસ્ટમાં હાલ કોઈ ઓપ્શન નથી.' : 'No options currently in this list.'}
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5 pt-0.5 max-h-48 overflow-y-auto">
                {activeDisplayedItems.map((it) => (
                  <span
                    key={`${it.isDefault ? 'd' : 'c'}_${it.id}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold ${
                      it.isDefault
                        ? 'bg-[#FAF8F4] border-stone-200 text-slate-700'
                        : 'bg-teal-50/70 border-teal-200 text-[#0F766E]'
                    }`}
                  >
                    <span>{it.label}</span>
                    <button
                      type="button"
                      disabled={saving}
                      aria-label={`Remove ${it.label}`}
                      onClick={() => void handleRemove(it)}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
