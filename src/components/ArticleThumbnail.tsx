import { useState } from 'react';
import { Article, Language } from '../types/portal';
import { ContentThumbnailCard } from './ContentThumbnailCard';

interface ArticleThumbnailProps {
  article: Article;
  lang: Language;
  variant?: 'card' | 'hero';
}

export function ArticleThumbnail({
  article,
  lang,
  variant = 'card',
}: ArticleThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { visualTheme } = article;

  if (article.thumbnail && article.thumbnail.url && article.thumbnail.kind !== 'not_selected') {
    return (
      <ContentThumbnailCard
        thumbnail={article.thumbnail}
        lang={lang}
        size={variant === 'hero' ? 'hero' : 'md'}
      />
    );
  }

  if (article.imageUrl && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden bg-stone-100 ${
          variant === 'hero'
            ? 'w-full aspect-[16/9] rounded-2xl border border-stone-200/80'
            : 'w-32 sm:w-44 h-24 sm:h-28 rounded-xl border border-stone-200/70 shrink-0'
        }`}
      >
        <img
          src={article.imageUrl}
          alt={article.title[lang]}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-2.5 py-2 flex items-end justify-between"
        >
          <span className="text-[11px] font-semibold text-white leading-tight truncate">
            {visualTheme.badgeText[lang]}
          </span>
          {variant === 'hero' && (
            <span className="text-[11px] font-mono text-white/90 shrink-0 ml-2">
              {visualTheme.highlightValue}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${visualTheme.gradientFrom}, ${visualTheme.gradientTo})`,
      }}
      className={`relative overflow-hidden text-white flex flex-col justify-between select-none ${
        variant === 'hero'
          ? 'w-full aspect-[16/9] rounded-2xl p-6 sm:p-8'
          : 'w-32 sm:w-44 h-24 sm:h-28 rounded-xl p-3 shrink-0'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute -left-4 -bottom-8 w-20 h-20 rounded-full bg-black/15"
      />
      <span
        className={`relative z-10 font-semibold text-white/90 leading-tight truncate ${
          variant === 'hero' ? 'text-sm' : 'text-[10px]'
        }`}
      >
        {visualTheme.badgeText[lang]}
      </span>
      <div className="relative z-10">
        <div
          className={`font-bold tracking-tight tabular-nums leading-none ${
            variant === 'hero' ? 'text-3xl sm:text-4xl' : 'text-base sm:text-lg'
          }`}
        >
          {visualTheme.highlightValue}
        </div>
        <div
          className={`text-white/85 truncate mt-1 ${
            variant === 'hero' ? 'text-sm' : 'text-[10px]'
          }`}
        >
          {visualTheme.subCaption[lang]}
        </div>
      </div>
    </div>
  );
}
