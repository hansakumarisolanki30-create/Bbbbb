import { Crown, FileText, Lock, LogIn } from 'lucide-react';
import type { Language } from '../types/portal';

interface LockedContentCardProps {
  lang: Language;
  title: string;
  previewSummary?: string;
  mcqCount?: number;
  attachmentCount?: number;
  isSignedIn: boolean;
  requiredPlanHint?: string;
  onViewPlans: () => void;
  onOpenSignIn: () => void;
}

export function LockedContentCard({
  lang,
  title,
  previewSummary,
  mcqCount = 0,
  attachmentCount = 0,
  isSignedIn,
  requiredPlanHint,
  onViewPlans,
  onOpenSignIn,
}: LockedContentCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-amber-200/90 shadow-sm p-6 sm:p-8 text-center space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
        <Lock className="w-6 h-6" />
      </div>

      <div className="space-y-1.5 max-w-xl mx-auto">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
          {lang === 'gu' ? 'સ્ટડી પાસ જરૂરી છે · ડેમો પૂર્વાવલોકન' : 'Study Pass Required · Preview'}
        </p>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">{title}</h2>
        {previewSummary && (
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">{previewSummary}</p>
        )}
      </div>

      {(mcqCount > 0 || attachmentCount > 0) && (
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-600 pt-1">
          {mcqCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF8F4] border border-stone-200">
              <span>{mcqCount} MCQs</span>
            </span>
          )}
          {attachmentCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF8F4] border border-stone-200">
              <FileText className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>
                {attachmentCount}{' '}
                {lang === 'gu' ? 'PDF / PPT / ઇમેજ ફાઇલ્સ' : 'PDF / PPT / Image files'}
              </span>
            </span>
          )}
        </div>
      )}

      <p className="text-xs text-slate-500 max-w-md mx-auto">
        {requiredPlanHint ||
          (lang === 'gu'
            ? 'આ સામગ્રી એડમિન દ્વારા સ્ટડી પાસ ધરાવતા વિદ્યાર્થીઓ માટે રાખવામાં આવી છે. ખરીદી પછી તરત અનલોક થઈ જશે.'
            : 'This admin-published resource is unlocked for active study pass members. Purchase a pass to read the full content, MCQs, and attachments.')}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onViewPlans}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
        >
          <Crown className="w-4 h-4 text-amber-300" />
          <span>{lang === 'gu' ? 'સ્ટડી પાસ જુઓ & અનલોક કરો' : 'View Plans & Unlock'}</span>
        </button>
        {!isSignedIn && (
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>{lang === 'gu' ? 'લોગિન કરો' : 'Sign In'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
