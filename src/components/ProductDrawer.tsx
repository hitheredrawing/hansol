import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, type Lang, type ProductId } from '../data/catalog';
import { MediaSlot } from './MediaSlot';

interface ProductDrawerProps {
  productId: ProductId | null;
  lang: Lang;
  onClose: () => void;
}

export const ProductDrawer: React.FC<ProductDrawerProps> = ({ productId, lang, onClose }) => {
  const isEn = lang === 'en';

  useEffect(() => {
    if (!productId) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [productId, onClose]);

  const product = productId ? PRODUCTS[productId] : null;
  const isOpen = Boolean(product);

  const buyBtnClass =
    product?.brandTheme === 'hanbyeol'
      ? 'bg-[#FDEFE5] border-[#ECCFC0] text-[#9A4725] hover:bg-[#FADFD0]'
      : 'bg-[#FAECEE] border-[#E9CAD0] text-[#8B3F4B] hover:bg-[#F6DDE1]';

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-50 bg-[#46403A]/20 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        aria-hidden={!isOpen}
        aria-label={
          product
            ? `${product.localName[lang]} ${isEn ? 'Details' : '상세 정보'}`
            : isEn
              ? 'Product Details'
              : '제품 상세 정보'
        }
        className={`fixed top-0 right-0 z-50 flex h-dvh w-full max-w-[500px] flex-col border-l border-[#EAE5DF] bg-[#FCFBF9] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {product && (
          <>
            <div className="flex items-center justify-between border-b border-[#EAE5DF] px-7 py-5">
              <span className="font-en text-[0.74rem] font-medium tracking-[0.14em] text-[#6E6862] uppercase">
                {product.brand[lang]}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[36px] items-center gap-1 px-2 text-[0.8rem] text-[#6E6862] transition-colors hover:text-[#2E2B29]"
              >
                {isEn ? 'Close' : '닫기'}
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-7">
              <MediaSlot slotId={product.slotId} lang={lang} className="mb-6" naturalSize />

              <span className="font-en block text-[0.72rem] font-medium tracking-[0.14em] text-[#8E8780] uppercase">
                {product.step}
              </span>
              <h3 className="font-serif-display mt-1.5 text-[1.95rem] leading-[1.25] text-[#2E2B29]">
                {product.enName}
              </h3>
              <div className="mt-1 mb-4 text-[0.92rem] text-[#6E6862]">
                {product.localName[lang]}
              </div>

              <div className="mb-5 flex items-center justify-between gap-3 border-y border-[#EAE5DF] py-3.5">
                <span className="text-[0.84rem] text-[#6E6862] tabular-nums">
                  {product.volume}
                </span>
                <strong className="text-[1.08rem] font-medium text-[#2E2B29] tabular-nums">
                  {product.price[lang]}
                </strong>
              </div>

              <p className="mb-5 text-[0.9rem] leading-[1.88] text-[#6E6862]">
                {product.description[lang]}
              </p>

              <div className="mb-3.5 border border-[#EAE5DF] bg-[#F7F4F0] px-5 py-5">
                <h4 className="font-en mb-2 text-[0.7rem] font-medium tracking-[0.14em] text-[#6E6862] uppercase">
                  Key Points
                </h4>
                <ul className="space-y-1.5 text-[0.86rem] leading-[1.78] text-[#2E2B29]">
                  {product.points[lang].map((pt, idx) => (
                    <li key={idx}>· {pt}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#EAE5DF] bg-[#F7F4F0] px-5 py-5">
                <h4 className="font-en mb-2 text-[0.7rem] font-medium tracking-[0.14em] text-[#6E6862] uppercase">
                  Usage
                </h4>
                <p className="text-[0.86rem] leading-[1.82] text-[#2E2B29]">
                  {product.usage[lang]}
                </p>
              </div>
            </div>

            <div className="border-t border-[#EAE5DF] bg-[#FCFBF9] px-7 py-5">
              <a
                href={product.defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 border px-4 py-3.5 text-[0.85rem] font-medium transition-colors ${buyBtnClass}`}
              >
                {isEn ? 'Shop at Official Store' : '공식 스토어에서 구매하기'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  );
};
