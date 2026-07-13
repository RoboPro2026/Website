"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Entry } from "contentful";
import NewsSection from "@/components/sections/NewsSection";
import SnsSection from "@/components/sections/SnsSection";
import LoadingScreen from "@/components/LoadingScreen";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { activeSupporters, type Supporter } from "@/lib/sponsors";
import { fetchContentful } from "@/lib/api";
import { NewsEntry } from "@/types/cms";

// プリロードする画像（ローダーはオーバーレイ表示なのでヒーローのみに絞る）
const imageUrls = [
  'hero.webp',
];

// 実績ハイライト（about ページの実績データに基づく）
const highlights = [
  { year: '2021', label: 'NHK ROBOCON', result: '優勝' },
  { year: '2024', label: 'NHK ROBOCON', result: 'ベスト4・技術賞' },
  { year: '2021', label: 'ABU ROBOCON', result: '出場' },
];

// 大会の記録（NHK学生ロボコン2026 の写真。先頭の field は左の大判に使う）
const fieldPhotos = [
  { src: '/assets/robocon2026/field.webp', fig: 'FIG. 01', caption: '競技フィールド俯瞰', alt: 'NHK学生ロボコンの競技フィールド。試合中の2台の機体' },
  { src: '/assets/robocon2026/pilot.webp', fig: 'FIG. 02', caption: '操縦席', alt: 'コントローラを手にする操縦担当メンバーとTVカメラ' },
  { src: '/assets/robocon2026/lineup.webp', fig: 'FIG. 03', caption: '試合直前の整列', alt: '試合直前、機体の横に整列するチームメンバー' },
  { src: '/assets/robocon2026/pit-robots.webp', fig: 'FIG. 04', caption: 'ピットの機体', alt: 'ピットに置かれた2台の機体' },
  { src: '/assets/robocon2026/pit-walk.webp', fig: 'FIG. 05', caption: 'ピットへ向かうメンバー', alt: '工具ベルトを身に着けピットへ向かうメンバーの後ろ姿' },
];

// 年間スケジュール（months は該当する月。NOW / NEXT バッジの判定に使う）
const scheduleItems = [
  { month: '4-5月', months: [4, 5], title: '新歓・チーム結成', desc: '新入生を迎え、新たなチーム体制でスタートします。' },
  { month: '6月', months: [6], title: 'NHK学生ロボコン', desc: '国内予選。これまでの成果をぶつける最大の舞台です。' },
  { month: '8月', months: [8], title: 'ABUロボコン', desc: '世界大会。各国の代表と技術を競い合います。' },
  { month: '10-3月', months: [10, 11, 12, 1, 2, 3], title: '技術継承・開発', desc: '次年度に向けた基礎研究や講習会を行います。' },
];

// ニュースティッカーの表示項目
type TickerItem = {
  id: string;
  title: string;
  date: string;
};

/**
 * ニュースティッカー（ヒーロー直下）。
 * Contentful から最新5件のタイトルを取得して横に流す。
 * - reduced-motion 時はマーキーを流さず最新1件のみ静的表示
 * - 取得失敗・0件時は何も描画しない
 */
function NewsTicker() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function getNews() {
      try {
        const response = await fetchContentful('clubNews', {
          limit: 5,
          order: '-fields.date',
        });
        if (cancelled) return;
        const list = (response.items as unknown as Entry<NewsEntry>[]).map((item) => ({
          id: item.sys.id,
          title: String(item.fields.title),
          date: new Date(String(item.fields.date)).toLocaleDateString('ja-JP'),
        }));
        setItems(list);
      } catch {
        // 取得失敗時はティッカー自体を描画しない
      }
    }
    getNews();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!items.length) return null;

  return (
    // 直下の実績ストリップの border-t と重ね、罫線が 2px にならないよう -mb-px で 1px に揃える
    <div className="relative border-b border-line bg-white -mb-px">
      <div className="flex h-10 items-stretch">
        <span className="flex shrink-0 items-center border-r border-line px-4 md:px-5 font-mono text-xs tracking-[0.25em] uppercase text-accent">
          NEWS ▸
        </span>
        {prefersReduced ? (
          // reduced-motion: 最新1件のみ静的表示
          <Link
            href={`/news#id=${items[0].id}`}
            className="group flex min-w-0 items-center gap-3 px-4 md:px-5"
          >
            <span className="shrink-0 font-mono text-xs text-muted">{items[0].date}</span>
            <span className="truncate text-sm text-ink transition-colors group-hover:text-accent">
              {items[0].title}
            </span>
          </Link>
        ) : (
          <div className="min-w-0 flex-1 overflow-hidden">
            {/* 列を2回複製して translateX(-50%) の無限ループ（2周目は読み上げ・タブ移動の対象外） */}
            <div className="news-ticker-track h-10 items-center">
              {[0, 1].map((dup) => (
                <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center">
                  {items.map((item) => (
                    <React.Fragment key={item.id}>
                      <Link
                        href={`/news#id=${item.id}`}
                        tabIndex={dup === 1 ? -1 : undefined}
                        className="group inline-flex items-center gap-3 whitespace-nowrap px-4 md:px-5"
                      >
                        <span className="font-mono text-xs text-muted">{item.date}</span>
                        <span className="text-sm text-ink transition-colors group-hover:text-accent">
                          {item.title}
                        </span>
                      </Link>
                      <span aria-hidden="true" className="select-none font-mono text-xs text-muted/40">
                        {'//'}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffledSupporters, setShuffledSupporters] = useState<Supporter[]>([]);
  // ライトボックス（大会の記録）: 表示中の写真 index。null は非表示
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  // 年間スケジュールの NOW / NEXT 判定用（ハイドレーション不整合を避けるためマウント後に設定）
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  // ライトボックスを開いた起点のサムネイル index（閉じたときのフォーカス復帰先）
  const lightboxOriginRef = useRef<number | null>(null);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  useEffect(() => {
    const shuffled = [...activeSupporters];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledSupporters(shuffled);
  }, []);

  useEffect(() => {
    const visited = sessionStorage.getItem("visited");
    if (visited) {
      // 再訪時はローダーを描画しない
      setIsLoading(false);
      return;
    }

    setShowLoader(true);

    let loadedCount = 0;
    const totalImages = imageUrls.length;

    if (totalImages === 0) {
        setProgress(100);
        return;
    }

    imageUrls.forEach((src) => {
      const img = new window.Image();
      img.src = `${basePath}/assets/home/${src}`;
      img.onload = () => {
        loadedCount++;
        const newProgress = (loadedCount / totalImages) * 100;
        setProgress(newProgress);
      };
      img.onerror = () => {
        loadedCount++;
        const newProgress = (loadedCount / totalImages) * 100;
        setProgress(newProgress);
      }
    });
  }, [basePath]);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem("visited", "true");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  // 現在月を取得（SSR とクライアントで結果が変わるためマウント後に反映）
  useEffect(() => {
    setCurrentMonth(new Date().getMonth() + 1);
  }, []);

  const isLightboxOpen = lightboxIndex !== null;

  const openLightbox = (index: number) => {
    lightboxOriginRef.current = index;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    // 開いた起点のサムネイルへフォーカスを戻す
    const origin = lightboxOriginRef.current;
    if (origin !== null) {
      thumbRefs.current[origin]?.focus();
    }
    lightboxOriginRef.current = null;
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((i) => (i === null ? i : (i + fieldPhotos.length - 1) % fieldPhotos.length));
  }, []);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((i) => (i === null ? i : (i + 1) % fieldPhotos.length));
  }, []);

  // ライトボックス表示中: キーボード操作 + body スクロールロック + 閉じるボタンへフォーカス
  useEffect(() => {
    if (!isLightboxOpen) return;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrevPhoto();
      else if (e.key === 'ArrowRight') showNextPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen, closeLightbox, showPrevPhoto, showNextPhoto]);

  // 年間スケジュールの NOW / NEXT 対象行を判定
  // NOW: 現在月を months に含む行 / NEXT: どの行にも該当しない月は「次に始まる行」
  const nowIndex =
    currentMonth === null
      ? -1
      : scheduleItems.findIndex((item) => item.months.includes(currentMonth));
  let nextIndex = -1;
  if (currentMonth !== null && nowIndex === -1) {
    let minDiff = Infinity;
    scheduleItems.forEach((item, index) => {
      for (const m of item.months) {
        const diff = (m - currentMonth + 12) % 12;
        if (diff < minDiff) {
          minDiff = diff;
          nextIndex = index;
        }
      }
    });
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* ローディングオーバーレイ（初回訪問時のみ。ページ本体は常にレンダリングする） */}
      {showLoader && <LoadingScreen progress={progress} hiding={!isLoading} />}

      {/* ヒーローセクション */}
      <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={basePath + "/assets/home/hero.webp"}
            alt="サークル活動の様子"
            fill
            className="object-cover w-full h-full hero-kenburns"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        </div>

        {/* 左下揃えのヒーローコンテンツ（mono ラベル → h1 → 罫線+メタ行 の順に入場） */}
        <div className="relative z-10 flex h-full items-end">
          <div className="max-w-6xl mx-auto px-5 md:px-8 w-full pb-20 md:pb-24">
            <p className="hero-enter font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/70 mb-6">
              NAGAOKA UNIVERSITY OF TECHNOLOGY — ROBOCON PROJECT
            </p>
            <h1 className="hero-enter hero-enter-2 text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05]">
              やるぞ、<br />
              <span className="text-accent">ロボコン</span>
            </h1>
            <div className="hero-enter hero-enter-3 mt-10 pt-5 border-t border-white/25 flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
              <p className="text-white/85 font-medium tracking-wide">
                長岡技術科学大学 ロボコンプロジェクト
              </p>
              <p className="font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/50">
                NHK ROBOCON → ABU ROBOCON
              </p>
            </div>
          </div>
        </div>

        {/* スクロールインジケータ */}
        <div className="absolute bottom-0 right-6 md:right-10 z-10 hidden md:flex flex-col items-center gap-3">
          <span
            className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/60"
            style={{ writingMode: 'vertical-rl' }}
          >
            Scroll
          </span>
          <span aria-hidden="true" className="w-px h-16 bg-white/40" />
        </div>
      </section>

      {/* ニュースティッカー（Contentful 最新5件。取得できない場合は非表示） */}
      <NewsTicker />

      {/* 実績ストリップ */}
      <section className="border-y border-line bg-white">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {highlights.map((item, i) => (
              <Reveal
                key={`${item.year}-${item.label}`}
                delay={i * 80}
                className="py-7 md:py-9 sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <p className="font-mono text-xs tracking-[0.25em] text-accent mb-2">
                  {item.year} — {item.label}
                </p>
                <p className="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                  {item.result}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 大会の記録 */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <Reveal>
            <SectionHeading no="01" en="ON THE FIELD" title="大会の記録" className="mb-16" />
          </Reveal>

          {/* 非対称グリッド: 左にフィールド俯瞰を大きく、右に 2×2（クリックで拡大表示） */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            <Reveal className="col-span-2 md:row-span-2">
              <figure className="flex h-full flex-col">
                <button
                  type="button"
                  ref={(el) => { thumbRefs.current[0] = el; }}
                  onClick={() => openLightbox(0)}
                  aria-label={`拡大表示: ${fieldPhotos[0].caption}`}
                  className="spec-frame-light relative aspect-[3/2] w-full overflow-hidden cursor-zoom-in md:aspect-auto md:flex-1"
                >
                  <Image
                    src={basePath + fieldPhotos[0].src}
                    alt={fieldPhotos[0].alt}
                    fill
                    className="object-cover"
                  />
                </button>
                <figcaption className="mt-3 font-mono text-xs tracking-wider text-muted">
                  {fieldPhotos[0].fig} — {fieldPhotos[0].caption}
                </figcaption>
              </figure>
            </Reveal>
            {fieldPhotos.slice(1).map((photo, i) => (
              <Reveal key={photo.src} delay={(i + 1) * 60}>
                <figure className="flex h-full flex-col">
                  <button
                    type="button"
                    ref={(el) => { thumbRefs.current[i + 1] = el; }}
                    onClick={() => openLightbox(i + 1)}
                    aria-label={`拡大表示: ${photo.caption}`}
                    className="spec-frame-light relative aspect-[3/2] w-full overflow-hidden cursor-zoom-in"
                  >
                    <Image
                      src={basePath + photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                  <figcaption className="mt-3 font-mono text-xs tracking-wider text-muted">
                    {photo.fig} — {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <Reveal>
              <Link href="/activities" className="inline-flex items-center gap-3 border border-ink text-ink px-8 py-4 font-bold hover:bg-ink hover:text-white transition-colors">
                活動内容を見る
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* サークルについて */}
      <section id="about" className="py-20 md:py-28 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-16">
            <Reveal>
              <SectionHeading no="02" en="ABOUT" title="サークルについて" />
            </Reveal>
            <Reveal delay={100}>
              <p className="text-muted leading-relaxed text-lg md:pt-9">
                長岡技科大ロボコンプロジェクトは、NHK学生ロボコンでの優勝、そして世界大会であるABUロボコンへの出場を目指して活動しています。
                「機械」「回路」「制御」「運営」の4つの班に分かれ、それぞれの得意分野を活かして、1台のロボットを作り上げています。
              </p>
            </Reveal>
          </div>

          {/* 4班カード（モバイルは横 scroll-snap、md 以上はグリッド） */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 -mx-5 px-5 pb-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible">
            {[
              { name: '機械班', en: 'Mechanical', description: 'CADでの設計から加工まで。ロボットのカタチを一から作り上げます。', imgSrc: '/assets/home/kikai2.png' },
              { name: '回路班', en: 'Electrical', description: '基板設計や配線を行い、ロボットが動くための神経回路を繋ぎます。', imgSrc: '/assets/home/denshi.png' },
              { name: '制御班', en: 'Control', description: 'プログラミングを駆使して、ロボットに命を吹き込み、自在に操ります。', imgSrc: '/assets/home/seigyo.png' },
              { name: '運営班', en: 'Management', description: '広報やイベント企画など、ロボット製作以外の面からチームを支えます。', imgSrc: '/assets/home/syougaikatsudou.png' }
            ].map((team, i) => (
              <Reveal key={team.name} delay={i * 80} className="w-[84vw] shrink-0 snap-start md:w-auto">
                <div className="group hover-wire relative h-96 overflow-hidden border border-line">
                  <Image
                    src={basePath + team.imgSrc}
                    alt={team.name}
                    fill
                    className="object-cover transition-transform duration-500 motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/85" />
                  {/* mono 番号ラベル */}
                  <span className="absolute top-4 left-4 font-mono text-xs tracking-[0.25em] uppercase text-white/80">
                    {String(i + 1).padStart(2, '0')} {team.en}
                  </span>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      {team.name}
                    </h3>
                    <p className="text-white/85 text-sm leading-relaxed">
                      {team.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 活動内容 */}
      <section className="py-20 md:py-28 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-16">
            <Reveal>
              <SectionHeading no="03" en="FIELD" title="活動のフィールド" />
            </Reveal>
            <Reveal delay={100}>
              <p className="text-muted leading-relaxed text-lg md:pt-9">
                本気で技術を競い合うロボコンへの挑戦。<br className="hidden md:block"/>
                そして、ものづくりの楽しさを伝える地域交流。どちらも私たちの大切な活動です。
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <Reveal>
              <div className="bg-white border border-line hover:border-ink transition-colors flex flex-col h-full">
                <div className="relative h-40 md:h-48 shrink-0 overflow-hidden border-b border-line">
                  <Image
                    src={basePath + '/assets/robocon2026/lineup.webp'}
                    alt="試合直前、機体の横に整列するチーム"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col flex-grow">
                  <span className="font-mono text-xs tracking-[0.25em] text-accent mb-6">FIELD 01</span>
                  <h3 className="text-2xl font-bold text-ink mb-4">ロボコンへの挑戦</h3>
                  <p className="text-muted mb-8 flex-grow leading-relaxed">
                    目指すはNHK学生ロボコン優勝、そして世界一。
                    毎年発表されるユニークな課題ルールに対し、チーム全員でアイデアを出し合い、独自のロボットを開発しています。
                  </p>
                  <Link href="/activities" className="group inline-flex items-center gap-2 font-bold text-ink hover:text-accent transition-colors">
                    大会実績を見る
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="bg-white border border-line hover:border-ink transition-colors flex flex-col h-full">
                <div className="relative h-40 md:h-48 shrink-0 overflow-hidden border-b border-line">
                  <Image
                    src={basePath + '/assets/home/hoikuen1.png'}
                    alt="子ども向けワークショップの様子"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col flex-grow">
                  <span className="font-mono text-xs tracking-[0.25em] text-accent mb-6">FIELD 02</span>
                  <h3 className="text-2xl font-bold text-ink mb-4">地域との繋がり</h3>
                  <p className="text-muted mb-8 flex-grow leading-relaxed">
                    「ものづくりって楽しい！」を伝えるために、地域のイベント参加や子ども向けのワークショップを開催しています。
                    技術を通じた交流を大切にしています。
                  </p>
                  <Link href="/activities" className="group inline-flex items-center gap-2 font-bold text-ink hover:text-accent transition-colors">
                    地域活動を見る
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* スケジュール */}
      <section className="py-20 md:py-28 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <Reveal>
            <SectionHeading no="04" en="SCHEDULE" title="年間スケジュール" className="mb-16" />
          </Reveal>
          {/* 左端の縦レール（Reveal に連動して上から伸びる） */}
          <Reveal className="relative">
            <span aria-hidden="true" className="wire-v absolute left-0 top-0 h-full" />
            <div className="border-y border-line divide-y divide-line pl-4 md:pl-8">
              {scheduleItems.map((item, i) => (
                <Reveal key={i} delay={i * 60}>
                  <div className="grid md:grid-cols-[9rem_14rem_1fr] gap-2 md:gap-8 py-6 px-2 md:px-4 hover:bg-white transition-colors">
                    <div className="font-mono text-accent tracking-wider">
                      {item.month}
                      {/* NOW / NEXT バッジ（クライアントマウント後に現在月から判定） */}
                      {i === nowIndex && (
                        <span className="ml-3 bg-accent px-2 py-0.5 text-xs text-white">NOW</span>
                      )}
                      {i === nextIndex && (
                        <span className="ml-3 border border-accent px-2 py-0.5 text-xs text-accent">NEXT</span>
                      )}
                    </div>
                    <h3 className="font-bold text-ink">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ニュース & SNS */}
      <NewsSection />
      <SnsSection />

      {/* スポンサーセクション */}
      <section id="supporters" className="py-20 md:py-28 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-16">
            <Reveal>
              <SectionHeading no="07" en="SUPPORTERS" title="サポーター" />
            </Reveal>
            <Reveal delay={100}>
              <p className="text-muted leading-relaxed text-lg md:pt-9">
                私たちの活動は、多くの企業様・団体様からのご支援によって支えられています。
              </p>
            </Reveal>
          </div>
        </div>

        {/* ロゴが横に流れる無限ループ（hover で一時停止） */}
        <Reveal delay={150}>
          <div className="border-y border-line bg-white py-10 overflow-hidden supporters-marquee-mask">
            <div className="supporters-marquee">
              {[...shuffledSupporters, ...shuffledSupporters].map((supporter, i) => (
                <div
                  key={`${supporter.src}-${i}`}
                  aria-hidden={i >= shuffledSupporters.length}
                  className="relative w-[140px] h-[64px] md:w-[160px] md:h-[72px] mx-8 md:mx-10 shrink-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                >
                  <Image
                    src={basePath + supporter.src}
                    alt={supporter.alt || supporter.name || 'Supporter'}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="max-w-6xl mx-auto px-5 md:px-8 mt-14">
          <Reveal>
            <Link href="/sponsorship" className="inline-flex items-center gap-3 border border-ink text-ink px-8 py-4 font-bold hover:bg-ink hover:text-white transition-colors">
              ご支援について
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* お問い合わせへの誘導 */}
      <section className="py-20 md:py-28 bg-ink">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="cta-panel relative px-6 py-14 md:px-14 md:py-20">
            {/* 背景の大型タイポ（パネル内でクリップする。cta-panel 自体に overflow-hidden を
                付けると上端のアクセント線が切れるため、内側のレイヤーでクリップする） */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <span className="select-none absolute -bottom-3 -right-2 md:-bottom-6 md:-right-4 font-display font-bold uppercase tracking-tight leading-none whitespace-nowrap text-white/5 text-7xl md:text-[10rem]">
                Join Our Team
              </span>
            </div>
            <div className="relative">
              <Reveal>
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-6">Contact / Recruit</p>
                <h2 className="font-display font-bold uppercase tracking-tight text-white text-5xl md:text-7xl mb-8">
                  Join Our Team
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed">
                  ロボット製作に興味がある方、私たちの活動をご支援いただける方。<br/>
                  まずはお気軽にお問い合わせください。
                </p>
              </Reveal>
              <Reveal delay={200}>
                <Link href="/contact" className="inline-flex items-center gap-3 bg-accent text-white px-8 py-4 font-bold text-lg hover:bg-white hover:text-ink transition-colors">
                  お問い合わせ・入部希望はこちら
                  <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 大会の記録ライトボックス（クリックで拡大。← → で前後、Escape で閉じる） */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`拡大表示: ${fieldPhotos[lightboxIndex].caption}`}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-ink/95 px-5 md:px-8"
          onClick={closeLightbox}
        >
          {/* 閉じる（右上） */}
          <button
            type="button"
            ref={closeButtonRef}
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            aria-label="閉じる"
            className="absolute top-5 right-5 md:top-6 md:right-8 p-2 font-mono text-xl leading-none text-white/70 transition-colors hover:text-white"
          >
            ✕
          </button>

          {/* 拡大画像 */}
          <div
            className="spec-frame-light relative h-[calc(100vh-11rem)] max-h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={basePath + fieldPhotos[lightboxIndex].src}
              alt={fieldPhotos[lightboxIndex].alt}
              fill
              className="object-contain"
            />
          </div>

          {/* キャプション + カウンタ + 前後ボタン */}
          <div
            className="flex w-full max-w-5xl flex-wrap items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-xs tracking-wider text-white/70">
              {fieldPhotos[lightboxIndex].fig} — {fieldPhotos[lightboxIndex].caption}
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.25em] text-white/50">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(fieldPhotos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={showPrevPhoto}
                aria-label="前の写真"
                className="h-10 w-10 border border-white/30 text-white transition-colors hover:bg-white hover:text-ink"
              >
                ←
              </button>
              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="次の写真"
                className="h-10 w-10 border border-white/30 text-white transition-colors hover:bg-white hover:text-ink"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
