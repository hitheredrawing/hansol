import React, { useState } from 'react';
import { SLOTS, type Lang, type SlotId, type SlotTone } from '../data/catalog';

interface MediaSlotProps {
  slotId: SlotId;
  lang: Lang;
  className?: string;
  naturalSize?: boolean;
}

function ToneOrnament({ tone }: { tone: SlotTone }) {
  if (tone === 'sage') {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="opacity-50"
      >
        <path
          d="M18 30V11M18 11C18 11 11 10 9 17C14 19 18 15 18 11ZM18 16C18 16 25 14 27 21C22 23 18 19 18 16Z"
          stroke="#5C6F57"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (tone === 'apricot') {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="opacity-50"
      >
        <circle cx="18" cy="18" r="6" stroke="#B8603B" strokeWidth="1.2" />
        <path
          d="M18 6V9M18 27V30M6 18H9M27 18H30M9.5 9.5L11.7 11.7M24.3 24.3L26.5 26.5M26.5 9.5L24.3 11.7M11.7 24.3L9.5 26.5"
          stroke="#B8603B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="opacity-50"
    >
      <path
        d="M18 29C22.5 26 26 21.5 26 16.5C26 13.5 23.5 11.5 20.5 12C19.2 12.2 18.4 12.8 18 13.5C17.6 12.8 16.8 12.2 15.5 12C12.5 11.5 10 13.5 10 16.5C10 21.5 13.5 26 18 29Z"
        stroke="#A55863"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 10.5C15.5 8.5 17 7.5 18 7.5C19 7.5 20.5 8.5 21.5 10.5"
        stroke="#A55863"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const TONE_CLASSES: Record<SlotTone, string> = {
  sage: 'bg-[#F6F8F4] border-[#D5DDD2]',
  apricot: 'bg-[#FDEFE5] border-[#EBD4C4]',
  rose: 'bg-[#FAECEE] border-[#EAD2D6]',
};

export const MediaSlot: React.FC<MediaSlotProps> = ({
  slotId,
  lang,
  className = '',
  naturalSize = false,
}) => {
  const meta = SLOTS[slotId];
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(meta.imageUrl) && !imgError;

  return (
    <div
      id={`slot-${slotId}`}
      className={`group relative block w-full shrink-0 overflow-hidden bg-[#F7F4EF] ${
        naturalSize ? '' : 'min-h-[220px]'
      } ${className}`}
    >
      {showImage ? (
        <img
          src={meta.imageUrl}
          alt={meta.label[lang]}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={
            naturalSize
              ? 'block h-auto w-full object-contain'
              : 'absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]'
          }
        />
      ) : (
        <div
          className={`${
            naturalSize ? 'min-h-[280px]' : 'absolute inset-0'
          } flex w-full flex-col items-center justify-center gap-2.5 border px-6 py-8 text-center ${TONE_CLASSES[meta.tone]}`}
        >
          <ToneOrnament tone={meta.tone} />
          <span className="font-en text-[0.68rem] tracking-[0.14em] text-[#8E8780] uppercase">
            {meta.tag}
          </span>
          <span className="text-[0.94rem] font-medium leading-snug text-[#2E2B29]">
            {meta.label[lang]}
          </span>
          <span className="max-w-[260px] text-[0.76rem] leading-relaxed text-[#6E6862]">
            {meta.caption[lang]}
          </span>
        </div>
      )}
    </div>
  );
};
