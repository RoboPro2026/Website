import React from 'react';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

export const metadata = {
  title: 'お問い合わせ | 長岡技術科学大学 ロボコンプロジェクト',
  description: '長岡技術科学大学ロボコンプロジェクトへのお問い合わせページです。見学、入部希望、ご支援、取材のご依頼など、お気軽にご連絡ください。',
};

export default function ContactPage() {
  return (
    <main>

      {/* ページヘッダー */}
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-36 md:px-8 md:pb-20 md:pt-44">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Contact</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink md:text-6xl">お問い合わせ</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              見学・入部希望から、ご支援・取材のご依頼まで。<br />
              ロボコンプロジェクトに関するお問い合わせはこちらからお願いいたします。
            </p>
          </Reveal>
        </div>
      </header>

      {/* 01 メールでのお問い合わせ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="01" en="EMAIL" title="メールでのお問い合わせ" />
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 border border-line bg-white p-8 md:p-12">
              <p className="max-w-xl leading-relaxed text-muted">
                お問い合わせは以下のメールアドレスまでお願いいたします。<br />
                内容を確認次第、担当者より返信させていただきます。
              </p>
              <a
                href="mailto:robopro.nut@gmail.com"
                className="group mt-8 inline-flex max-w-full items-center gap-3 bg-accent px-5 py-4 font-bold text-white transition-colors hover:bg-ink md:px-8"
              >
                <span className="break-all font-mono text-sm md:text-base">robopro.nut@gmail.com</span>
                <span aria-hidden="true" className="flex-shrink-0 transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 目的別のご案内 */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="02" en="GUIDANCE" title="目的別のご案内" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* 学生向け */}
            <Reveal>
              <div className="h-full border border-line bg-white p-8 transition-colors hover:border-ink">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">For Students</p>
                <h3 className="mt-4 text-xl font-bold text-ink">学生の皆様へ</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  長岡技科大ロボコンプロジェクトでは、いつでも新しい仲間を募集しています！
                  見学希望や入部に関する質問は、メールまたはSNSのDMからお気軽にどうぞ。
                </p>
                <ul className="mt-6 space-y-3">
                  <li>
                    <Link href="/recruit" className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent">
                      新入生へ
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/activities#faq" className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent">
                      よくある質問 (FAQ)
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent">
                      活動内容について
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* 企業・スポンサー向け */}
            <Reveal delay={80}>
              <div className="h-full border border-line bg-white p-8 transition-colors hover:border-ink">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">For Companies</p>
                <h3 className="mt-4 text-xl font-bold text-ink">企業・団体の皆様へ</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  活動をご支援いただけるスポンサー様を募集しております。
                  協賛の内容や特典などの詳細は、専用ページをご覧ください。
                </p>
                <div className="mt-6">
                  <Link href="/sponsorship" className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent">
                    ご支援・スポンサーについて
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 活動場所・SNS */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading no="03" en="INFORMATION" title="活動場所・SNS" />
          </Reveal>

          <div className="mt-10 grid gap-6 text-sm md:grid-cols-2">
            <Reveal>
              <div className="h-full border border-line bg-white p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Location</p>
                <h4 className="mt-4 text-base font-bold text-ink">活動場所</h4>
                <p className="mt-4 font-bold text-ink">長岡技術科学大学</p>
                <p className="mt-1 text-muted">〒940-2188 新潟県長岡市上富岡町1603-1</p>
                <p className="mt-1 text-muted">
                  機械建設棟 2F / セコムホール
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="h-full border border-line bg-white p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Social</p>
                <h4 className="mt-4 text-base font-bold text-ink">SNS</h4>
                <div className="mt-4 divide-y divide-line">
                  <a href="https://x.com/nut_robopro" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-3 text-ink transition-colors hover:text-accent">
                    <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H4.58l4.74 6.236L18.244 2.25zM16.828 19.75h1.54l-6.052-8.08-1.42-1.88L5.4 4.25h-1.54l6.052 8.08 1.42 1.88L16.828 19.75z"/></svg>
                    <span className="font-bold">X (Twitter)</span>
                    <span className="ml-auto font-mono text-xs text-muted">@nut_robopro</span>
                  </a>
                  <a href="https://instagram.com/nut_robopro/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-3 text-ink transition-colors hover:text-accent">
                    <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.59c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                    <span className="font-bold">Instagram</span>
                    <span className="ml-auto font-mono text-xs text-muted">@nut_robopro</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

    </main>
  );
}
