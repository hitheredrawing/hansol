import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { Lang } from '../data/catalog';
import { MediaSlot } from './MediaSlot';

interface HansolSectionProps {
  lang: Lang;
}

export const HansolSection: React.FC<HansolSectionProps> = ({ lang }) => {
  const isEn = lang === 'en';

  return (
    <section
      id="hansol"
      className="border-b border-[#EAE5DF] bg-[#FCFBF9] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        {/* Top Editorial Intro */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 md:mb-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <span className="font-en block text-[0.74rem] font-medium tracking-[0.14em] text-[#5C6F57] uppercase">
              01 · HANSOL Corporate Story
            </span>
            <h1 className="text-balance-safe mt-4 text-[clamp(1.8rem,2.85vw,2.55rem)] leading-[1.38] font-normal tracking-[-0.02em] text-[#2E2B29]">
              {isEn ? (
                <>
                  Sincerity and technology since 2009,
                  <br />a people-first beauty company,{' '}
                  <em className="font-medium text-[#5C6F57] not-italic">HANSOL</em>
                </>
              ) : (
                <>
                  2009년부터 이어온 진심과 기술,
                  <br />
                  사람을 향한 뷰티 기업{' '}
                  <em className="font-medium text-[#5C6F57] not-italic">한솔</em>
                </>
              )}
            </h1>
          </div>
          <p className="text-[0.95rem] leading-[1.9] text-[#6E6862]">
            {isEn
              ? 'Founded in 2009, HANSOL Co., Ltd. is a beauty company that has grown through cosmetics R&D, manufacturing, and domestic and international distribution and trade. Guided by warm values that put people before technology, we present distinct brands including the active sun care line “HANBYEOL” and the Nonsan strawberry skincare line “Berrysoom.”'
              : '(주)한솔은 2009년 설립 이래 화장품 연구개발·제조 및 국내외 유통·무역을 통해 성장해 온 뷰티 기업입니다. 기술을 넘어 사람을 먼저 생각하는 따뜻한 가치로, 액티브 선케어 ‘한별’과 논산 딸기 스킨케어 ‘베리숨’ 등 각기 다른 결의 브랜드를 선보이고 있습니다.'}
          </p>
        </div>

        {/* Visual Band + Core Values */}
        <div className="mb-14 grid grid-cols-1 items-center gap-8 md:mb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-9">
          <div className="border border-[#EAE5DF] bg-[#F7F4EF]">
            <MediaSlot slotId="hs-visual" lang={lang} naturalSize />
          </div>

          <div className="flex flex-col justify-between gap-6 border border-[#E3EAE0] bg-[#F6F8F4] p-7 md:p-9">
            <div>
              <span className="font-en block text-[0.72rem] font-medium tracking-[0.14em] text-[#5C6F57] uppercase">
                Core Values · HANSOL
              </span>
              <h2 className="mt-2.5 mb-4 text-[1.14rem] leading-[1.45] font-medium text-[#2E2B29]">
                {isEn
                  ? 'HANSOL’s philosophy connecting people, research, and coexistence'
                  : '사람·연구·상생을 잇는 한솔의 기업 철학'}
              </h2>
              <ul className="flex flex-col gap-3 text-[0.88rem] leading-[1.75] text-[#6E6862]">
                {isEn ? (
                  <>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">People &amp; Community First</strong> — Putting people ahead of technology, we deliver everyday happiness and healthy beauty.
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Relentless R&amp;D and Challenge</strong> — From natural extracts and functional care to future-oriented biotech R&amp;D, we never stop innovating.
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Integrity &amp; Coexistence</strong> — Grounded in challenge, ethics, talent, and sharing, we practice trustworthy management and regional coexistence.
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">사람과 공동체 중심</strong> — 기술보다 사람을 우선시하며, 일상 속 행복과 건강한 아름다움을 전합니다.
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">끊임없는 연구개발과 도전</strong> — 천연 추출물·기능성 케어부터 미래 지향적 바이오·R&amp;D까지 혁신을 멈추지 않습니다.
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">정직과 상생</strong> — 도전·윤리·인재·나눔의 가치를 바탕으로 신뢰받는 책임 경영과 지역 상생을 실천합니다.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#DFE6DC] pt-5">
              <span className="font-en block text-[0.72rem] font-medium tracking-[0.14em] text-[#5C6F57] uppercase">
                Milestones &amp; Global Reach
              </span>
              <ul className="flex flex-col gap-2.5 text-[0.87rem] leading-[1.75] text-[#6E6862] tabular-nums">
                {isEn ? (
                  <>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Founded in 2009</strong> · Established cosmetics manufacturing, sales, and trade base in Nonsan, Chungnam
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Global Export Expansion</strong> · Expanded global partnerships and distribution networks across Southeast Asia, China, and beyond
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Global Lifestyle Reach</strong> · Supply contract with GOLF CHANNEL THAILAND and golf-linked brand promotions
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">Local Value × K-Beauty</strong> · Extending the value of local agricultural produce into beauty to propose new possibilities for K-Beauty
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">2009년 설립</strong> · 충남 논산 소재 화장품 제조·판매·무역 기반 구축
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">해외 수출 확대</strong> · 동남아·중국 등 글로벌 파트너십 및 유통 네트워크 확장
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">글로벌 라이프스타일 확장</strong> · 태국 골프채널(GOLF CHANNEL THAILAND) 공급 계약 및 골프 연계 프로모션 전개
                    </li>
                    <li>
                      <strong className="font-medium text-[#2E2B29]">지역 가치 × K-뷰티</strong> · 지역 농산물의 가치를 뷰티로 확장하며 K-뷰티의 새로운 가능성 제안
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Dual Brand Summary Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-between gap-6 border border-[#F2DFD1] bg-[#FFF9F4] p-7 md:p-10">
            <div>
              <div className="font-en flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.12em] text-[#B8603B] uppercase">
                <span>Brand 01</span>
                <span aria-hidden="true">·</span>
                <span>Active Sun Care</span>
              </div>
              <h3 className="font-serif-display mt-3 mb-2 text-[1.78rem] leading-[1.25] text-[#2E2B29]">
                {isEn ? 'HANBYEOL' : 'HANBYEOL · 한별'}
              </h3>
              <div className="mb-3.5 text-[0.86rem] text-[#6E6862]">
                {isEn
                  ? 'Flagship Product: SPORTS POWER WORLD SUN (SPF50+ PA++++)'
                  : '대표 제품: 스포츠 파워 월드선 (SPF50+ PA++++)'}
              </div>
              <p className="text-[0.88rem] leading-[1.82] text-[#6E6862]">
                {isEn
                  ? '“Own the sun. Own your life.” An energetic sun care brand embodying HANSOL’s global R&D capabilities, extending into golf, sports, and outdoor lifestyles.'
                  : '“Own the sun. Own your life.” 골프·스포츠와 아웃도어 라이프스타일까지 확장된 한솔의 글로벌 R&D 역량이 담긴 에너제틱 선케어 브랜드.'}
              </p>
            </div>
            <a
              href="#hanbyeol"
              className="inline-flex items-center gap-1.5 self-start border-b border-[#D8C5B8] pb-1 text-[0.84rem] font-medium text-[#2E2B29] transition-colors hover:border-[#2E2B29]"
            >
              {isEn ? '02 Explore HANBYEOL' : '02 한별 브랜드 자세히 보기'}
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col justify-between gap-6 border border-[#F0DCE0] bg-[#FDF7F8] p-7 md:p-10">
            <div>
              <div className="font-en flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.12em] text-[#A55863] uppercase">
                <span>Brand 02</span>
                <span aria-hidden="true">·</span>
                <span>Nonsan Strawberry Skincare</span>
              </div>
              <h3 className="font-serif-display mt-3 mb-2 text-[1.78rem] leading-[1.25] text-[#2E2B29]">
                {isEn ? 'Berrysoom' : 'Berrysoom · 베리숨'}
              </h3>
              <div className="mb-3.5 text-[0.86rem] text-[#6E6862]">
                {isEn
                  ? 'Flagship Products: SUN Shield & Nonsan Strawberry 300ppm 4-Step Lineup'
                  : '대표 제품: 선쉴드 선크림 외 논산딸기 300ppm 4종'}
              </div>
              <p className="text-[0.88rem] leading-[1.82] text-[#6E6862]">
                {isEn
                  ? '“Nonsan’s strawberries become the world’s beauty.” A skincare brand rooted in Nonsan, Chungnam, reimagining local agricultural value into new possibilities for K-Beauty.'
                  : '“논산의 딸기, 세계의 아름다움이 되다.” 충남 논산의 기반 위에서 지역 농산물의 가치를 K-뷰티의 새로운 가능성으로 풀어낸 스킨케어 브랜드.'}
              </p>
            </div>
            <a
              href="#berrysoom"
              className="inline-flex items-center gap-1.5 self-start border-b border-[#D8C3C7] pb-1 text-[0.84rem] font-medium text-[#2E2B29] transition-colors hover:border-[#2E2B29]"
            >
              {isEn ? '03 Explore Berrysoom' : '03 베리숨 브랜드 자세히 보기'}
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
