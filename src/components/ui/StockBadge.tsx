
import type { Product } from "@/data/products";

type StockBadgeProps = {
  stock: Product["stock"];
  lowStockThreshold?: Product["lowStockThreshold"];
};

export default function StockBadge({
  stock,
  lowStockThreshold = 5,
}: StockBadgeProps) {
  const baseClass =
    "inline-flex max-w-full items-center whitespace-nowrap px-2 py-1 text-[8px] font-medium tracking-[0.08em] sm:px-2.5 sm:py-1.5 sm:text-[9px] sm:tracking-[0.1em] md:px-3 md:text-[10px] md:tracking-[0.15em]";

  if (stock <= 0) {
    return (
      <span
        className={`${baseClass} bg-[#292820] text-[#F7F2E9]`}
      >
        OUT OF STOCK
      </span>
    );
  }

  if (stock <= lowStockThreshold) {
    return (
      <span
        className={`${baseClass} bg-[#B89A65] text-[#292820]`}
      >
        {stock === 1 ? "ONLY 1 LEFT" : `LOW STOCK · ${stock} LEFT`}
      </span>
    );
  }

  return (
    <span
      className={`${baseClass} bg-[#E9E1D5] text-[#542B31]`}
    >
      IN STOCK
    </span>
  );
}
