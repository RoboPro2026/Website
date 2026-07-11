'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { fetchContentful, fetchAllTags } from '@/lib/api';
import { Entry, Tag, EntrySkeletonType } from 'contentful';

const SocialIcon = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
    {children}
  </a>
);

// フッター見出し（mono の小ラベル）
const FooterHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40 mb-5">
    {children}
  </h3>
);

// フッターリンク
const footerLinkClass = "text-sm text-white/60 hover:text-white transition-colors";

export default function Footer() {
  const [recentNews, setRecentNews] = useState<Entry<EntrySkeletonType>[]>([]);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  useEffect(() => {
    async function getRecentNews() {
      try {
        const [newsResponse, allTags] = await Promise.all([
          fetchContentful('clubNews', { limit: 5, order: ['-fields.date'] }),
          fetchAllTags()
        ]);

        const tagMap = new Map<string, Tag>();
        for (const tag of allTags) {
          tagMap.set(tag.sys.id, tag);
        }

        const newsWithTags = newsResponse.items.map((news: Entry<EntrySkeletonType>) => ({
          ...news,
          metadata: {
            ...news.metadata,
            tags: news.metadata?.tags
              ?.map((tagLink) => tagMap.get(tagLink.sys.id))
              .filter(Boolean) as Tag[] || []
          }
        })) as unknown as Entry<EntrySkeletonType>[];

        setRecentNews(newsWithTags.slice(0, 5));
      } catch (error) {
        console.error('Error fetching news for footer:', error);
      }
    }

    getRecentNews();
  }, []);

  return (
    <footer className="bg-ink text-white/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-8">

        {/* 英字ディスプレイ見出し */}
        <p className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white">
          NUT Robocon Project
        </p>

        <div className="mt-10 pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Column 1: Logo and Social */}
            <div className="space-y-6">
              <Link href="/" className="inline-block">
                <Image src={basePath + "/assets/general/logo-w.png"} alt="ロボコンプロジェクト ロゴ" width={180} height={40} className="object-contain" />
              </Link>
              <div className="flex space-x-4">
                <SocialIcon href="https://www.instagram.com/nut_robopro/">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c-4.87 0-8.775 3.905-8.775 8.775s3.905 8.775 8.775 8.775c4.87 0 8.775-3.905 8.775-8.775S17.185 2 12.315 2zM8.75 12.315c0-1.97 1.6-3.57 3.565-3.57s3.565 1.6 3.565 3.57-1.6 3.57-3.565 3.57-3.565-1.6-3.565-3.57zM19.38 7.56a1.29 1.29 0 01-1.29-1.29 1.29 1.29 0 011.29-1.29 1.29 1.29 0 011.29 1.29 1.29 1.29 0 01-1.29 1.29z" clipRule="evenodd" /></svg>
                </SocialIcon>
                <SocialIcon href="https://x.com/nut_robopro">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H4.58l4.74 6.236L18.244 2.25zM16.828 19.75h1.54l-6.052-8.08-1.42-1.88L5.4 4.25h-1.54l6.052 8.08 1.42 1.88L16.828 19.75z" /></svg>
                </SocialIcon>
              </div>
            </div>

            {/* Column 2: About */}
            <div>
              <FooterHeading>活動について</FooterHeading>
              <ul className="space-y-3">
                <li><Link href="/about" className={footerLinkClass}>団体概要</Link></li>
                <li><Link href="/activities" className={footerLinkClass}>活動内容</Link></li>
                <li><Link href="/about#recruitment" className={footerLinkClass}>メンバー募集</Link></li>
              </ul>
            </div>

            {/* Column 3: Project */}
            <div>
              <FooterHeading>プロジェクト</FooterHeading>
              <ul className="space-y-3">
                <li><Link href="/news" className={footerLinkClass}>ニュース</Link></li>
                <li><Link href="/sponsorship" className={footerLinkClass}>ご支援のお願い</Link></li>
                <li><Link href="/contact" className={footerLinkClass}>お問い合わせ</Link></li>
              </ul>
            </div>

            {/* Column 4: Recent News */}
            <div>
              <FooterHeading>最近のニュース</FooterHeading>
              <ul className="space-y-3">
                {recentNews.map((news) => (
                  <li key={news.sys.id}>
                    <Link href={`/news#id=${news.sys.id}`} className={`${footerLinkClass} line-clamp-2`}>
                      {String(news.fields.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-center">
          <p className="font-mono text-xs text-white/40">&copy; {new Date().getFullYear()} 長岡技科大ロボコンプロジェクト. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
