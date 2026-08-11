"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brandStatement } from "@/lib/data/about";
import { heroImages } from "@/lib/data/home";

const INTERVAL_MS = 5000;

/** TOPヒーロー：hero_01〜04を自動でクロスフェード切り替え */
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
    if (prefersReducedMotion || heroImages.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <section className="mb-16 sm:mb-28">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-base bg-accent-1 sm:aspect-[16/10] lg:aspect-video">
        {heroImages.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className={`object-cover transition-opacity duration-700 ease-out ${
              index === activeIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 z-[2] flex flex-col justify-end bg-gradient-to-t from-text/60 via-text/20 to-transparent px-4 py-6 sm:px-10 sm:py-12">
          <p className="mb-2 text-[10px] tracking-widest text-accent-2/90 sm:text-xs">
            NOVORA
          </p>
          <h1 className="max-w-xl whitespace-pre-line text-xl font-semibold leading-snug text-accent-2 sm:text-3xl lg:text-4xl">
            {brandStatement.catchphrase}
          </h1>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-accent-2/90 sm:mt-3 sm:text-base">
            {brandStatement.lead}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
            <Link
              href="/category/skincare"
              className="rounded-base bg-main px-4 py-2 text-xs font-semibold text-accent-2 transition-colors hover:bg-main-dark sm:px-5 sm:py-2.5 sm:text-sm"
            >
              商品を見る
            </Link>
            <Link
              href="/about"
              className="rounded-base border border-accent-2 px-4 py-2 text-xs text-accent-2 transition-colors hover:bg-accent-2 hover:text-main sm:px-5 sm:py-2.5 sm:text-sm"
            >
              ブランドを知る
            </Link>
          </div>

          <div
            className="mt-4 flex items-center gap-2 sm:mt-6"
            role="tablist"
            aria-label="ヒーロー画像の切り替え"
          >
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`${index + 1}枚目の画像を表示`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-6 bg-accent-2"
                    : "w-2 bg-accent-2/50 hover:bg-accent-2/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
