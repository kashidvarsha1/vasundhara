
import type { Product } from "@/data/products";

type StockBadgeProps = {
  stock: Product["stock"];
  lowStockThreshold?: Product["lowStockThreshold"];
};

export default function StockBadge({
  stock,
  lowStockThreshold = 5,
}: StockBadgeProps) {
  if (stock <= 0) {
    return (
      <span className="inline-flex items-center bg-[#292820] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#F7F2E9]">
        OUT OF STOCK
      </span>
    );
  }

  if (stock <= lowStockThreshold) {
    return (
      <span className="inline-flex items-center bg-[#B89A65] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#292820]">
        {stock === 1 ? "ONLY 1 LEFT" : `LOW STOCK · ${stock} LEFT`}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center bg-[#E9E1D5] px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#542B31]">
      IN STOCK
    </span>
  );
}
