"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

/** 商品詳細ページの画像ギャラリー：メイン画像(1:1)+サムネイル選択 */
export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-base bg-surface">
        {active && (
          <Image
            src={active}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-[8%] mix-blend-multiply"
            priority
          />
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`画像${index + 1}を表示`}
              aria-current={index === activeIndex}
              className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-base border bg-surface transition-colors sm:w-20 ${
                index === activeIndex ? "border-main" : "border-accent-1"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className="object-contain p-[8%] mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
