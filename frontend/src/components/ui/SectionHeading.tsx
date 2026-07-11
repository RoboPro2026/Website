import React from 'react';

interface SectionHeadingProps {
  /** セクション番号（例: "01"） */
  no?: string;
  /** 英字モノラベル（例: "ABOUT"） */
  en: string;
  /** 日本語大見出し */
  title: string;
  align?: 'left' | 'center';
  /** ダーク背景（bg-ink）上で使う場合 true */
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  no,
  en,
  title,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const lineClass = `h-px ${dark ? 'bg-white/15' : 'bg-line'}`;

  return (
    <div className={`${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      {/* 上段: 番号 + 英字ラベル + 罫線 */}
      <div className={`flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
        {isCenter && <span aria-hidden="true" className={`${lineClass} w-8`} />}
        {no && (
          <span className="font-mono text-xs tracking-[0.25em] text-accent">
            {no}
          </span>
        )}
        <span
          className={`font-mono text-xs tracking-[0.25em] uppercase ${
            dark ? 'text-white/50' : 'text-muted'
          }`}
        >
          {en}
        </span>
        <span
          aria-hidden="true"
          className={`${lineClass} ${isCenter ? 'w-8' : 'flex-1'}`}
        />
      </div>
      {/* 下段: 日本語大見出し */}
      <h2
        className={`mt-4 text-3xl md:text-4xl font-bold tracking-tight ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
