'use client';

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const teams = [
  {
    name: '機械班',
    en: 'Mechanical',
    color: 'orange',
    imgSrc: '/assets/home/kikai2.png',
    description: 'ロボットの骨格を作る班です。CADソフトを使って設計し、旋盤やフライス盤などの工作機械で部品を加工します。「形にする」喜びを最前線で感じられます。',
    skills: ['CAD設計 (Fusion 360 など)', '機械加工・切削', '3Dプリンタ・レーザー加工'],
    welcome: '機構設計・構造解析・加工に興味がある人向き',
  },
  {
    name: '回路班',
    en: 'Electrical',
    color: 'yellow',
    imgSrc: '/assets/home/denshi.png',
    description: 'モーターやセンサーを動かすための電子回路を設計・製作する班です。基板設計からはんだ付けまで、ロボットの「神経系」を担います。',
    skills: ['回路設計・基板設計 (KiCad など)', 'マイコン (STM32 など)', 'はんだ付け・電装'],
    welcome: '電気・電子回路の設計や、モータ駆動・センサ回路に興味がある人向き',
  },
  {
    name: '制御班',
    en: 'Control',
    color: 'blue',
    imgSrc: '/assets/home/seigyo.png',
    description: 'ロボットが自律的に動くためのソフトウェアを書く班です。センサーのデータを処理し、モーターを制御するプログラムを組み上げます。',
    skills: ['組み込み C/C++', 'ROS / Linux', '制御理論・画像処理'],
    welcome: '組み込み・制御アルゴリズム・自律動作の実装に興味がある人向き',
  },
  {
    name: '運営班',
    en: 'Management',
    color: 'green',
    imgSrc: '/assets/home/syougaikatsudou.png',
    description: '広報・スポンサー対応・イベント企画など、チーム全体を支える班です。ロボット製作以外のスキルでもチームに貢献できます。',
    skills: ['広報・SNS運用', 'デザイン・映像制作', 'スポンサー・渉外'],
    welcome: '広報・渉外・チーム運営でプロジェクトを動かしたい人向き',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', badge: 'bg-orange-500' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200', badge: 'bg-yellow-500' },
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-600',   border: 'border-blue-200',   badge: 'bg-blue-500'   },
  green:  { bg: 'bg-green-100',  text: 'text-green-600',  border: 'border-green-200',  badge: 'bg-green-500'  },
};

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

export default function RecruitPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800">
      <main className="fade-in">

        {/* ヒーローセクション */}
        <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
          <div className="absolute inset-0 z-0">
            <Image
              src={basePath + "/assets/home/hero.webp"}
              alt="活動の様子"
              fill
              className="object-cover opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-transparent to-stone-900/80" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-32">
            <p className="text-orange-400 font-bold tracking-widest text-sm uppercase mb-4">Recruitment</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              新入生の<br />
              <span className="text-orange-500">君へ</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-xl mx-auto mb-8">
              ロボットで、本気で世界を目指す。<br />
              長岡技科大ロボコンプロジェクトへようこそ。
            </p>
            <a 
              href="https://discord.gg/ad9K7Sx985" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5865F2] text-white text-sm font-medium hover:bg-[#4752C4] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
              Discord サーバーに参加
            </a>
          </div>
        </section>

        <div className="py-24 px-4 md:px-8 lg:px-16">
          <div className="max-w-5xl mx-auto">

            {/* ウェルカムメッセージ */}
            <section className="mb-24 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-orange-500 rounded-full block"></span>
                ロボコンプロジェクトとは
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  私たちは、NHK学生ロボコンでの<strong className="text-gray-900">優勝</strong>、そして世界大会である
                  <strong className="text-gray-900">ABUロボコン</strong>への出場を目標に掲げる、長岡技術科学大学の学生団体です。
                </p>
                <p>
                  毎年1から設計・製作するロボットは、機械・電気・ソフトウェアのすべてが絡み合う複雑なシステムです。
                  「機械班」「回路班」「制御班」「運営班」の4つの班が互いに連携し、一台のロボットを完成させます。
                </p>
                <p>
                  大学で学ぶ知識を実際のものづくりで試せる場所。それがロボコンプロジェクトです。
                  経験・学年・学科は問いませんが、<strong className="text-gray-900">本気で勝ちにいく覚悟のある人</strong>を求めています。
                </p>
              </div>
            </section>

            {/* 入ってできること */}
            <section className="mb-24">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">入ってできること</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: (
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                      </svg>
                    ),
                    color: 'orange',
                    title: '本物の大会に出る',
                    desc: 'NHK学生ロボコンという全国規模の大会に、チームの一員として挑戦できます。製作したロボットが大舞台で動く瞬間は格別です。',
                  },
                  {
                    icon: (
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                      </svg>
                    ),
                    color: 'blue',
                    title: '実践的な技術を身につける',
                    desc: '授業では学べない実践的な技術——設計・加工・回路・プログラミング——を実際のものづくりを通じて身につけられます。就活・院試でも活きるスキルが得られます。',
                  },
                  {
                    icon: (
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    ),
                    color: 'green',
                    title: '仲間と本気で挑む',
                    desc: '学年・学科を超えたチームで、同じ目標に向かって取り組む経験は、大学生活の大きな財産になります。',
                  },
                ].map((item) => {
                  const c = colorMap[item.color];
                  return (
                    <div key={item.title} className={`bg-white p-8 rounded-2xl shadow-sm border ${c.border} hover:shadow-md transition-shadow`}>
                      <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-6 ${c.text}`}>
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 班紹介 */}
            <section className="mb-24">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center">4つの班</h2>
              <p className="text-gray-600 text-center mb-12">自分の興味・得意に合った班を選んで活動できます。入部時に希望班を伝えてください。</p>
              <div className="grid md:grid-cols-2 gap-8">
                {teams.map((team) => {
                  const c = colorMap[team.color];
                  return (
                    <div key={team.name} className={`bg-white rounded-2xl shadow-sm border ${c.border} overflow-hidden hover:shadow-md transition-shadow`}>
                      <div className="relative h-40 w-full">
                        <Image
                          src={basePath + team.imgSrc}
                          alt={team.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-5">
                          <span className={`text-xs font-bold tracking-wider ${c.text} bg-white/90 px-2 py-0.5 rounded-full`}>{team.en}</span>
                          <h3 className="text-2xl font-bold text-white mt-1">{team.name}</h3>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">{team.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {team.skills.map((s) => (
                            <span key={s} className={`text-xs px-3 py-1 rounded-full ${c.bg} ${c.text} font-medium`}>{s}</span>
                          ))}
                        </div>
                        <p className={`text-xs font-bold ${c.text}`}>✓ {team.welcome}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 入部の流れ */}
            <section className="mb-24">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-12 text-center">入部の流れ</h2>
              <div className="max-w-2xl mx-auto relative pl-8 border-l-2 border-stone-200 space-y-12">
                {[
                  { step: 'STEP 1', title: '新歓イベントに参加', desc: '毎年4月に開催する新入生歓迎会に参加してください。作業室の見学や他のメンバーとの交流ができます。' },
                  { step: 'STEP 2', title: '希望班を決めて入部', desc: 'このページの班紹介を参考に、入りたい班を決めて入部手続きをします。' },
                  { step: 'STEP 3', title: 'ロボット製作スタート', desc: '即戦力として現場に入ります。メンバー全員で実際のロボット製作を進めていきます。' },
                ].map((s, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[41px] top-1 w-5 h-5 bg-white border-4 border-orange-500 rounded-full"></div>
                    <span className="text-orange-500 font-bold text-xs tracking-wider block mb-1">{s.step}</span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className="mb-24">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">よくある質問</h2>
              <div className="max-w-3xl mx-auto space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
                    <button
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      <span className="font-bold text-gray-900 flex items-start gap-3">
                        <span className="text-orange-500 flex-shrink-0">Q.</span>
                        {faq.q}
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm border-t border-stone-100 pt-4">
                        <span className="text-orange-400 font-bold mr-2">A.</span>{faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* CTA */}
        <section className="py-24 bg-stone-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url('${basePath}/assets/general/pattern.svg')` }} />
          <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">ロボコンで勝ちたい人、待っています。</h2>
            <p className="text-stone-300 mb-10 leading-relaxed text-lg">
              経験・スキルは問いません。<br />
              本気でロボコンに挑みたい気持ちがあれば、ぜひ連絡してください。
            </p>
            <div className="flex flex-col items-center gap-4">
              <a 
                href="https://discord.gg/ad9K7Sx985" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#5865F2] text-white text-base font-medium hover:bg-[#4752C4] transition-colors shadow-lg hover:shadow-[#5865F2]/30"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                Discord サーバーに参加
              </a>
              <Link
                href="/about"
                className="inline-block bg-white/10 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all border border-white/20"
              >
                団体概要を見る
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
