import Link from "next/link";

interface SectionHeadingProps {
  /** 英字アイブロウ（例: "News"） */
  eyebrow: string;
  title: string;
  description?: string;
  link?: { href: string; label: string };
  as?: "h1" | "h2";
  align?: "left" | "center";
}

/** 全ページ共通のセクション見出し：英字アイブロウ＋日本語見出し＋説明＋右寄せリンク */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  as: Tag = "h2",
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        isCenter ? "items-center text-center sm:flex-col sm:items-center sm:justify-center" : ""
      }`}
    >
      <div className={`flex flex-col gap-2 ${isCenter ? "items-center" : ""}`}>
        <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-gold sm:text-base">
          {eyebrow}
        </p>
        <Tag className="text-xl font-medium leading-snug tracking-wide text-text sm:text-2xl">
          {title}
        </Tag>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-text/70">{description}</p>
        ) : null}
      </div>
      {link ? (
        <Link
          href={link.href}
          className="shrink-0 self-end text-sm tracking-wider text-text/70 underline-offset-4 transition-colors hover:text-gold hover:underline sm:self-auto"
        >
          {link.label} <span aria-hidden="true">&rarr;</span>
        </Link>
      ) : null}
    </div>
  );
}
