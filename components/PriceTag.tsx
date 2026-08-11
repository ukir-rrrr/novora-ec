interface PriceTagProps {
  price: number;
  className?: string;
}

/** 税込価格を表示する共通コンポーネント */
export default function PriceTag({ price, className = "" }: PriceTagProps) {
  return (
    <p className={`font-semibold text-text ${className}`}>
      &yen;{price.toLocaleString()}
      <span className="ml-1 text-xs font-normal text-text/60">(税込)</span>
    </p>
  );
}
