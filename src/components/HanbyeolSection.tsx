import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, type Lang, type ProductId } from '../data/catalog';
import { MediaSlot } from './MediaSlot';

interface HanbyeolSectionProps {
  lang: Lang;
  onOpenDrawer: (id: ProductId) => void;
}

const PILLARS = [
  {
    num: '01 · Shine',
    title: 'We were born to shine.',
    sub: { ko: 'KEEP SHINING. KEEP MOVING.', en: 'KEEP SHINING. KEEP MOVING.' },
    text: {
      ko: '피부를 넘어 당신이 사랑하는 삶의 모든 순간을 지키고자 하는 한별의 마음. 일상 속 따뜻한 빛 아래에서 가장 나다운 빛을 잃지 않도록 곁을 지킵니다.',
      en: 'HANBYEOL’s devotion to protecting every moment of life you love beyond just skin. We stay by your side under everyday warm sunlight so you never lose your truest glow.',
    },
    skyTint: false,
  },
  {
    num: '02 · Freedom',
    title: 'Life is meant to be lived in the sun.',
    sub: {
      ko: '인생은 그늘에서만 빛나지 않으니까.',
      en: 'BECAUSE LIFE DOESN’T ONLY SHINE IN THE SHADE.',
    },
    text: {
      ko: '숨이 차도록 달리고 도전하는 순간을 함께하는 자유와 자신감. 끈적임과 백탁 없이 산뜻하게 밀착되어 오직 움직임에만 집중할 수 있습니다.',
      en: 'Freedom and confidence that accompany every breathless run and bold challenge. Adheres lightly without stickiness or white cast so you can focus purely on movement.',
    },
    skyTint: true,
  },
  {
    num: '03 · Resilience',
    title: 'Your sun never sets.',
    sub: { ko: 'BUILT FOR EVERY MOVE', en: 'BUILT FOR EVERY MOVE' },
    text: {
      ko: '멈추고 싶은 날에도 다시 신발 끈을 묶는 스스로의 속도를 응원하는 메시지. 흔들림 없는 자외선 차단으로 당신의 다음 스텝을 지지합니다.',
      en: 'A message cheering your own pace when you lace up again even on days you want to stop. Steadfast UV protection that backs your next stride.',
    },
    skyTint: false,
  },
];

export const HanbyeolSection: React.FC<HanbyeolSectionProps> = ({ lang, onOpenDrawer }) => {
  const isEn = lang === 'en';
  const hb = PRODUCTS['hb-world-sun'];

  return (
    <section
      id="hanbyeol"
      className="border-b border-[#EAE5DF] bg-[#FFF9F4] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        {/* Hero */}
        <div className="mb-16 grid grid-cols-1 items-center gap-10 md:mb-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="font-en mb-5 flex flex-wrap items-center gap-2.5 text-[0.74rem] font-medium tracking-[0.14em] uppercase">
              <span className="text-[#B8603B]">02 · HANBYEOL</span>
              <span aria-hidden="true" className="text-[#D4BCAE]">·</span>
              <span className="text-[#4A6A84]">Built For Every Move</span>
            </div>

            <h2 className="font-serif-display text-balance-safe mb-5 text-[clamp(2.4rem,4.1vw,3.7rem)] leading-[1.12] text-[#2E2B29]">
              Own the <em className="text-[#B8603B] italic">sun.</em>
              <br />
              Own your life.
            </h2>

            <p className="mb-3.5 text-[1.15rem] leading-[1.5] font-medium text-[#2E2B29]">
              {isEn
                ? '“Because life doesn’t only shine in the shade.”'
                : '“인생은 그늘에서만 빛나지 않으니까.”'}
            </p>
            <p className="mb-8 max-w-[470px] text-[0.95rem] leading-[1.88] text-[#6E6862]">
              {isEn ? (
                <>
                  Moments that shine brighter as yourself under the sun.
                  <br />
                  From daily routines to sports—HANBYEOL’s active sun care for every moment you love.
                </>
              ) : (
                <>
                  태양 아래, 더 나답게 빛나는 순간. 일상에서 스포츠까지.
                  <br />
                  당신이 사랑하는 모든 순간을 위한 한별의 액티브 선케어.
                </>
              )}
            </p>

            <a
              href="#hb-flagship"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#ECCFC0] bg-[#FDEFE5] px-7 py-3.5 text-[0.84rem] font-medium text-[#9A4725] transition-colors hover:bg-[#FADFD0] whitespace-nowrap"
            >
              {isEn ? 'Explore SPORTS POWER WORLD SUN' : '스포츠 파워 월드선 살펴보기'}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <MediaSlot slotId="hb-hero" lang={lang} className="aspect-[4/5]" />
        </div>

        {/* 3 Core Pillars */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.num}
              className={`border p-8 md:p-9 ${
                pillar.skyTint
                  ? 'border-[#DCE8F2] bg-[#EEF5FA]'
                  : 'border-[#F1E2D7] bg-white'
              }`}
            >
              <span
                className={`font-en mb-3.5 block text-[0.74rem] font-medium tracking-[0.14em] uppercase ${
                  pillar.skyTint ? 'text-[#4A6A84]' : 'text-[#B8603B]'
                }`}
              >
                {pillar.num}
              </span>
              <h3 className="font-serif-display mb-2 text-[1.5rem] leading-[1.3] text-[#2E2B29]">
                {pillar.title}
              </h3>
              <span className="font-en mb-4 block text-[0.75rem] leading-[1.5] tracking-[0.08em] text-[#8E8780] uppercase">
                {pillar.sub[lang]}
              </span>
              <p className="text-[0.88rem] leading-[1.85] text-[#6E6862]">{pillar.text[lang]}</p>
            </article>
          ))}
        </div>

        {/* Lifestyle Visuals */}
        <div className="mb-16 grid grid-cols-1 items-start gap-7 md:mb-24 lg:grid-cols-2">
          <MediaSlot slotId="hb-life-1" lang={lang} className="aspect-video" />
          <MediaSlot slotId="hb-life-2" lang={lang} className="aspect-video" />
        </div>

        {/* Flagship Product Box */}
        <div
          id="hb-flagship"
          className="grid grid-cols-1 items-center gap-9 border border-[#F1E2D7] bg-white p-6 md:p-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14"
        >
          <MediaSlot slotId="hb-world-sun" lang={lang} className="aspect-[3/4]" />

          <div>
            <span className="font-en mb-3 block text-[0.74rem] font-medium tracking-[0.14em] text-[#B8603B] uppercase">
              {hb.step}
            </span>
            <h3 className="font-serif-display text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.18] text-[#2E2B29]">
              {hb.enName}
            </h3>
            <div className="mt-1 mb-4 text-[0.96rem] text-[#6E6862]">{hb.localName[lang]}</div>
            <p className="text-[0.92rem] leading-[1.88] text-[#6E6862]">{hb.description[lang]}</p>

            <div className="my-6 border-t border-[#EAE5DF]">
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Volume
                </span>
                <strong className="font-medium text-[#2E2B29] tabular-nums">{hb.volume}</strong>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Feature
                </span>
                <strong className="font-medium text-[#2E2B29]">{hb.spec[lang]}</strong>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Usage
                </span>
                <strong className="font-medium text-[#2E2B29]">{hb.usage[lang]}</strong>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#EAE5DF] py-3.5 text-[0.86rem] sm:grid-cols-[110px_1fr] sm:gap-4">
                <span className="font-en text-[0.72rem] tracking-[0.1em] text-[#8E8780] uppercase">
                  Price
                </span>
                <strong className="font-medium text-[#2E2B29] tabular-nums">{hb.price[lang]}</strong>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenDrawer(hb.id)}
                className="min-h-[44px] border border-[#EAE5DF] bg-[#FCFBF9] px-6 py-3 text-[0.82rem] text-[#6E6862] transition-colors hover:border-[#6E6862] hover:text-[#2E2B29] whitespace-nowrap"
              >
                {isEn ? 'View Details' : '자세히 보기'}
              </button>
              <a
                href={hb.defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#ECCFC0] bg-[#FDEFE5] px-7 py-3 text-[0.84rem] font-medium text-[#9A4725] transition-colors hover:bg-[#FADFD0] whitespace-nowrap"
              >
                {isEn ? 'Shop Now' : '구매하기'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
