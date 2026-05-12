import Link from "next/link";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <svg
        width={compact ? 28 : 36}
        height={compact ? 28 : 36}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M10 10L28 28L46 10V20L28 38L10 20V10Z" fill="#1FB3D3" />
        <path d="M10 22L28 40L46 22V31L28 49L10 31V22Z" fill="#0E7CAF" />
      </svg>
      <span
        className={`${compact ? "text-base" : "text-lg"} font-semibold tracking-tight text-primary`}
      >
        VEL Consultants
      </span>
    </Link>
  );
}
