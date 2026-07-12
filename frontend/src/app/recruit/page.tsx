'use client';

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const teams = [
  {
    name: '機械班',
    en: 'Mechanical',
    imgSrc: '/assets/home/kikai2.png',
    description: 'ロボットの骨格を作る班です。CADソフトを使って設計し、旋盤やフライス盤などの工作機械で部品を加工します。「形にする」喜びを最前線で感じられます。',
    skills: ['CAD設計 (Fusion 360 など)', '機械加工・切削', '3Dプリンタ・レーザー加工'],
    welcome: '機構設計・構造解析・加工に興味がある人向き',
  },
  {
    name: '回路班',
    en: 'Electrical',
    imgSrc: '/assets/home/denshi.png',
    description: 'モーターやセンサーを動かすための電子回路を設計・製作する班です。基板設計からはんだ付けまで、ロボットの「神経系」を担います。',
    skills: ['回路設計・基板設計 (KiCad など)', 'マイコン (STM32 など)', 'はんだ付け・電装'],
    welcome: '電気・電子回路の設計や、モータ駆動・センサ回路に興味がある人向き',
  },
  {
    name: '制御班',
    en: 'Control',
    imgSrc: '/assets/home/seigyo.png',
    description: 'ロボットが自律的に動くためのソフトウェアを書く班です。センサーのデータを処理し、モーターを制御するプログラムを組み上げます。',
    skills: ['組み込み C/C++', 'ROS / Linux', '制御理論・画像処理'],
    welcome: '組み込み・制御アルゴリズム・自律動作の実装に興味がある人向き',
  },
  {
    name: '運営班',
    en: 'Management',
    imgSrc: '/assets/home/syougaikatsudou.png',
    description: '広報・スポンサー対応・イベント企画など、チーム全体を支える班です。ロボット製作以外のスキルでもチームに貢献できます。',
    skills: ['広報・SNS運用', 'デザイン・映像制作', 'スポンサー・渉外'],
    welcome: '広報・渉外・チーム運営でプロジェクトを動かしたい人向き',
  },
];

// 「入ってできること」の 3 項目（番号は mono ラベルとして表示）
const experiences = [
  {
    no: '01',
    title: '本物の大会に出る',
    desc: 'NHK学生ロボコンという全国規模の大会に、チームの一員として挑戦できます。製作したロボットが大舞台で動く瞬間は格別です。',
  },
  {
    no: '02',
    title: '実践的な技術を身につける',
    desc: '授業では学べない実践的な技術——設計・加工・回路・プログラミング——を実際のものづくりを通じて身につけられます。就活・院試でも活きるスキルが得られます。',
  },
  {
    no: '03',
    title: '仲間と本気で挑む',
    desc: '学年・学科を超えたチームで、同じ目標に向かって取り組む経験は、大学生活の大きな財産になります。',
  },
];

// 入部の流れ
const steps = [
  { step: 'STEP 1', title: '新歓イベントに参加', desc: '毎年4月に開催する新入生歓迎会に参加してください。作業室の見学や他のメンバーとの交流ができます。' },
  { step: 'STEP 2', title: '希望班を決めて入部', desc: 'このページの班紹介を参考に、入りたい班を決めて入部手続きをします。' },
  { step: 'STEP 3', title: 'ロボット製作スタート', desc: '即戦力として現場に入ります。メンバー全員で実際のロボット製作を進めていきます。' },
];

const faqs = [
  {
    q: '初心者でも入れますか？',
    a: 'もちろんです！入部時点での知識・経験は一切問いません。メンバー同士で学び合いながら進めていきます。高専ロボコン経験者も歓迎です。',
  },
  {
    q: '活動日はいつですか？',
    a: '平日・休日ともに作業室を利用できます。試験前や就活時期など、学業との両立を最優先しています。自分のペースで参加できます。',
  },
  {
    q: '掛け持ち（他サークル兼部）はできますか？',
    a: 'できます。実際に他のサークルや部活と掛け持ちしているメンバーも多くいます。',
  },
  {
    q: 'どの班に入るか決めていなくても大丈夫ですか？',
    a: '入部前にある程度決めておくことを推奨しています。このページの班紹介を参考に、新歓イベントで他のメンバーと話しながら決めてください。',
  },
  {
    q: '費用はかかりますか？',
    a: '部費が必要です。詳細はお問い合わせください。機材・工具類は部が所有しているものを使用できます。',
  },
  {
    q: '大学院生でも入れますか？',
    a: '申し訳ありませんが、NHK学生ロボコンの参加資格が学部生に限られているため、大学院生の入部はお断りしています。学部在学中にぜひご参加ください。',
  },
];

// Discord ブランドアイコン（ボタンは ink ベースにし、アイコンのみブランド色 #5865F2 を保持）
function DiscordIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
  );
}

export default function RecruitPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main>

      {/* ヒーロー */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink">
        <div className="absolute inset-0 z-0">
          <Image
            src={basePath + "/assets/robocon2026/pit-walk.webp"}
            alt="大会ピットへ向かうメンバー"
            fill
            className="object-cover object-[70%_center]"
            priority
          />
          {/* 右側の人物を活かし、文字が乗る左側だけグラデーションで暗くする */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/10" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-40 md:px-8 md:pb-28 md:pt-48">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-accent">Recruitment</p>
          <h1 className="mb-8 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl">
            新入生の<br />
            <span className="text-accent">君へ</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/70">
            ロボットで、本気で世界を目指す。<br />
            長岡技科大ロボコンプロジェクトへようこそ。
          </p>
          <a
            href="https://discord.gg/ad9K7Sx985"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-none border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            <DiscordIcon size={16} />
            Discord サーバーに参加
          </a>
        </div>
      </section>

      {/* 01 ロボコンプロジェクトとは */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="01" en="ABOUT" title="ロボコンプロジェクトとは" />
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 max-w-3xl space-y-6 text-base leading-relaxed text-muted md:text-lg">
              <p>
                私たちは、NHK学生ロボコンでの<strong className="font-bold text-ink">優勝</strong>、そして世界大会である
                <strong className="font-bold text-ink">ABUロボコン</strong>への出場を目標に掲げる、長岡技術科学大学の学生団体です。
              </p>
              <p>
                毎年1から設計・製作するロボットは、機械・電気・ソフトウェアのすべてが絡み合う複雑なシステムです。
                「機械班」「回路班」「制御班」「運営班」の4つの班が互いに連携し、一台のロボットを完成させます。
              </p>
              <p>
                大学で学ぶ知識を実際のものづくりで試せる場所。それがロボコンプロジェクトです。
                経験・学年・学科は問いませんが、<strong className="font-bold text-ink">本気で勝ちにいく覚悟のある人</strong>を求めています。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 入ってできること */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="02" en="EXPERIENCE" title="入ってできること" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {experiences.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80}>
                <div className="h-full border border-line bg-white p-8 transition-colors hover:border-ink">
                  <p className="font-mono text-xs tracking-[0.25em] text-accent">{item.no}</p>
                  <h3 className="mt-5 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 班紹介 */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="03" en="TEAMS" title="4つの班" />
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              自分の興味・得意に合った班を選んで活動できます。入部時に希望班を伝えてください。
            </p>
          </Reveal>
          {/* モバイルは横スクロール（scroll-snap）、md 以上は 2 カラムグリッド */}
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {teams.map((team, idx) => (
              <Reveal key={team.name} delay={(idx % 2) * 80} className="w-[84vw] shrink-0 snap-start md:w-auto">
                <div className="h-full border border-line bg-white transition-colors hover:border-ink">
                  <div className="relative h-44 w-full border-b border-line">
                    <Image
                      src={basePath + team.imgSrc}
                      alt={team.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{team.en}</p>
                    <h3 className="mt-2 text-2xl font-bold text-ink">{team.name}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{team.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {team.skills.map((s) => (
                        <span key={s} className="border border-line bg-paper px-3 py-1 text-xs text-ink">{s}</span>
                      ))}
                    </div>
                    <p className="mt-5 text-xs font-bold text-accent">✓ {team.welcome}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 入部の流れ */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="04" en="PROCESS" title="入部の流れ" />
          </Reveal>
          {/* 左の縦レール（.wire-v）が Reveal に連動して上から伸びる */}
          <Reveal className="relative mt-10">
            <div aria-hidden="true" className="wire-v absolute left-0 top-0 h-full" />
            <div className="border-t border-line pl-6 md:pl-10">
              {steps.map((s, idx) => (
                <Reveal key={idx} delay={idx * 80}>
                  <div className="grid gap-2 border-b border-line py-8 transition-colors hover:bg-white md:grid-cols-[10rem_16rem_1fr] md:gap-8 md:px-4">
                    <span className="font-mono text-sm tracking-[0.25em] text-accent">{s.step}</span>
                    <h3 className="text-xl font-bold text-ink">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 FAQ */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="05" en="FAQ" title="よくある質問" />
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 divide-y divide-line border-b border-t border-line">
              {faqs.map((faq, idx) => (
                <div key={idx}>
                  <button
                    className="flex w-full items-center justify-between gap-4 px-2 py-6 text-left transition-colors hover:bg-white md:px-4"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span className="flex items-start gap-4 font-bold text-ink">
                      <span className="flex-shrink-0 font-mono text-accent">Q.</span>
                      {faq.q}
                    </span>
                    <svg
                      className={`h-5 w-5 flex-shrink-0 text-muted transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFaq === idx && (
                    <div className="flex items-start gap-4 px-2 pb-6 text-sm leading-relaxed text-muted md:px-4">
                      <span className="flex-shrink-0 font-mono font-bold text-accent">A.</span>
                      <span>{faq.a}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="cta-panel p-8 md:p-14">
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-accent">Join Us</p>
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-5xl">
                ロボコンで勝ちたい人、待っています。
              </h2>
              <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/70">
                経験・スキルは問いません。<br />
                本気でロボコンに挑みたい気持ちがあれば、ぜひ連絡してください。
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://discord.gg/ad9K7Sx985"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-none border border-white/30 bg-white/10 px-8 py-4 font-bold text-white transition-colors hover:bg-white/20"
                >
                  <DiscordIcon size={20} />
                  Discord サーバーに参加
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-3 border border-white/30 px-8 py-4 font-bold text-white transition-colors hover:bg-white hover:text-ink"
                >
                  団体概要を見る
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
