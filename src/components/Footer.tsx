import React from 'react';
import type { Lang } from '../data/catalog';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const isEn = lang === 'en';

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F8F5F1] py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#EAE5DF] pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#hansol"
              onClick={handleLogoClick}
              className="font-serif-display mb-3.5 inline-flex items-center text-[1.35rem] tracking-[0.12em] text-[#2E2B29]"
              aria-label={isEn ? 'Back to top of HANSOL' : 'HANSOL 최상단으로 이동'}
            >
              HANSOL
            </a>

            <p className="max-w-[290px] text-[0.84rem] leading-[1.82] text-[#6E6862]">
              {isEn ? (
                <>
                  HANSOL Co., Ltd., a lifestyle beauty company operating active sun care{' '}
                  <strong className="font-medium text-[#2E2B29]">HANBYEOL</strong> and Nonsan strawberry skincare{' '}
                  <strong className="font-medium text-[#2E2B29]">Berrysoom</strong>.
                </>
              ) : (
                <>
                  액티브 선케어 <strong className="font-medium text-[#2E2B29]">한별(HANBYEOL)</strong>과 논산 딸기 스킨케어 <strong className="font-medium text-[#2E2B29]">베리숨(Berrysoom)</strong>을 운영하는 라이프스타일 뷰티 기업, 주식회사 한솔.
                </>
              )}
            </p>
          </div>

          <div>
            <h4 className="font-en mb-3.5 text-[0.72rem] font-medium tracking-[0.14em] text-[#8E8780] uppercase">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem] text-[#6E6862]">
              <li>
                <a href="#hansol" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? '01 About HANSOL' : '01 한솔 기업소개'}
                </a>
              </li>
              <li>
                <a href="#hanbyeol" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? '02 HANBYEOL' : '02 한별 HANBYEOL'}
                </a>
              </li>
              <li>
                <a href="#berrysoom" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? '03 Berrysoom' : '03 베리숨 Berrysoom'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-en mb-3.5 text-[0.72rem] font-medium tracking-[0.14em] text-[#8E8780] uppercase">
              Products
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem] text-[#6E6862]">
              <li>
                <a href="#hb-flagship" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? 'SPORTS POWER WORLD SUN' : '스포츠 파워 월드선'}
                </a>
              </li>
              <li>
                <a href="#bs-flagship" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? 'Berrysoom SUN Shield' : '베리숨 선 쉴드'}
                </a>
              </li>
              <li>
                <a href="#bs4Grid" className="transition-colors hover:text-[#2E2B29]">
                  {isEn
                    ? 'Fresh FOAM · Seed Tok Cream · Juicy Hand Cream'
                    : '프레시 폼 · 시드 톡 크림 · 쥬시 핸드크림'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-en mb-3.5 text-[0.72rem] font-medium tracking-[0.14em] text-[#8E8780] uppercase">
              Customer Care
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem] text-[#6E6862] tabular-nums">
              <li>
                <a href="tel:010-8432-3151" className="transition-colors hover:text-[#2E2B29]">
                  {isEn ? '+82-10-8432-3151' : '010-8432-3151'}
                </a>
              </li>
              <li>
                <a
                  href="mailto:hid0824@naver.com"
                  className="transition-colors hover:text-[#2E2B29]"
                >
                  hid0824@naver.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 pt-7 text-[0.76rem] leading-[1.85] text-[#8E8780]">
          <div className="tabular-nums">
            {isEn ? (
              <>
                HANSOL Co., Ltd. · CEO: Baek Gil-heum · Business Reg. No.: 308-81-29953 · TEL: +82-10-8432-3151 · E-MAIL: hid0824@naver.com
                <br />
                Address: Room 102, Industry-Academic Cooperation Hall, Konyang University, 121 Daehak-ro, Nonsan-si, Chungcheongnam-do, Republic of Korea
              </>
            ) : (
              <>
                주식회사 한솔 · 대표자: 백길흠 · 사업자등록번호: 308-81-29953 · TEL: 010-8432-3151 · E-MAIL: hid0824@naver.com
                <br />
                소재지: 충남 논산시 대학로 121 건양대 산학협력관 102호
              </>
            )}
          </div>
          <div>© 2026 HANSOL. HANBYEOL &amp; Berrysoom.</div>
        </div>
      </div>
    </footer>
  );
};
