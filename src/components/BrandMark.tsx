interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = '' }: BrandMarkProps) {
  const cupStroke = inverted ? '#FFF3DE' : '#292522';
  const liquidFill = inverted ? '#F5A77A' : '#70452F';
  const leafFill = '#9CB879';
  const textColor = inverted ? 'text-cream' : 'text-charcoal';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="34"
        viewBox="0 0 30 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Angled straw */}
        <path
          d="M17.5 11L20.8 2.5L25 3.6"
          stroke={cupStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tea leaf tuck */}
        <path
          d="M14.5 11C13.6 6.8 9.8 4.4 6 5.2C6.8 9.2 10.4 11.4 14.5 11Z"
          fill={leafFill}
          stroke={cupStroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Tall iced chai glass */}
        <path
          d="M6.5 11.5H23.5L21.3 29.4C21.15 30.6 20.12 31.5 18.91 31.5H11.09C9.88 31.5 8.85 30.6 8.7 29.4L6.5 11.5Z"
          fill={inverted ? 'rgba(255,243,222,0.08)' : '#FFFDF8'}
          stroke={cupStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Chai liquid wave */}
        <path
          d="M8.8 18.6C11.2 17.2 13.8 17.2 15.2 18.4C16.8 19.8 19.2 19.8 21.1 18.5L20.1 28.4C20 29.1 19.4 29.6 18.7 29.6H11.3C10.6 29.6 10 29.1 9.9 28.4L8.8 18.6Z"
          fill={liquidFill}
        />
        {/* Crisp ice cube */}
        <rect
          x="11.4"
          y="14"
          width="4.4"
          height="4.4"
          rx="1"
          transform="rotate(-10 11.4 14)"
          fill="#FFF3DE"
          stroke={cupStroke}
          strokeWidth="1.3"
        />
      </svg>
      <span className={`font-display text-[1.45rem] font-bold tracking-tight leading-none ${textColor}`}>
        CHILLCHA
      </span>
    </span>
  );
}
