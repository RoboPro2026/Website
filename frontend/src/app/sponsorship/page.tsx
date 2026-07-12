'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { activeSupporters, type Supporter } from '@/lib/sponsors';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

export default function SupportersPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [shuffledSupporters, setShuffledSupporters] = useState<Supporter[]>([]);

  useEffect(() => {
    const shuffled = [...activeSupporters];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledSupporters(shuffled);
  }, []);

  return (
    <main>

      {/* ページヘッダー */}
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-36 md:px-8 md:pb-20 md:pt-44">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Supporters</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink md:text-6xl">ご支援のお願い</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              私たちの活動は、皆様からの温かいご支援によって支えられています。
            </p>
          </Reveal>
        </div>
      </header>

      {/* 01 ご支援のお願い */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="01" en="MESSAGE" title="ご支援のお願い" />
          </Reveal>
          {/* 本文 + 写真の 2 カラム（ご支援が何に変わるかを視覚的に伝える） */}
          <div className="mt-10 grid items-start gap-10 md:grid-cols-2 md:gap-12">
            <Reveal delay={100}>
              <div className="space-y-6 text-base leading-relaxed text-muted md:text-lg">
                <p>
                  長岡技術科学大学ロボコンプロジェクトは、学生の技術力向上と創造性の育成を目指し、NHK学生ロボコンやABUロボコンなどの競技会に挑戦しています。
                </p>
                <p>
                  これらの活動を継続・発展させていくためには、資金や機材、場所など、様々な面でのご支援が不可欠です。
                  私たちの活動にご賛同いただける企業・団体・個人の皆様からのご支援を心よりお待ちしております。
                </p>
                <p>
                  ご支援いただくことで、学生たちはより高度なロボット開発に挑戦し、将来のエンジニアとして大きく成長することができます。
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <figure>
                <div className="spec-frame relative aspect-[4/3] w-full">
                  <Image
                    src={basePath + '/assets/robocon2026/pit-robots.webp'}
                    alt="大会ピットに並ぶロボット"
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
                  FIG. 01 — 大会ピットにて
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 ご支援いただいている企業様 */}
      <section id="current-supporters" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="02" en="SPONSORS" title="ご支援いただいている企業様" />
          </Reveal>
          <Reveal delay={100}>
            {/* シャッフル完了（クライアント側）までは罫線グリッドの枠線を出さない */}
            <div className={`mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ${shuffledSupporters.length > 0 ? 'border-l border-t border-line' : ''}`}>
              {shuffledSupporters.map(supporter => (
                <div
                  key={supporter.name}
                  className="flex items-center justify-center border-b border-r border-line bg-white p-6 md:p-8"
                >
                  <Image
                    src={basePath + supporter.src}
                    alt={`ご支援企業 ${supporter.name}`}
                    width={160}
                    height={60}
                    className="max-h-14 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 ご支援の種類 */}
      <section id="support-plans" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="03" en="SUPPORT PLANS" title="ご支援の種類" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">

            {/* 資金提供プラン */}
            <Reveal>
              <div className="flex h-full flex-col border border-line bg-white p-8 transition-colors hover:border-ink">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Type 01 — Funding</p>
                <h3 className="mt-4 text-2xl font-bold text-ink">資金によるご支援</h3>
                <p className="mt-4 leading-relaxed text-muted">
                  ロボットの部品購入費、加工費、遠征費など、活動の基盤となる資金をご支援いただく形です。
                  金額の多寡に関わらず、温かいご支援をお願い申し上げます。
                </p>

                {/* 税制優遇情報 */}
                <div className="mt-6 border border-line bg-paper p-5">
                  <h4 className="text-sm font-bold text-ink">税制上のメリット</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    長岡技術科学大学への寄付は、<span className="font-bold text-ink">税制上の優遇措置</span>の対象となります。
                    法人の場合は寄付金を<span className="font-bold text-ink">全額損金算入</span>でき、個人の場合は<span className="font-bold text-ink">寄付金控除</span>を受けることができます。
                  </p>
                </div>

                <div className="mt-auto border-t border-line pt-5">
                  <h4 className="text-sm font-bold text-ink">御礼・特典の例:</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>ウェブサイトへのロゴ掲載</li>
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>活動報告書の送付</li>
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>報告会へのご招待</li>
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>ロボット本体へのロゴ貼付（要相談）</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* 物品提供プラン */}
            <Reveal delay={80}>
              <div className="flex h-full flex-col border border-line bg-white p-8 transition-colors hover:border-ink">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Type 02 — In-Kind</p>
                <h3 className="mt-4 text-2xl font-bold text-ink">物品によるご支援</h3>
                <p className="mt-4 leading-relaxed text-muted">
                  モーター、センサー、電子部品、加工工具、PC周辺機器など、ロボット開発に必要な物品・機材をご提供いただく形です。
                </p>

                {/* 物品の具体例 */}
                <div className="mt-6 border border-line bg-paper p-5">
                  <h4 className="text-sm font-bold text-ink">ご支援いただきたい物品の例</h4>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-muted">
                    <div>• モーター・アクチュエータ</div>
                    <div>• センサー類</div>
                    <div>• 電子部品・基板</div>
                    <div>• 加工工具</div>
                    <div>• PC・周辺機器</div>
                    <div>• 計測機器</div>
                    <div>• 材料（アルミ材など）</div>
                    <div>• その他機材</div>
                  </div>
                </div>

                <div className="mt-auto border-t border-line pt-5">
                  <h4 className="text-sm font-bold text-ink">御礼・特典の例:</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>ウェブサイトへのロゴ掲載</li>
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>ご提供いただいた物品の活用報告</li>
                    <li className="flex items-start gap-2"><span className="mt-px text-accent" aria-hidden="true">—</span>活動報告書の送付</li>
                  </ul>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* 04 個人スポンサー向けセクション */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="04" en="INDIVIDUALS" title="個人の皆様へ" />
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              学生の挑戦を応援したい。ものづくりの未来を支えたい。<br />
              そんな想いを持つ個人の皆様からのご支援も心よりお待ちしております。
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 border border-line bg-white p-8 md:p-12">
              <div className="max-w-3xl">
                <h3 className="text-2xl font-bold text-ink">温かいご支援をお待ちしています</h3>
                <p className="mt-4 leading-relaxed text-muted">
                  金額の大小に関わらず、皆様からのご支援が学生たちの大きな励みになります。
                  いただいたご支援は、ロボット製作の材料費、部品購入費、大会遠征費などに大切に使わせていただきます。
                </p>

                {/* 税制優遇情報 */}
                <div className="mt-6 border border-line bg-paper p-5">
                  <h4 className="text-sm font-bold text-ink">個人の方も寄付金控除の対象です</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    長岡技術科学大学への寄付は、個人の方も<span className="font-bold text-ink">寄付金控除</span>を受けることができます。
                    確定申告の際に控除を申請いただけます。
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <h4 className="flex items-center gap-2 font-bold text-ink">
                    <span className="text-accent" aria-hidden="true">✓</span>
                    個人スポンサーの特典
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    <li className="flex items-start gap-2">
                      <span className="mt-px text-accent" aria-hidden="true">—</span>
                      <span>活動報告書の送付</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-px text-accent" aria-hidden="true">—</span>
                      <span>お名前の掲載（ご希望の方のみ）</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-px text-accent" aria-hidden="true">—</span>
                      <span>活動見学のご案内</span>
                    </li>
                  </ul>
                </div>

                <p className="mt-6 text-sm text-muted">
                  ご支援をご検討いただける方は、お気軽にお問い合わせください。
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 お問い合わせ CTA */}
      <section id="contact-info" className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="cta-panel p-8 md:p-14">
              <SectionHeading no="05" en="CONTACT" title="お問い合わせ" dark />
              <p className="mt-6 max-w-2xl leading-relaxed text-white/70">
                ご支援に関するご質問や、具体的な支援方法のご相談は、<br />
                お問い合わせページよりご連絡ください。
              </p>
              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-3 bg-accent px-8 py-4 font-bold text-white transition-colors hover:bg-white hover:text-ink"
              >
                お問い合わせページへ
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
