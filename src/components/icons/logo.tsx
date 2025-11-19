import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 150 60"
      width="120"
      height="50"
      aria-label="ArtsanSkills AfriQ logo"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="25"
        fontFamily="'Montserrat', sans-serif"
        fontSize="28"
        fontWeight="bold"
        fill="url(#logo-gradient)"
      >
        ArtsanSkills
      </text>
      <text
        x="0"
        y="55"
        fontFamily="'Montserrat', sans-serif"
        fontSize="28"
        fontWeight="normal"
        fill="hsl(var(--foreground))"
      >
        AfriQ
      </text>
    </svg>
  );
}
