"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const faqs = [
  {
    question: "プログラミングやロボット製作の未経験者でも大丈夫ですか？",
    answer: "はい、未経験者も大歓迎です！現在のメンバーも多くが未経験からスタートしています。先輩による講習会や、チーム内でのサポート体制が整っていますので、安心してご参加ください。"
  },
  {
    question: "部費はかかりますか？",
    answer: "年度によって異なります。例として2025年度は10000円です。また、合宿や遠征などの際には別途、実費負担が発生する場合があります。"
  },
  {
    question: "活動頻度はどのくらいですか？",
    answer: "大会の時期や班によって異なりますが、基本的には週3〜4回程度活動しています。大会直前は活動日が増えることもありますが、学業との両立ができるよう柔軟に対応しています。"
  },
  {
    question: "兼部は可能ですか？",
    answer: "可能です。実際に他のサークルやアルバイトと掛け持ちしているメンバーもいます。ただし、大会前などは忙しくなるため、ご自身でのスケジュール管理が重要になります。"
  },
  {
    question: "見学はいつでもできますか？",
    answer: "はい、見学は随時受け付けています！事前にSNSのDMやメールでご連絡いただければ、活動場所への案内や詳しい説明が可能です。飛び入りも歓迎ですが、活動していない時間帯もあるため事前連絡をおすすめします。"
  }
];

// 装飾用の英字モノラベル（データ配列とは独立に管理）
const contestLabels = ['NHK ROBOCON', 'ABU ROBOCON'];
const teamLabels = ['MECHANICAL', 'CIRCUIT', 'CONTROL', 'MANAGEMENT'];

export default function ActivitiesPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const challengeImages = [
    basePath + '/assets/home/robo2.png',
    basePath + '/assets/home/robo1.png',
    basePath + '/assets/home/robo4.png',
    basePath + '/assets/home/robo5.png',
  ];
  const communityImages = [
    basePath + '/assets/home/meeting.png',
    basePath + '/assets/home/hoikuen1.png',
    basePath + '/assets/home/event1.png',
  ];

  const teams = [
    {
      name: '機械班',
      description: 'ロボットの"身体"を作るエキスパート。3DCADによる設計から、工作機械を駆使した部品製作まで、アイデアを物理的な形にする役割を担います。',
      imageUrl: basePath + "/assets/home/hero.webp"
    },
    {
      name: '回路班',
      description: 'ロボットの"神経"を司る電子回路のプロフェッショナル。モータードライバやセンサー基板の設計・製作を行い、ロボットに命を吹き込みます。',
      imageUrl: basePath + "/assets/home/denshi.png"
    },
    {
      name: '制御班',
      description: 'ロボットの"頭脳"を開発するプログラマー集団。マイコンのプログラミングやAIによる画像認識など、ソフトウェアでロボットの動きを制御します。',
      imageUrl: basePath + "/assets/home/seigyo.png"
    },
    {
      name: '運営班',
      description: 'プロジェクト全体を支える縁の下の力持ち。スポンサー渉外、広報活動、会計管理など、円滑なプロジェクト運営に不可欠な役割を担います。',
      imageUrl: basePath + "/assets/home/syougaikatsudou.png"
    }
  ];

  const contests = [
    {
      name: 'NHK学生ロボコン',
      description: 'NHKが主催する、全国の大学が参加するロボットコンテストです。毎年異なる競技課題が設定され、学生たちの独創的なアイデアと技術力が試されます。この大会で優勝したチームが、日本代表としてABUロボコンへの出場権を得ます。',
      imageUrl: basePath + "/assets/home/nhk.png",
      alt: "NHK学生ロボコン ロゴ",
    },
    {
      name: 'ABUロボコン',
      description: 'アジア・太平洋地域の放送局が共同で制作する国際的なロボットコンテストです。各国の国内大会を勝ち抜いた代表チームが一堂に会し、技術力とアイデアを競い合います。私たちにとって、世界一を目指すための最高の舞台です。',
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
                私たちの活動のフィールドは、ロボットコンテストだけではありません。<br/>
                技術を研鑽し、地域と繋がり、未来を創造する様々な活動を行っています。
              </p>
            </Reveal>
          </div>
        </header>

        {/* --- 全幅スライドショーセクション --- */}
        <section className="relative w-full h-[70vh] overflow-hidden bg-ink">
          <div className="sliding-background">
            {[...challengeImages, ...challengeImages].map((src, index) => (
              <div key={index} className="slide-image" style={{ backgroundImage: `url(${src})` }} />
            ))}
          </div>
          <div className="content-overlay">
            <div className="w-full max-w-6xl px-5 md:px-8 text-left">
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">Competition</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">大会への挑戦</h2>
              <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/80">
                私たちの活動の中核は、NHK学生ロボコンと、その先にあるABUアジア・太平洋ロボットコンテストでの優勝です。毎年変わる競技課題に対し、アイデアと技術力で挑戦しています。
              </p>
            </div>
          </div>
        </section>

        <section className="relative w-full h-[70vh] overflow-hidden bg-ink">
          <div className="sliding-background-reverse">
            {[...communityImages, ...communityImages].map((src, index) => (
              <div key={index} className="slide-image" style={{ backgroundImage: `url(${src})` }} />
            ))}
          </div>
          <div className="content-overlay">
            <div className="w-full max-w-6xl px-5 md:px-8 text-left">
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">Community</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">地域との繋がり</h2>
              <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/80">
                私たちは、ものづくりの楽しさを地域社会と分かち合う活動にも力を入れています。地元の企業との交流会を通じて技術的な知見を深めたり、幼稚園の卒園行事に参加して、子どもたちにロボットに触れる機会を提供したりしています。
              </p>
            </div>
          </div>
        </section>

        {/* 目標とする大会 */}
        <section className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <Reveal>
              <SectionHeading no="01" en="TARGET COMPETITIONS" title="目標とする大会" />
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
              <SectionHeading no="02" en="OUR TEAMS" title="各班の紹介" />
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
              <SectionHeading no="03" en="FAQ" title="よくある質問" />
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
          </div>
        </section>

      </main>
    </div>
  );
}
