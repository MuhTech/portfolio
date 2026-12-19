interface MonogramLogoProps {
  className?: string;
}

export function MonogramLogo({className = ''}: MonogramLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="6"
          fill="#151519"
          stroke="#C9A45C"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <path
          d="M8.5 27.5V12.5L14.5 21.5L20.5 12.5V27.5"
          stroke="#F5F3EF"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M24.5 12.5V27.5M32.5 12.5L24.5 20.5M26.5 18.8L32.8 27.5"
          stroke="#C9A45C"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="font-display text-lg font-semibold tracking-[0.06em] text-[#F5F3EF]">
        MK
      </span>
    </span>
  );
}
