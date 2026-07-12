"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    // スクロール状態と読了プログレスをまとめて更新（rAF で間引く）
    const update = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 50);

      const el = progressRef.current;
      if (el) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        el.style.transform = `scaleX(${ratio})`;
      }
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update(); // 初期位置を反映
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    // クライアントサイドでパスを判定（basePath / 静的エクスポートの .html・末尾スラッシュを吸収）
    const path = window.location.pathname;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const normalized =
      path.replace(basePath, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    setCurrentPath(normalized);
    setIsHomePage(normalized === '/');
  }, [pathname]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // スクロール禁止
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Escape キーでモバイルメニューを閉じる
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const navLinks = [
    { href: "/about", label: "団体概要" },
    { href: "/activities", label: "活動内容" },
    { href: "/news", label: "ニュース" },
    { href: "/recruit", label: "新入生へ" },
    { href: "/sponsorship", label: "ご支援" },
  ];

  // 現在地判定（配下ページも含める）
  const isActiveLink = (href: string) =>
    currentPath === href || currentPath.startsWith(`${href}/`);

  // 透明ヘッダー（ホーム最上部）か白背景か
  const isSolid = isScrolled || isMenuOpen || !isHomePage;

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        isSolid
          ? 'bg-paper/90 backdrop-blur border-line py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="z-50 relative">
            <h1 className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
              isSolid ? 'text-ink' : 'text-white'
            }`}>
              長岡技科大ロボコンプロジェクト
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActiveLink(link.href) ? 'page' : undefined}
                className={`relative text-[13px] font-medium tracking-wide transition-colors hover:text-accent ${
                  isSolid ? 'text-ink' : 'text-white/90'
                }`}
              >
                {link.label}
                {/* 現在地インジケータ（1px のアクセント線） */}
                {isActiveLink(link.href) && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                  />
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`px-5 py-2 text-[13px] font-bold transition-colors ${
                isSolid
                  ? 'bg-accent text-white hover:bg-ink'
                  : 'bg-white text-ink hover:bg-accent hover:text-white'
              }`}
            >
              Join Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-[80] relative p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-2 bg-white' : (isScrolled || !isHomePage ? 'bg-ink' : 'bg-white')
              }`} />
              <span className={`w-full h-0.5 transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : (isScrolled || !isHomePage ? 'bg-ink' : 'bg-white')
              }`} />
              <span className={`w-full h-0.5 transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-2.5 bg-white' : (isScrolled || !isHomePage ? 'bg-ink' : 'bg-white')
              }`} />
            </div>
          </button>
        </div>
      </div>

      {/* スクロール読了プログレス（下端 border の上に重なる 1px のアクセント線） */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>

    {/* Mobile Nav Overlay - ヘッダーの外側に配置 */}
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="メニュー"
      className={`fixed inset-0 bg-ink z-[60] flex items-center justify-center md:hidden transition-all duration-300 ${
        isMenuOpen ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'
      }`}
      onClick={() => setIsMenuOpen(false)}
    >
      {/* 閉じるボタン */}
      <button
        className="absolute top-6 right-6 z-[70] p-2 hover:bg-white/10 transition-colors"
        onClick={() => setIsMenuOpen(false)}
        aria-label="Close menu"
      >
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* メニュー項目 */}
      <nav
        className={`flex max-h-full flex-col items-start gap-7 overflow-y-auto p-8 transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActiveLink(link.href) ? 'page' : undefined}
            className={`group flex items-baseline gap-4 transition-all duration-300 ${
              isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
            style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms' }}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="font-mono text-xs tracking-[0.25em] text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-accent">
              {link.label}
            </span>
          </Link>
        ))}
        <Link
          href="/contact"
          className={`mt-6 inline-flex items-center gap-3 bg-accent px-8 py-3 text-lg font-bold text-white transition-all duration-300 hover:bg-white hover:text-ink ${
            isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
          }`}
          style={{ transitionDelay: isMenuOpen ? `${navLinks.length * 50}ms` : '0ms' }}
          onClick={() => setIsMenuOpen(false)}
        >
          Join Us
        </Link>
      </nav>
    </div>
    </>
  );
}
