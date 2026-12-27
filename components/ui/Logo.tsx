import Link from "next/link";

const sizes = { sm: 29, md: 38, lg: 52 };
interface LogoProps {
  size?: keyof typeof sizes;
  showText?: boolean;
  animated?: boolean;
  onClick?: () => void;
}
export function LogoIcon({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={(size * 68) / 84}
      viewBox="0 0 84 68"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#ff501c"
        d="M0 68 34 0h17L17 68Zm26 0L55 10l29 58H65L55 47 44 68Z"
      />
    </svg>
  );
}
export function Logo({ size = "md", showText = true, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="studio-brand"
      aria-label="The Alpha Labs home"
    >
      <LogoIcon size={sizes[size]} />
      {showText && <span>The Alpha Labs</span>}
    </Link>
  );
}
