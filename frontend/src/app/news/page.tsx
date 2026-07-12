"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Entry, Tag, Asset } from 'contentful';
import { fetchContentful, fetchAllTags } from '@/lib/api';
import { NewsEntry } from '@/types/cms';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { Document } from '@contentful/rich-text-types';
import Reveal from '@/components/ui/Reveal';

// タグ解決済みのニュース記事型（metadata.tags を TagLink から Tag に差し替えたもの）
type ResolvedNewsEntry = Omit<Entry<NewsEntry, undefined, string>, 'metadata'> & { metadata: { tags: Tag[] } };

export default function NewsListPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const [newsList, setNewsList] = useState<ResolvedNewsEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<ResolvedNewsEntry | null>(null);
  const [articleLoading, setArticleLoading] = useState(false);

  useEffect(() => {
    async function getNews() {
      try {
        const [newsResponse, allTags] = await Promise.all([
          fetchContentful('clubNews', {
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
            ?.map(tagLink => tagMap.get(tagLink.sys.id))
            .filter(Boolean) as Tag[] || [];

          return {
            ...item,
            metadata: { ...item.metadata, tags: resolvedTags }
          };
        });

        setNewsList(newsItemsWithResolvedTags as unknown as ResolvedNewsEntry[]);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    }
    getNews();
  }, []);

  // ハッシュからIDを取得して記事を読み込む
  useEffect(() => {
    const handleHashChange = async () => {
      const hash = window.location.hash;
      console.log('Hash changed:', hash);
      const match = hash.match(/#id=(.+)/);

      if (match && match[1]) {
        const id = match[1];
        console.log('Loading article with ID:', id);
        setArticleLoading(true);

        try {
          const [newsResponse, allTags] = await Promise.all([
            fetchContentful('clubNews'),
            fetchAllTags()
          ]);

          const article = newsResponse.items.find((item: Entry) => item.sys.id === id);

          console.log('Article found:', article ? 'Yes' : 'No');

          if (article) {
            const tagMap = new Map<string, Tag>();
            for (const tag of allTags) {
              tagMap.set(tag.sys.id, tag);
            }

            const resolvedTags = article.metadata?.tags
              ?.map((tagLink) => tagMap.get(tagLink.sys.id))
              .filter(Boolean) as Tag[] || [];

            setSelectedArticle({
              ...article,
              metadata: { ...article.metadata, tags: resolvedTags }
            } as unknown as ResolvedNewsEntry);
            console.log('Selected article set:', article.fields.title);
          } else {
            console.log('Article not found with ID:', id);
          }
        } catch (error) {
          console.error('Error loading article:', error);
        } finally {
          setArticleLoading(false);
        }
      } else {
        setSelectedArticle(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const goBack = () => {
    window.location.hash = '';
  };

  console.log('Current state:', { loading, selectedArticle: selectedArticle?.sys.id });

  if (loading) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">Loading…</p>
      </div>
    );
  }

  // 記事詳細表示
  if (selectedArticle) {
    const { title, context, content, date, image } = selectedArticle.fields;
    const imageUrl = (image as unknown as Asset)?.fields?.file?.url ? `https:${(image as unknown as Asset).fields.file?.url}` : basePath + '/assets/home/hero.webp';
    const tags = selectedArticle.metadata?.tags || [];

    return (
      <div className="min-h-screen bg-paper">
        <main className="pt-32 md:pt-36 pb-20 md:pb-28 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            {/* 戻るボタン */}
            <button
              onClick={goBack}
              className="group mb-10 inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted hover:text-ink transition-colors"
            >
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
              ニュース一覧に戻る
            </button>

            {articleLoading ? (
              <div className="py-24 flex items-center justify-center bg-white border border-line">
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">Loading…</p>
              </div>
            ) : (
              <article className="bg-white border border-line">
                {/* 記事ヘッダー: 日付・タグは mono ラベル */}
                <header className="p-6 md:p-10 border-b border-line">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <time className="font-mono text-xs tracking-[0.2em] text-muted">
                      {new Date(date as string).toLocaleDateString('ja-JP')}
                    </time>
                    {tags.map((tag: Tag) => (
                      <span key={tag.sys.id} className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                  <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-ink leading-tight">
                    {title as string}
                  </h1>
                </header>

                {/* メイン画像: 角丸・影なし、罫線で区切る */}
                <div className="relative w-full h-72 md:h-96 border-b border-line">
                  <Image
                    src={imageUrl}
                    alt={title as string}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 md:p-10">
                  {content ? (
                    <div className="contentful-rich-text">
                      {documentToReactComponents(content as Document)}
                    </div>
                  ) : (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({children}) => <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-6 mt-8">{children}</h1>,
                        h2: ({children}) => <h2 className="text-xl md:text-2xl font-bold tracking-tight text-ink mb-4 mt-8">{children}</h2>,
                        h3: ({children}) => <h3 className="text-lg font-bold text-ink mb-3 mt-6">{children}</h3>,
                        p: ({children}) => <p className="text-ink/80 mb-4 leading-relaxed">{children}</p>,
                        ul: ({children}) => <ul className="list-disc pl-6 mb-4 text-ink/80">{children}</ul>,
                        ol: ({children}) => <ol className="list-decimal pl-6 mb-4 text-ink/80">{children}</ol>,
                        li: ({children}) => <li className="mb-2">{children}</li>,
                        a: ({children, href}) => <a href={href} className="text-accent underline underline-offset-2 hover:text-ink transition-colors">{children}</a>,
                        blockquote: ({children}) => <blockquote className="border-l-2 border-accent pl-4 text-muted my-4">{children}</blockquote>,
                        code: ({children}) => <code className="bg-paper border border-line px-1.5 py-0.5 text-sm font-mono">{children}</code>,
                        pre: ({children}) => <pre className="bg-paper border border-line p-4 overflow-x-auto mb-4 text-sm">{children}</pre>,
                      }}
                    >
                      {context as string}
                    </ReactMarkdown>
                  )}
                </div>
              </article>
            )}
          </div>
        </main>
      </div>
    );
  }

  // ニュース一覧表示
  return (
    <div className="min-h-screen bg-paper text-ink">
      <main className="pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          {/* ページヘッダー: mono 英字ラベル + 日本語大見出し */}
          <header className="pb-10 border-b border-line">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">News</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-ink">ニュース</h1>
            <p className="mt-5 text-muted max-w-2xl leading-relaxed">
              ロボコンプロジェクトの最新情報、活動報告、イベント告知などをお届けします。
            </p>
          </header>

          <div className="pt-10 md:pt-14">
            {loading ? (
              <div className="py-24 flex items-center justify-center">
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">Loading…</p>
              </div>
            ) : newsList.length === 0 ? (
              <div className="py-24 flex items-center justify-center bg-white border border-line">
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">No Articles</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {newsList.map((news, index) => (
                  <Reveal key={news.sys.id} delay={(index % 3) * 80} className="h-full">
                    <a href={`#id=${news.sys.id}`} className="group block h-full">
                      <div className="h-full flex flex-col bg-white border border-line group-hover:border-ink transition-colors">
                        <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-line">
                          <Image
                            src={(news.fields.image as unknown as Asset)?.fields?.file?.url ? `https:${(news.fields.image as unknown as Asset).fields.file?.url}` : basePath + '/assets/home/hero.webp'}
                            alt={String(news.fields.title)}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          {/* 日付・タグ: mono の小ラベル */}
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <time className="font-mono text-xs tracking-[0.2em] text-muted">
                              {new Date(String(news.fields.date)).toLocaleDateString('ja-JP')}
                            </time>
                            {news.metadata.tags.map((tag) => (
                              <span key={tag.sys.id} className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                                {tag.name}
                              </span>
                            ))}
                          </div>
                          <h3 className="mt-3 text-lg font-bold text-ink leading-snug line-clamp-2 flex-grow">
                            {String(news.fields.title)}
                          </h3>
                          <div className="mt-8 pt-4 border-t border-line flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase text-ink">
                            Read More
                            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
