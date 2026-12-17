
import Link from "next/link";

type ShopNowButtonProps = {
  href: string;
  label?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
};

export default function ShopNowButton({
  href,
  label = "SHOP NOW",
  className = "",
  onClick,
  disabled = false,
}: ShopNowButtonProps) {
  const buttonClassName = `group inline-flex items-center justify-center gap-3 bg-[#542B31] px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F7F2E9] transition-all duration-300 hover:bg-[#3E1F24] disabled:cursor-not-allowed disabled:bg-[#292820]/40 disabled:hover:bg-[#292820]/40 ${className}`;

  const content = (
    <>
      {label}
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={buttonClassName}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={buttonClassName}>
      {content}
    </Link>
  );
}
