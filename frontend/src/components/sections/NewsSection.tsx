"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Entry, Tag, Asset } from "contentful";
import { fetchContentful, fetchAllTags } from "@/lib/api";
import { NewsEntry } from "@/types/cms";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function NewsSection() {
  const [newsList, setNewsList] = useState<(Entry<NewsEntry> & { metadata: { tags: Tag[] } })[]>([]);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  useEffect(() => {
    async function getNews() {
      const [newsResponse, allTags] = await Promise.all([
        fetchContentful('clubNews', {
          limit: 3,
          order: '-fields.date',
        }),
        fetchAllTags()
      ]);

      const tagMap = new Map<string, Tag>();
      for (const tag of allTags) {
        tagMap.set(tag.sys.id, tag);
      }

      const newsItemsWithResolvedTags = newsResponse.items.map(item => {
        const resolvedTags = item.metadata?.tags
          .map(tagLink => tagMap.get(tagLink.sys.id))
          .filter(Boolean) as Tag[];

        return {
          ...item,
          metadata: { ...item.metadata, tags: resolvedTags }
        };
      });

      setNewsList(newsItemsWithResolvedTags as unknown as (Entry<NewsEntry> & { metadata: { tags: Tag[] } })[]);
    }
    getNews();
  }, []);

  if (!newsList.length) {
    return (
      <section className="py-20 md:py-28 border-t border-line" id="news">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionHeading no="05" en="NEWS" title="ニュース" className="mb-16" />
          <p className="font-mono text-sm text-muted">ニュース記事を読み込んでいます...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-28 border-t border-line" id="news">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading no="05" en="NEWS" title="ニュース" className="mb-16" />
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {newsList.map((news, i) => (
            <Reveal key={news.sys.id} delay={i * 80}>
              <Link href={`/news#id=${news.sys.id}`} className="group block h-full">
                <article className="bg-white border border-line group-hover:border-ink transition-colors h-full flex flex-col">
                  <div className="w-full h-48 relative border-b border-line">
                    <Image
                      src={(news.fields.image as unknown as Asset)?.fields?.file?.url ? `https:${(news.fields.image as unknown as Asset).fields.file?.url}` : basePath + '/assets/home/hero.webp'}
                      alt={String(news.fields.title)}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {news.metadata.tags.map((tag) => (
                        <span key={tag.sys.id} className="bg-accent text-white font-mono text-xs tracking-wider px-2.5 py-1">{(tag as unknown as Tag).name}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="font-mono text-xs text-muted mb-3">{new Date(String(news.fields.date)).toLocaleDateString('ja-JP')}</p>
                    <h3 className="text-lg font-bold text-ink mb-6 line-clamp-2 leading-snug flex-grow">{String(news.fields.title)}</h3>
                    <span className="inline-flex items-center gap-2 font-bold text-sm text-ink group-hover:text-accent transition-colors">
                      続きを読む
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-14">
          <Reveal>
            <Link href="/news" className="inline-flex items-center gap-3 border border-ink text-ink px-8 py-4 font-bold hover:bg-ink hover:text-white transition-colors">
              ニュース一覧へ
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
