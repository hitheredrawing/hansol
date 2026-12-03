import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BERRYSOOM_LINEUP_IDS, PRODUCTS, type Lang, type ProductId } from '../data/catalog';
import { MediaSlot } from './MediaSlot';

interface BerrysoomSectionProps {
  lang: Lang;
  onOpenDrawer: (id: ProductId) => void;
}

export const BerrysoomSection: React.FC<BerrysoomSectionProps> = ({ lang, onOpenDrawer }) => {
  const isEn = lang === 'en';
  const bsMain = PRODUCTS['bs-sun-shield'];
  const bsSet = PRODUCTS['bs-daily-set'];

  return (
    <section
      id="berrysoom"
      className="border-b border-[#EAE5DF] bg-[#FDF7F8] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        {/* Hero */}
        <div className="mb-16 grid grid-cols-1 items-center gap-10 md:mb-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <div className="font-en flex flex-wrap items-center gap-2.5 text-[0.74rem] font-medium tracking-[0.14em] uppercase">
              <span className="text-[#A55863]">03 · Berrysoom</span>
              <span aria-hidden="true" className="text-[#D8C1C5]">·</span>
              <span className="text-[#B8603B]">Nonsan Strawberry 300ppm</span>
            </div>

            <h2 className="font-serif-display text-balance-safe mt-4 mb-5 text-[clamp(2.4rem,4.1vw,3.6rem)] leading-[1.15] text-[#2E2B29]">
              Romantic vintage,
              <br />
              <em className="text-[#A55863] italic">Nonsan berry</em> ritual.
            </h2>

            <p className="mb-8 max-w-[470px] text-[0.95rem] leading-[1.88] text-[#6E6862]">
              {isEn
                ? 'Delivering 300ppm of strawberry extract nurtured by Nonsan’s clear sunlight and farmers’ dedication to your skin. Berrysoom’s daily skincare harmonizing classic vintage charm with a modern romantic mood.'
                : '논산의 맑은 햇살과 농부의 정성이 키운 딸기 추출물 300ppm을 피부에 전합니다. 클래식한 빈티지 감성과 현대적인 로맨틱 무드가 어우러진 베리숨의 데일리 스킨케어.'}
            </p>

            <a
              href="#bs-flagship"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E9CAD0] bg-[#FAECEE] px-7 py-3.5 text-[0.84rem] font-medium text-[#8B3F4B] transition-colors hover:bg-[#F6DDE1] whitespace-nowrap"
            >
              {isEn ? 'Explore SUN Shield & 4-Step Collection' : '선 쉴드 & 4종 컬렉션 보기'}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <MediaSlot slotId="bs-hero" lang={lang} naturalSize />
        </div>

        {/* Main Spotlight: SUN Shield */}
        <div
          id="bs-flagship"
          className="mb-16 grid grid-cols-1 items-center gap-9 border border-[#F0DCE0] bg-white p-6 md:mb-24 md:p-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14"
        >
          <MediaSlot slotId="bs-sun-shield" lang={lang} className="aspect-[2480/3508]" />

          <div>
            <span className="font-en mb-3 block text-[0.74rem] font-medium tracking-[0.14em] text-[#A55863] uppercase">
              {isEn ? 'Berrysoom Main · SUN Shield' : 'Berrysoom Main · 선 쉴드'}
            </span>
            <h3 className="font-serif-display text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.15] text-[#2E2B29]">
              {bsMain.enName}
            </h3>
            <div className="mt-1 mb-4 text-[0.96rem] text-[#6E6862]">
              {bsMain.localName[lang]} · {bsMain.spec[lang]}
            </div>
            <p className="text-[0.92rem] leading-[1.88] text-[#6E6862]">{bsMain.description[lang]}</p>

            <div className="my-6 border-t border-[#EAE5DF]">
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Volume
                </span>
                <strong className="font-medium text-[#2E2B29] tabular-nums">{bsMain.volume}</strong>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Key Point
                </span>
                <strong className="font-medium text-[#2E2B29]">
                  {isEn
                    ? 'Nonsan Strawberry (Fragaria Ananassa) 300ppm'
                    : '논산딸기(Fragaria Ananassa) 300ppm 함유'}
                </strong>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Price
                </span>
                <strong className="font-medium text-[#2E2B29] tabular-nums">{bsMain.price[lang]}</strong>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenDrawer(bsMain.id)}
                className="min-h-[44px] border border-[#EAE5DF] bg-[#FCFBF9] px-6 py-3 text-[0.82rem] text-[#6E6862] transition-colors hover:border-[#6E6862] hover:text-[#2E2B29] whitespace-nowrap"
              >
                {isEn ? 'View Details' : '자세히 보기'}
              </button>
              <a
                href={bsMain.defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#E9CAD0] bg-[#FAECEE] px-7 py-3 text-[0.84rem] font-medium text-[#8B3F4B] transition-colors hover:bg-[#F6DDE1] whitespace-nowrap"
              >
                {isEn ? 'Shop Now' : '구매하기'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 4-Item Lineup Header */}
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-en block text-[0.74rem] font-medium tracking-[0.14em] text-[#A55863] uppercase">
              Berrysoom 4-Step Lineup
            </span>
            <h3 className="font-serif-display mt-2 text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.3] text-[#2E2B29]">
              {isEn
                ? 'Daily Nonsan Strawberry 300ppm Skincare 4-Step'
                : '데일리 논산딸기 300ppm 스킨케어 4종'}
            </h3>
          </div>
          <p className="max-w-[480px] text-[0.9rem] leading-[1.82] text-[#6E6862]">
            {isEn
              ? 'SUN Shield, Fresh FOAM, Seed Tok CREAM, and Juicy Hand Cream—the Berrysoom lineup united by a single story of Nonsan strawberry 300ppm freshness, hydration, and vitality.'
              : '선 쉴드, 프레시 폼, 시드 톡 크림, 쥬시 핸드크림까지—논산딸기 300ppm의 싱그러움과 촉촉함, 생기라는 하나의 브랜드 스토리로 이어지는 베리숨 라인업입니다.'}
          </p>
        </div>

        {/* 4-Item Lineup Grid */}
        <div
          id="bs4Grid"
          className="mb-20 grid grid-cols-1 gap-9 md:mb-28 md:grid-cols-2 lg:gap-10"
        >
          {BERRYSOOM_LINEUP_IDS.map((id) => {
            const p = PRODUCTS[id];
            return (
              <article
                key={p.id}
                className="flex flex-col border border-[#EAE5DF] bg-white p-6 transition-colors duration-200 hover:border-[#D7CFC6] md:p-8"
              >
                <MediaSlot slotId={p.slotId} lang={lang} className="mb-6 aspect-[2480/3508]" />
                <span className="font-en mb-2 block text-[0.72rem] tracking-[0.12em] text-[#8E8780] uppercase">
                  {p.step}
                </span>
                <h4 className="font-serif-display mb-1 text-[1.65rem] leading-[1.28] text-[#2E2B29]">
                  {p.enName}
                </h4>
                <div className="mb-3 text-[0.9rem] text-[#6E6862]">{p.localName[lang]}</div>
                <p className="mb-5 flex-1 text-[0.87rem] leading-[1.78] text-[#6E6862]">
                  {p.description[lang]}
                </p>

                <div className="mb-4 flex items-center justify-between gap-3 border-t border-[#EAE5DF] pt-3.5 text-[0.86rem]">
                  <span className="font-en text-[0.76rem] text-[#8E8780] tabular-nums">
                    {p.volume.split('/')[0].trim()}
                  </span>
                  <span className="font-medium text-[#2E2B29] tabular-nums">{p.price[lang]}</span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenDrawer(p.id)}
                    className="min-h-[42px] flex-1 border border-[#EAE5DF] bg-[#FCFBF9] px-3.5 py-2.5 text-center text-[0.82rem] text-[#6E6862] transition-colors hover:border-[#6E6862] hover:text-[#2E2B29] whitespace-nowrap"
                  >
                    {isEn ? 'View Details' : '자세히 보기'}
                  </button>
                  <a
                    href={p.defaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1 border border-[#E9CAD0] bg-[#FAECEE] px-3.5 py-2.5 text-[0.82rem] font-medium text-[#8B3F4B] transition-colors hover:bg-[#F6DDE1] whitespace-nowrap"
                  >
                    {isEn ? 'Shop Now' : '구매하기'}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete 4-Step Collection Set */}
        <div className="flex flex-col items-center gap-9 border border-[#EED8DC] bg-[#FAECEE] px-6 py-12 text-center md:px-12 md:py-16">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <span className="font-en text-[0.74rem] font-medium tracking-[0.14em] text-[#A55863] uppercase">
              Complete Set Showcase
            </span>
            <h3 className="font-serif-display text-[clamp(1.9rem,3vw,2.55rem)] leading-[1.25] text-[#2E2B29]">
              {bsSet.enName}
            </h3>
            <p className="text-[0.92rem] leading-[1.85] text-[#6E6862]">{bsSet.description[lang]}</p>
          </div>

          <MediaSlot slotId="bs-set-group" lang={lang} className="w-full max-w-[900px]" naturalSize />

          <div className="w-full max-w-[560px]">
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDrawer(bsSet.id)}
                className="min-h-[44px] border border-[#EAE5DF] bg-white px-7 py-3 text-[0.84rem] text-[#6E6862] transition-colors hover:border-[#6E6862] hover:text-[#2E2B29] whitespace-nowrap"
              >
                {isEn ? 'View Set Details' : '세트 구성 보기'}
              </button>
              <a
                href={bsSet.defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#E9CAD0] bg-white px-7 py-3 text-[0.84rem] font-medium text-[#8B3F4B] transition-colors hover:bg-[#FCFBF9] whitespace-nowrap"
              >
                {isEn ? 'Shop 4-Step Set' : '4종 세트 구매하기'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
