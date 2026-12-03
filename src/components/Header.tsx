import React from 'react';
import { Globe } from 'lucide-react';
import type { Lang } from '../data/catalog';

interface HeaderProps {
  activeSection: 'hansol' | 'hanbyeol' | 'berrysoom';
  lang: Lang;
  onToggleLang: () => void;
}

const NAV_ITEMS: Array<{
  id: 'hansol' | 'hanbyeol' | 'berrysoom';
  num: string;
  label: Record<Lang, string>;
}> = [
  { id: 'hansol', num: '01.', label: { ko: '한솔 기업소개', en: 'About HANSOL' } },
  { id: 'hanbyeol', num: '02.', label: { ko: '한별 HANBYEOL', en: 'HANBYEOL' } },
  { id: 'berrysoom', num: '03.', label: { ko: '베리숨 Berrysoom', en: 'Berrysoom' } },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, lang, onToggleLang }) => {
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE5DF] bg-[#FCFBF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 md:min-h-[72px] md:flex-nowrap md:px-10 md:py-0">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hansol"
          onClick={handleLogoClick}
          className="font-serif-display inline-flex items-center text-[1.28rem] tracking-[0.12em] text-[#2E2B29] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E2B29]"
          aria-label={lang === 'ko' ? 'HANSOL 최상단으로 이동' : 'Back to top of HANSOL'}
        >
          HANSOL
        </a>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav
          aria-label={lang === 'ko' ? '섹션 이동' : 'Section navigation'}
          className="order-3 flex w-full items-center justify-between gap-3 border-t border-[#EAE5DF] pt-2.5 md:order-none md:w-auto md:justify-center md:gap-8 md:border-t-0 md:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-[0.78rem] transition-colors whitespace-nowrap shrink-0 md:text-[0.85rem] ${
                  isActive
                    ? 'font-medium text-[#2E2B29]'
                    : 'font-normal text-[#6E6862] hover:text-[#2E2B29]'
                }`}
              >
                <span className="font-en mr-1 text-[0.72rem] text-[#8E8780]">{item.num}</span>
                {item.label[lang]}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-px bg-[#2E2B29] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher Icon Button */}
        <div className="flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ko' ? 'Switch to English version' : '한국어 버전으로 전환'}
            title={lang === 'ko' ? 'English Version' : '한국어 버전'}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#EAE5DF] bg-[#FCFBF9] px-3.5 py-1.5 text-[0.78rem] font-medium text-[#2E2B29] transition-colors hover:border-[#6E6862] whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#6E6862]" aria-hidden="true" />
            <span className="font-en tracking-[0.04em]">
              {lang === 'ko' ? 'EN' : 'KR'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
