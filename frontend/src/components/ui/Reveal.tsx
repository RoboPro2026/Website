'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** 表示開始の遅延（ms） */
  delay?: number;
  className?: string;
}

/**
 * スクロールリビール v2。
 * - SSR / 初期 HTML では可視のまま出力する（JS が動かない環境でもコンテンツが消えない）
 * - マウント後、ビューポート外にある要素だけを隠して IntersectionObserver で監視し、
 *   進入時に一度だけ fade + 12px 上昇で表示する
 * - prefers-reduced-motion / IO 非対応環境ではアニメーションせず可視のまま確定する
 * - ラッパー div に data-revealed="true" | "false" を付与する
 *   （子要素の連動 CSS アニメーション（.wire-v 等）はこの属性を参照する）
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // 'idle': SSR〜マウント直後（可視・未判定） / 'hidden': IO 監視中 / 'revealed': 表示確定
  const [phase, setPhase] = useState<'idle' | 'hidden' | 'revealed'>('idle');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // reduced-motion / IO 非対応環境では何もしない（可視のまま確定）
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setPhase('revealed');
      return;
    }

    // すでにビューポート内にある要素は隠さずそのまま表示確定（初期表示のチラつき防止）
    if (element.getBoundingClientRect().top < window.innerHeight) {
      setPhase('revealed');
      return;
    }

    // ビューポート外の要素だけを隠し、進入を監視する
    setPhase('hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPhase('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isHidden = phase === 'hidden';

  return (
    <div
      ref={ref}
      className={className}
      data-revealed={phase === 'revealed' ? 'true' : 'false'}
      style={{
        opacity: isHidden ? 0 : 1,
        transform: isHidden ? 'translateY(12px)' : 'translateY(0)',
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
