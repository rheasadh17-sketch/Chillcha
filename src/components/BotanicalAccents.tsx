interface AccentProps {
  className?: string;
}

export function PeachWedgeAccent({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 42C12 24.3 26.3 10 44 10C48.2 10 52 10.8 55 12.2C53 33.4 36.2 50 15.2 52C13.2 49.1 12 45.7 12 42Z"
        fill="#F5A77A"
        stroke="#292522"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 42C20 28.8 30.8 18 44 18C45.8 18 47.4 18.2 48.9 18.7C46.5 32.8 35.4 43.9 21.3 46.4C20.5 45 20 43.5 20 42Z"
        fill="#FFF3DE"
        stroke="#70452F"
        strokeWidth="2"
      />
      <path d="M27 37L39 25" stroke="#E98BA0" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function MintSprigAccent({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 52C32 37 22 26 9 27C9 40 19 51 32 52Z"
        fill="#9CB879"
        stroke="#292522"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 52C32 34 42 20 55 21C55 36 45 50 32 52Z"
        fill="#9CB879"
        stroke="#292522"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M32 52C32 39 36 28 45 20" stroke="#292522" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 52C28 42 22 35 16 32" stroke="#292522" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M32 30C27 21 29 12 37 8C42 15 40 25 32 30Z"
        fill="#85A362"
        stroke="#292522"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IceCubeAccent({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="10"
        y="10"
        width="36"
        height="36"
        rx="10"
        transform="rotate(8 28 28)"
        fill="#FFFDF8"
        stroke="#292522"
        strokeWidth="2.4"
      />
      <path
        d="M21 19L33 20.5C35 20.8 36.4 22.5 36.2 24.5L35 33"
        stroke="#9CB879"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19 30L18.2 35.5"
        stroke="#F5A77A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BerryClusterAccent({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M26 20C27 13 33 10 39 11C38 17 32 21 26 20Z"
        fill="#9CB879"
        stroke="#292522"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="34" r="11" fill="#E98BA0" stroke="#292522" strokeWidth="2.4" />
      <circle cx="40" cy="39" r="10.5" fill="#70452F" stroke="#292522" strokeWidth="2.4" />
      <circle cx="21" cy="31" r="2" fill="#FFF3DE" />
      <circle cx="37" cy="36" r="1.8" fill="#FFF3DE" />
    </svg>
  );
}

export function StarAniseAccent({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 7L37 22L52 17L42 29L55 38L40 40L41 55L30 43L18 53L21 38L8 34L22 27L16 13L29 22L32 7Z"
        fill="#F5A77A"
        stroke="#FFF3DE"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="5" fill="#FFF3DE" />
    </svg>
  );
}

export function ClinkingGlassesIllustration({ className = '' }: AccentProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Burst lines */}
      <path d="M90 12V24" stroke="#292522" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M72 19L78 28" stroke="#292522" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M108 19L102 28" stroke="#292522" strokeWidth="2.6" strokeLinecap="round" />

      {/* Left glass tilted right */}
      <g transform="rotate(11 64 72)">
        <path d="M61 36L56 16" stroke="#292522" strokeWidth="2.8" strokeLinecap="round" />
        <rect
          x="44"
          y="36"
          width="40"
          height="66"
          rx="8"
          fill="#FFF3DE"
          stroke="#292522"
          strokeWidth="2.8"
        />
        <rect x="49" y="54" width="30" height="42" rx="4" fill="#F5A77A" />
        <rect
          x="54"
          y="46"
          width="11"
          height="11"
          rx="2.5"
          transform="rotate(-12 54 46)"
          fill="#FFFDF8"
          stroke="#292522"
          strokeWidth="1.8"
        />
        <circle cx="67" cy="70" r="7" fill="#F4C059" stroke="#292522" strokeWidth="1.8" />
      </g>

      {/* Right glass tilted left */}
      <g transform="rotate(-11 116 72)">
        <path d="M119 36L124 16" stroke="#292522" strokeWidth="2.8" strokeLinecap="round" />
        <path
          d="M112 36C110 27 103 23 96 25C98 32 104 37 112 36Z"
          fill="#9CB879"
          stroke="#292522"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect
          x="96"
          y="36"
          width="40"
          height="66"
          rx="8"
          fill="#FFF3DE"
          stroke="#292522"
          strokeWidth="2.8"
        />
        <rect x="101" y="54" width="30" height="42" rx="4" fill="#70452F" />
        <rect
          x="114"
          y="46"
          width="11"
          height="11"
          rx="2.5"
          transform="rotate(10 114 46)"
          fill="#FFFDF8"
          stroke="#292522"
          strokeWidth="1.8"
        />
      </g>
    </svg>
  );
}
