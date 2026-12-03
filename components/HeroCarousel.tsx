"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brandStatement } from "@/lib/data/about";
import { heroSlides } from "@/lib/data/home";

const INTERVAL_MS = 5000;

/**
 * TOPヒーロー：画像のみクロスフェードで切り替える。
 * lg以上は画像左4割の余白にコピーを重ね、lg未満は画像(4:3・右寄せ)の下にコピーを置く。
 */
export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || heroSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeSlide = heroSlides[activeIndex];

  return (
    <section className="bg-surface">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface lg:aspect-video">
          {heroSlides.map((slide, index) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 1440px) 100vw, 1440px"
              className={`object-cover object-right transition-opacity duration-700 ease-out ${
                index === activeIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
              }`}
            />
          ))}

          {/* インジケーター（画像左下） */}
          <div
            className="absolute bottom-3 left-4 z-[2] flex items-center gap-2 sm:bottom-5 sm:left-6 lg:left-10"
            role="tablist"
            aria-label="ヒーロー画像の切り替え"
          >
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`${index + 1}枚目の画像を表示`}
                onClick={() => setActiveIndex(index)}
                className={`h-0.5 transition-all ${
                  index === activeIndex ? "w-8 bg-main" : "w-4 bg-main/40 hover:bg-main/60"
                }`}
              />
            ))}
          </div>

          {/* 表示中スライドのカテゴリリンク（右下） */}
          <Link
            href={activeSlide.href}
            className="absolute bottom-3 right-4 z-[2] bg-accent-2/90 px-3 py-1 font-display text-xs tracking-widest text-text transition-colors hover:text-gold sm:bottom-5 sm:right-6 sm:text-sm lg:right-10"
          >
            {activeSlide.label} — {activeSlide.caption}を見る{" "}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* コピー：lg以上は画像左の余白に重ね、lg未満は画像の下 */}
        <div className="px-4 py-8 sm:px-6 sm:py-10 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:z-[3] lg:flex lg:w-[40%] lg:items-center lg:py-0 lg:pl-10 lg:pr-4 xl:pl-16">
          <div className="lg:pointer-events-auto">
            <p className="mb-3 font-display text-sm uppercase tracking-[0.25em] text-gold sm:text-base">
              NOVORA
            </p>
            <h1 className="whitespace-pre-line text-2xl font-medium leading-snug tracking-wide text-text sm:text-3xl xl:text-4xl">
              {brandStatement.catchphrase}
            </h1>
            <p className="mt-3 max-w-md text-sm lg:max-w-xs xl:max-w-md leading-relaxed text-text/70 sm:mt-4 sm:text-base">
              {brandStatement.lead}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link
                href="/newarrival"
                className="rounded-base bg-main px-5 py-2.5 text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
              >
                新着アイテムを見る
              </Link>
              <Link
                href="/about"
                className="rounded-base border border-main px-5 py-2.5 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2"
              >
                NOVORAについて
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
