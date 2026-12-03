interface CasewhereLogoProps {
  height?: number;
  className?: string;
}

export function CasewhereLogo({ height = 40, className = '' }: CasewhereLogoProps) {
  const width = height * (720 / 200);

  return (
    <svg
      viewBox="0 0 720 200"
      width={width}
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CaseWhere Logo"
    >
      <rect x="0" y="0" width="200" height="200" rx="26" fill="#1b3a6b" />
      <rect x="28" y="72" width="80" height="18" rx="5" fill="white" />
      <rect x="28" y="110" width="80" height="18" rx="5" fill="white" />
      <polygon points="96,48 160,100 96,152" fill="white" />
      <text
        x="240"
        y="108"
        fill="#1b3a6b"
        fontFamily="'Arial Black', 'Arial Bold', Arial, sans-serif"
        fontWeight="900"
        fontSize="104"
        letterSpacing="-2"
      >
        CASE
      </text>
      <text
        x="240"
        y="196"
        fill="#1b3a6b"
        fontFamily="'Arial Black', 'Arial Bold', Arial, sans-serif"
        fontWeight="900"
        fontSize="104"
        letterSpacing="-2"
      >
        WHERE
      </text>
    </svg>
  );
}
