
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
  const buttonClassName = `group inline-flex items-center justify-center gap-1.5 whitespace-nowrap bg-[#542B31] px-3 py-2 text-[9px] font-semibold tracking-[0.10em] text-[#F7F2E9] transition-all duration-300 hover:bg-[#3E1F24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:bg-[#292820]/40 disabled:hover:bg-[#292820]/40 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[10px] md:gap-3 md:px-7 md:py-3.5 md:text-[11px] md:tracking-[0.18em] ${className}`;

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
