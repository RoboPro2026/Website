"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const faqs = [
  {
    question: "プログラミングやロボット製作の未経験者でも大丈夫ですか？",
    answer: "はい。入部前の製作経験は問いません。講習会や班での作業を通じて、設計・加工・プログラミングを学べます。"
  },
  {
    question: "部費はかかりますか？",
    answer: "部費は年度によって異なり、2025年度は10,000円でした。今年度の金額はお問い合わせください。合宿・遠征には別途費用がかかる場合があります。"
  },
  {
    question: "活動頻度はどのくらいですか？",
    answer: "週3〜4回程度で、班や時期によって異なります。大会前は活動日が増えることがあります。"
  },
  {
    question: "兼部は可能ですか？",
    answer: "可能です。他のサークルやアルバイトと掛け持ちしているメンバーもいます。大会前は作業が増えるため、予定の調整が必要です。"
  },
  {
    question: "見学はいつでもできますか？",
    answer: "見学は随時受け付けています。不在の場合があるため、事前にメールかSNSのDMで日時をご相談ください。"
  }
];

// 装飾用の英字モノラベル（データ配列とは独立に管理）
const contestLabels = ['NHK ROBOCON', 'ABU ROBOCON'];
const teamLabels = ['MECHANICAL', 'CIRCUIT', 'CONTROL', 'MANAGEMENT'];

// NHK学生ロボコン2026の大会写真。
const storySteps = [
  {
    src: '/assets/robocon2026/field.webp',
    label: '01 — FIELD',
    alt: 'NHK学生ロボコンの競技フィールド全景',
    caption: '競技フィールド',
  },
  {
    src: '/assets/robocon2026/pit-walk.webp',
    label: '02 — TO THE PIT',
    alt: 'ピットへ向かうメンバーの後ろ姿',
    caption: 'ピットへ',
  },
  {
    src: '/assets/robocon2026/pit-robots.webp',
    label: '03 — MACHINES',
    alt: 'ピットに並ぶ2台のロボット',
    caption: '出場機体',
  },
  {
    src: '/assets/robocon2026/pilot.webp',
    label: '04 — PILOT',
    alt: 'コントローラを握る操縦者',
    caption: '操縦席',
  },
  {
    src: '/assets/robocon2026/lineup.webp',
    label: '05 — LINEUP',
    alt: '試合直前、機体の横に整列するチーム',
    caption: '試合前',
  },
];

// 地域との繋がりの写真キャプション（communityImages と同順で管理する装飾ラベル）
const communityFigures = [
  { fig: 'FIG. 01 — MEETING', alt: '地元企業との交流会' },
  { fig: 'FIG. 02 — KINDERGARTEN', alt: '幼稚園でのロボット体験' },
  { fig: 'FIG. 03 — LOCAL EVENT', alt: '地域イベントでの展示' },
];

// 大会写真のギャラリー。
function CompetitionStory({ basePath }: { basePath: string }) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading no="01" en="COMPETITION" title="大会の記録" />
          <p className="mt-6 text-muted">NHK学生ロボコン2026</p>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          {storySteps.map((step) => (
            <figure key={step.label}>
              <div className="spec-frame relative aspect-[4/3]">
                <Image
                  src={basePath + step.src}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent">{step.label}</span>
                <p className="mt-2 text-muted">{step.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ActivitiesPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const communityImages = [
    basePath + '/assets/home/meeting.png',
    basePath + '/assets/home/hoikuen1.png',
    basePath + '/assets/home/event1.png',
  ];

  const teams = [
    {
      name: '機械班',
      description: '3DCADでの機体設計、工作機械での部品加工、組み立てを担当します。',
      imageUrl: basePath + "/assets/home/hero.webp"
    },
    {
      name: '回路班',
      description: 'モータードライバやセンサー基板など、機体に載せる電子回路を設計・製作します。',
      imageUrl: basePath + "/assets/home/denshi.png"
    },
    {
      name: '制御班',
      description: 'マイコンのプログラミングや画像認識など、ロボットを動かすソフトウェアを開発します。',
      imageUrl: basePath + "/assets/home/seigyo.png"
    },
    {
      name: '運営班',
      description: 'スポンサー対応、広報、会計などを担当します。',
      imageUrl: basePath + "/assets/home/syougaikatsudou.png"
    }
  ];

  const contests = [
    {
      name: 'NHK学生ロボコン',
      description: '全国の大学が参加するロボットコンテストです。毎年発表される競技課題に合わせて機体を製作します。',
      imageUrl: basePath + "/assets/home/nhk.png",
      alt: "NHK学生ロボコン ロゴ",
    },
    {
      name: 'ABUロボコン',
      description: 'アジア・太平洋地域の代表チームが出場する国際大会です。NHK学生ロボコンで優勝し、日本代表として出場することを目指しています。',
      imageUrl: basePath + "/assets/home/abu.png",
      alt: "ABUロボコン ロゴ",
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <main>

        {/* ページヘッダー */}
        <header className="pt-36 pb-14 md:pt-44 md:pb-20 border-b border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">Activities</p>
              <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-ink">活動内容</h1>
              <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
                NHK学生ロボコンに向けた機体製作を中心に、地域イベントでの展示や地元企業との交流を行っています。
              </p>
            </Reveal>
          </div>
        </header>

        {/* 大会写真 */}
        <CompetitionStory basePath={basePath} />

        {/* 地域との繋がり */}
        <section className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="02" en="COMMUNITY" title="地域交流" />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted">
                地元企業との交流会や、地域イベントでのロボット展示に参加しています。幼稚園の卒園行事では、子どもたちにロボットを体験してもらいました。
              </p>
            </Reveal>
            <div className="mt-12 grid md:grid-cols-3 gap-5 md:gap-6">
              {communityImages.map((src, index) => (
                <Reveal key={src} delay={index * 80}>
                  <figure>
                    <div className="spec-frame relative aspect-[4/3]">
                      <Image
                        src={src}
                        alt={communityFigures[index].alt}
                        fill
                        sizes="(min-width: 768px) 23rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 font-mono text-xs tracking-[0.25em] uppercase text-muted">
                      {communityFigures[index].fig}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 目標とする大会 */}
        <section className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="03" en="TARGET COMPETITIONS" title="目標とする大会" />
            </Reveal>
            <div className="mt-16 space-y-20 md:space-y-24">
              {contests.map((contest, index) => (
                <Reveal key={contest.name} delay={80}>
                  <div className={`flex flex-col gap-10 md:gap-14 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                    <div className="md:w-1/2">
                      <Image src={contest.imageUrl} alt={contest.alt} width={500} height={300} className="border border-line object-cover w-full h-64 md:h-80" />
                    </div>
                    <div className="md:w-1/2">
                      <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">{contestLabels[index]}</p>
                      <h3 className="mt-3 text-3xl font-bold tracking-tight text-ink pb-4 border-b border-line">{contest.name}</h3>
                      <p className="mt-6 text-lg leading-relaxed text-muted">{contest.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 各班の紹介 */}
        <section id="teams" className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="04" en="OUR TEAMS" title="各班の紹介" />
            </Reveal>
            <div className="mt-16 space-y-20 md:space-y-24">
              {teams.map((team, index) => (
                <Reveal key={team.name} delay={80}>
                  <div className={`flex flex-col gap-10 md:gap-14 ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                    <div className="md:w-1/2">
                      <Image src={team.imageUrl} alt={team.name} width={500} height={350} className="border border-line object-cover h-64 md:h-80 w-full" />
                    </div>
                    <div className="md:w-1/2 flex flex-col justify-center">
                      <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">{teamLabels[index]}</p>
                      <h3 className="mt-3 text-3xl font-bold tracking-tight text-ink">{team.name}</h3>
                      <p className="mt-6 text-lg leading-relaxed text-muted">{team.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ セクション */}
        <section id="faq" className="py-20 md:py-28 border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="05" en="FAQ" title="よくある質問" />
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-12 border-y border-line divide-y divide-line">
                {faqs.map((faq, index) => (
                  <div key={index} className="hover:bg-white transition-colors">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-3 md:px-4 py-6 text-left flex items-center justify-between gap-6 focus:outline-none"
                      aria-expanded={openFaqIndex === index}
                    >
                      <span className="text-lg font-bold text-ink">Q. {faq.question}</span>
                      <span className="flex-shrink-0 font-mono text-xl text-accent" aria-hidden="true">
                        {openFaqIndex === index ? '−' : '+'}
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="px-3 md:px-4 pb-6 text-muted leading-relaxed">
                        <div className="flex gap-3">
                          <span className="font-bold text-accent flex-shrink-0">A.</span>
                          <span>{faq.answer}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            {/* 新入生向け導線 */}
            <Reveal delay={150}>
              <div className="mt-12">
                <Link href="/recruit" className="inline-flex items-center gap-3 border border-ink text-ink px-8 py-4 font-bold hover:bg-ink hover:text-white transition-colors">
                  新入生の方はこちら
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

      </main>
    </div>
  );
}
