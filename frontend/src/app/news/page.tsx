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
  const [articleStatus, setArticleStatus] = useState<'idle' | 'loading' | 'ready' | 'not-found' | 'error'>('idle');
  const [listError, setListError] = useState(false);

  useEffect(() => {
    let disposed = false;
    let requestId = 0;

    // 一覧と詳細で共有し、記事を切り替えるたびにタグを取得し直さない。
    // タグだけ取得できなくても、記事本文は表示する。
    const tagsPromise = fetchAllTags().catch((error) => {
      console.error('Error fetching news tags:', error);
      return [] as Tag[];
    });
    const resolveTags = (item: Entry, allTags: Tag[]): ResolvedNewsEntry => {
      const tagMap = new Map(allTags.map(tag => [tag.sys.id, tag]));
      const tags = (item.metadata?.tags ?? [])
        .map(tagLink => tagMap.get(tagLink.sys.id))
        .filter((tag): tag is Tag => Boolean(tag));
      return {
        ...item,
        metadata: { ...item.metadata, tags },
      } as unknown as ResolvedNewsEntry;
    };

    async function getNews() {
      try {
        const [newsResponse, allTags] = await Promise.all([
          fetchContentful('clubNews', { order: '-fields.date' }),
          tagsPromise,
        ]);
        if (!disposed) {
          setNewsList(newsResponse.items.map(item => resolveTags(item, allTags)));
        }
      } catch (error) {
        if (!disposed) {
          console.error('Error fetching news:', error);
          setListError(true);
        }
      } finally {
        if (!disposed) setLoading(false);
      }
    }

    const handleHashChange = async () => {
      const hash = window.location.hash;
      const currentRequestId = ++requestId;
      const id = new URLSearchParams(hash.slice(1)).get('id');
      const isCurrent = () => !disposed
        && currentRequestId === requestId
        && window.location.hash === hash;

      setSelectedArticle(null);
      if (id === null) {
        setArticleStatus('idle');
        return;
      }
      if (!id) {
        setArticleStatus('not-found');
        return;
      }
      setArticleStatus('loading');

      try {
        const [newsResponse, allTags] = await Promise.all([
          fetchContentful('clubNews', { 'sys.id': id, limit: 1 }),
          tagsPromise,
        ]);
        // 戻る操作・記事切り替え・アンマウント後の応答は反映しない。
        if (!isCurrent()) return;
        const article = newsResponse.items[0];
        if (article) {
          setSelectedArticle(resolveTags(article, allTags));
          setArticleStatus('ready');
        } else {
          setArticleStatus('not-found');
        }
      } catch (error) {
        if (!isCurrent()) return;
        console.error('Error loading article:', error);
        setArticleStatus('error');
      }
    };

    void getNews();
    void handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      disposed = true;
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const goBack = () => {
    window.location.hash = '';
    setSelectedArticle(null);
    setArticleStatus('idle');
  };

  // 詳細の状態は一覧の読み込み状況に依存させない。
  if (articleStatus === 'loading' || articleStatus === 'not-found' || articleStatus === 'error') {
    const message = articleStatus === 'loading'
      ? '記事を読み込んでいます…'
      : articleStatus === 'not-found'
        ? '記事が見つかりませんでした。'
        : '記事を読み込めませんでした。時間をおいて再度お試しください。';
    return (
      <main className="min-h-screen bg-paper pt-32 md:pt-36 pb-20 px-5 md:px-8">
        <div className="max-w-3xl mx-auto">
          <button onClick={goBack} className="mb-10 text-sm text-muted hover:text-ink">
            ← ニュース一覧に戻る
          </button>
          <div className="py-24 px-6 text-center bg-white border border-line">
            <p role={articleStatus === 'error' ? 'alert' : 'status'} className="text-muted">{message}</p>
          </div>
        </div>
      </main>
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
              大会結果、活動報告、イベントのお知らせを掲載しています。
            </p>
          </header>

          <div className="pt-10 md:pt-14">
            {loading ? (
              <div className="py-24 flex items-center justify-center">
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">Loading…</p>
              </div>
            ) : listError ? (
              <div className="py-24 px-6 text-center bg-white border border-line">
                <p role="alert" className="text-muted">ニュースを読み込めませんでした。時間をおいて再度お試しください。</p>
              </div>
            ) : newsList.length === 0 ? (
              <div className="py-24 flex items-center justify-center bg-white border border-line">
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted">記事はまだありません。</p>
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
                            記事を読む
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
