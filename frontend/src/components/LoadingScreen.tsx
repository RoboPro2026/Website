"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface LoadingScreenProps {
  progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  useEffect(() => {
    if (progress >= 100) {
      // ロード完了後、少し待ってから非表示にする
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-ink flex items-center justify-center">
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
