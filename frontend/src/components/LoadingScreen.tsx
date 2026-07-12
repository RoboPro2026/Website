"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface LoadingScreenProps {
  progress: number;
  /**
   * オーバーレイ制御用。true で 0.5s のフェードアウト（visibility は遅延で hidden）。
   * 未指定（undefined）の場合は従来どおり progress 完了後に自動で非表示になる。
   */
  hiding?: boolean;
}

export default function LoadingScreen({ progress, hiding }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  // hiding が渡されている場合は親がフェードアウトを制御する（オーバーレイモード）
  const isControlled = hiding !== undefined;

  useEffect(() => {
    if (isControlled) return;
    if (progress >= 100) {
      // ロード完了後、少し待ってから非表示にする（従来挙動）
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, isControlled]);

  if (!isControlled && !isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-ink flex items-center justify-center transition-[opacity,visibility] duration-500 ${
        hiding
          ? 'opacity-0 invisible pointer-events-none [transition-delay:0s,0.5s]'
          : 'opacity-100 visible'
      }`}
    >
      <div className="flex w-64 md:w-80 flex-col items-center fade-in">
        {/* ロゴ */}
        <div className="relative w-40 h-24 md:w-56 md:h-32">
          <Image
            src={basePath + "/assets/general/logo-w.png"}
            alt="ロボコンプロジェクトロゴ"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* プログレスバー */}
        <div className="mt-10 w-full">
          <div className="h-0.5 w-full bg-white/15">
            <div
              className="h-full bg-accent transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* プログレステキスト */}
          <div className="mt-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            <span>Loading…</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
