"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import NewsSection from "@/components/sections/NewsSection";
import SnsSection from "@/components/sections/SnsSection";
import LoadingScreen from "@/components/LoadingScreen";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { activeSupporters, type Supporter } from "@/lib/sponsors";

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

// 大会の記録（NHK学生ロボコン2026 の写真。field は左の大判に使う）
const fieldPhotos = [
  { src: '/assets/robocon2026/pilot.webp', fig: 'FIG. 02', caption: '操縦席', alt: 'コントローラを手にする操縦担当メンバーとTVカメラ' },
  { src: '/assets/robocon2026/lineup.webp', fig: 'FIG. 03', caption: '試合直前の整列', alt: '試合直前、機体の横に整列するチームメンバー' },
  { src: '/assets/robocon2026/pit-robots.webp', fig: 'FIG. 04', caption: 'ピットの機体', alt: 'ピットに置かれた2台の機体' },
  { src: '/assets/robocon2026/pit-walk.webp', fig: 'FIG. 05', caption: 'ピットへ向かうメンバー', alt: '工具ベルトを身に着けピットへ向かうメンバーの後ろ姿' },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffledSupporters, setShuffledSupporters] = useState<Supporter[]>([]);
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
            className="object-cover w-full h-full"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        </div>

        {/* 左下揃えのヒーローコンテンツ */}
        <div className="relative z-10 flex h-full items-end">
          <div className="max-w-6xl mx-auto px-5 md:px-8 w-full pb-20 md:pb-24">
            <p className="font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/70 mb-6">
              NAGAOKA UNIVERSITY OF TECHNOLOGY — ROBOCON PROJECT
            </p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05]">
              やるぞ、<br />
              <span className="text-accent">ロボコン</span>
            </h1>
            <div className="mt-10 pt-5 border-t border-white/25 flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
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

          {/* 非対称グリッド: 左にフィールド俯瞰を大きく、右に 2×2 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            <Reveal className="col-span-2 md:row-span-2">
              <figure className="flex h-full flex-col">
                <div className="spec-frame-light relative aspect-[3/2] overflow-hidden md:aspect-auto md:flex-1">
                  <Image
                    src={basePath + '/assets/robocon2026/field.webp'}
                    alt="NHK学生ロボコンの競技フィールド。試合中の2台の機体"
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-xs tracking-wider text-muted">
                  FIG. 01 — 競技フィールド俯瞰
                </figcaption>
              </figure>
            </Reveal>
            {fieldPhotos.map((photo, i) => (
              <Reveal key={photo.src} delay={(i + 1) * 60}>
                <figure className="flex h-full flex-col">
                  <div className="spec-frame-light relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={basePath + photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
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
              {[
                { month: '4-5月', title: '新歓・チーム結成', desc: '新入生を迎え、新たなチーム体制でスタートします。' },
                { month: '6月', title: 'NHK学生ロボコン', desc: '国内予選。これまでの成果をぶつける最大の舞台です。' },
                { month: '8月', title: 'ABUロボコン', desc: '世界大会。各国の代表と技術を競い合います。' },
                { month: '10-3月', title: '技術継承・開発', desc: '次年度に向けた基礎研究や講習会を行います。' },
              ].map((item, i) => (
                <Reveal key={i} delay={i * 60}>
                  <div className="grid md:grid-cols-[9rem_14rem_1fr] gap-2 md:gap-8 py-6 px-2 md:px-4 hover:bg-white transition-colors">
                    <div className="font-mono text-accent tracking-wider">{item.month}</div>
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
    </div>
  );
}
