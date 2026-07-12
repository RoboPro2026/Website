'use client';

import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const achievements = [
  { year: '2025', details: ['東海地区交流ロボコンにてRohm株式会社様より特別賞受賞。'] },
  { year: '2024', details: ['NHK学生ロボコン2024にてベスト4および技術賞を受賞。'] },
  { year: '2021', details: ['NHK学生ロボコン2021にて優勝およびABUロボコン出場。'] },
  { year: '2020', details: ['オンライン！学ロボFESTIVALに参加。パナソニックシステムソリューションズジャパン株式会社様より特別賞を受賞。'] },
  { year: '2019', details: ['NHK学生ロボコン2019にてベスト8およびアイディア賞を受賞。', '東海地区交流ロボコンにて第3位入賞。', 'SummerRobotContestにて第3位入賞。'] },
  { year: '2018', details: ['NHK学生ロボコン2018に参加。', '東海地区交流ロボコンに参加。', 'SummerRobotContestにて優勝。'] },
  { year: '2017', details: ['NHK学生ロボコン2017に参加。'] },
  { year: '2016', details: ['NHK学生ロボコン2016にシード校として参加し、ベスト8。'] },
  { year: '2015', details: ['NHK大学ロボコン2015にてベスト16及び特別賞(トヨタ自動車株式会社様)を受賞。', '豪技！長岡ものづくりフェアに出展。'] },
  { year: '2014', details: ['NHK大学ロボコン2014にて準優勝及び特別賞(ローム株式会社様)を受賞。'] },
  { year: '2013', details: ['NHK大学ロボコン2013にてベスト4、技術賞、特別賞(株式会社ナガセ様)を受賞。'] },
  { year: '2012', details: ['第2回キャチロボバトルコンテストにて優勝。', 'NHK大学ロボコン2012にてベスト4及びアイディア賞を受賞。'] },
  { year: '2011', details: ['NHK大学ロボコン2011にて準優勝。'] },
  { year: '2010', details: ['NHK大学ロボコン2010にてベスト8。'] },
  { year: '2009', details: ['NHK大学ロボコン2009にてベスト8。'] },
  { year: '2008', details: ['NHK大学ロボコン2008にてベスト8。'] },
  { year: '2007', details: ['NHK大学ロボコン2007にて技術賞を受賞。'] },
  { year: '2006', details: ['NHK大学ロボコン2006にて特別賞(松下電器産業株式会社様)を受賞。'] },
  { year: '2005', details: ['第5回レスキューロボットコンテストにてレスキュー工学大賞、計測自動制御学会賞を受賞。'] },
  { year: '2004', details: ['NHK学ロボコン2004にて技術賞、特別賞(トヨタ自動車株式会社様)を受賞。'] },
  { year: '2003', details: ['NHK大学ロボコンに参加。'] },
  { year: '2002', details: ['第2回レスキューロボットコンテストにてグッドコンセプト賞を受賞。'] },
  { year: '2001', details: ['NHK大学ロボコン2002にて技術賞を受賞。'] },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <main>

        {/* ページヘッダー */}
        <header className="pt-36 pb-14 md:pt-44 md:pb-20 border-b border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">About</p>
              <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-ink">団体概要</h1>
              <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
                私たち長岡技術科学大学ロボコンプロジェクトの活動と歴史について
              </p>
            </Reveal>
          </div>
        </header>

        {/* 団体について */}
        <section id="about-us" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="01" en="WHO WE ARE" title="私たちについて" />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10 max-w-3xl space-y-6 text-lg text-muted leading-relaxed">
                <p>
                  長岡技術科学大学ロボコンプロジェクトは、NHK学生ロボコンやABUアジア・太平洋ロボットコンテストでの優勝を最終目標に掲げ、日々活動している学生団体です。
                  単にロボットを製作するだけでなく、その過程で得られる知識、技術、そしてチームワークを大切にしています。
                </p>
                <p>
                  私たちは、学年や専門分野を問わず、初心者から経験者まで、多様なバックグラウンドを持つメンバーが協力し合い、一つの目標に向かって切磋琢磨しています。
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 活動内容 */}
        <section id="activities" className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="02" en="WHAT WE DO" title="活動の柱" />
            </Reveal>
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <Reveal delay={60}>
                <div className="h-full bg-white border border-line p-8 md:p-10 hover:border-ink transition-colors">
                  <span className="font-mono text-xs tracking-[0.25em] text-accent">01</span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-ink">ロボット製作</h3>
                  <p className="mt-4 text-muted leading-relaxed">
                    大会のルールに基づき、毎年新しいロボットをゼロから設計・製作します。アイデア出しから設計、加工、組立、プログラミング、そしてテストまで、ロボット開発の全工程を学生主体で行います。
                  </p>
                </div>
              </Reveal>
              <Reveal delay={140}>
                <div className="h-full bg-white border border-line p-8 md:p-10 hover:border-ink transition-colors">
                  <span className="font-mono text-xs tracking-[0.25em] text-accent">02</span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-ink">班活動</h3>
                  <p className="mt-4 text-muted leading-relaxed">
                    活動は主に「機械班」「回路班」「制御班」「運営班」の4つの班に分かれて行われます。各班が専門性を高めつつ、連携を取ることで、複雑なロボットシステムを完成させます。
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div className="mt-12">
                <Link href="/activities" className="inline-flex items-center gap-3 border border-ink text-ink px-8 py-4 font-bold hover:bg-ink hover:text-white transition-colors">
                  各班の活動詳細を見る →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 年間行事 */}
        <section id="annual-events" className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="03" en="ANNUAL EVENTS" title="年間行事" />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-12 flex gap-4 md:gap-8">
                {/* Reveal（data-revealed）に連動して上から伸びる縦レール */}
                <div className="wire-v self-stretch flex-shrink-0" aria-hidden="true" />
                <div className="flex-1 min-w-0 border-y border-line divide-y divide-line">
                {[
                  { month: '4月', title: '新入生歓迎会', desc: '新しい仲間を迎え、活動内容を紹介します。' },
                  { month: '6月', title: 'NHK学生ロボコン', desc: '一年間の集大成。全国の大学とアイディア・技術を競い合います。' },
                  { month: '8月', title: 'ABUロボコン', desc: 'NHK学生ロボコンで優勝すると、日本代表として世界と戦います。' },
                  { month: '9月', title: '各種交流大会', desc: '新体制でのロボット製作が始まります。技術共有やチームビルディングを行います。' }
                ].map((event, idx) => (
                  <div key={idx} className="grid md:grid-cols-[8rem_1fr] gap-2 md:gap-8 py-6 px-3 md:px-4 hover:bg-white transition-colors">
                    <span className="font-mono text-lg text-accent">{event.month}</span>
                    <div>
                      <h3 className="text-xl font-bold text-ink">{event.title}</h3>
                      <p className="mt-1 text-muted leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 活動実績 */}
        <section id="achievements" className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="04" en="ACHIEVEMENTS" title="実績" />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-12 flex gap-4 md:gap-8">
                {/* Reveal（data-revealed）に連動して上から伸びる縦レール */}
                <div className="wire-v self-stretch flex-shrink-0" aria-hidden="true" />
                <div className="flex-1 min-w-0 border-y border-line divide-y divide-line">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex flex-col md:flex-row gap-2 md:gap-10 py-6 px-3 md:px-4 hover:bg-white transition-colors">
                    <span className="font-mono text-2xl md:text-3xl font-bold text-ink w-24 flex-shrink-0 leading-tight">
                      {achievement.year}
                    </span>
                    <ul className="space-y-2 md:pt-1">
                      {achievement.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-muted leading-relaxed">{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* メンバー募集 */}
        <section id="recruitment" className="bg-ink text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28">
            {/* フッター（bg-ink）との同化を防ぐ枠パネル */}
            <div className="cta-panel p-8 md:p-14">
            <Reveal>
              <SectionHeading no="05" en="JOIN US" title="メンバー募集" dark />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10 max-w-3xl">
                <p className="text-white/70 leading-relaxed">
                  長岡技術科学大学 学部1～4年生の全課程学生を募集中。<br/>
                  ロボットが好き、ものづくりが好きなら、経験は問いません。<br/>
                  一緒に世界を目指す仲間をお待ちしています。
                </p>
                <div className="mt-10 border border-white/15 p-6 md:p-8">
                  <h3 className="font-bold text-lg mb-4 text-accent">募集要項</h3>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li className="flex items-center gap-2">✓ 全学年・全学科対象</li>
                    <li className="flex items-center gap-2">✓ 初心者・未経験者大歓迎</li>
                    <li className="flex items-center gap-2">✓ 高専ロボコン経験者も歓迎</li>
                  </ul>
                </div>
                <div className="mt-10">
                  <Link href="/contact" className="inline-flex items-center gap-3 bg-accent text-white px-8 py-4 font-bold hover:bg-white hover:text-ink transition-colors">
                    お問い合わせはこちら
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
            </div>
          </div>
        </section>

      </main>

      {/* フッターはグローバルレイアウトで表示される想定 */}
    </div>
  );
}
