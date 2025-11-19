import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 90"
      width="150"
      height="68"
      aria-label="ArtisanSkills AfriQua logo"
      {...props}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&display=swap');
          .logo-text {
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
          }
          .emblem-q {
            fill: hsl(var(--primary));
            stroke: hsl(var(--as-charcoal));
            stroke-width: 5;
          }
          .emblem-a-triangle {
            fill: hsl(var(--primary));
            stroke: hsl(var(--as-charcoal));
            stroke-width: 4;
          }
          .emblem-a-text {
            font-family: 'Montserrat', sans-serif;
            font-weight: 900;
            fill: hsl(var(--as-charcoal));
            font-size: 28px;
          }
          .text-main {
            fill: hsl(var(--primary));
            stroke: hsl(var(--as-charcoal));
            stroke-width: 0.5;
            stroke-linejoin: round;
          }
          .text-secondary {
            fill: hsl(var(--as-charcoal));
             stroke: hsl(var(--as-charcoal));
            stroke-width: 0.5;
            stroke-linejoin: round;
          }
           .text-container{
             paint-order: stroke;
             stroke: hsl(var(--as-charcoal));
             stroke-width: 6px;
             stroke-linecap: round;
             stroke-linejoin: round;
           }
        `}
      </style>
      
      {/* Emblem */}
      <g transform="translate(15, 0)">
        <path 
          className="emblem-q"
          d="M100,50 A40,40 0 1,1 100,0 A40,40 0 0,1 100,50 Z M100,10 A30,30 0 1,0 100,40 A30,30 0 0,0 100,10 Z"
        />
         <path 
          d="M 68 24 L 95 24 L 81.5 42 Z"
          className="emblem-a-triangle"
        />
        <text x="75" y="38" className="emblem-a-text">A</text>
         <path 
          className="emblem-q"
          d="M 90 45 C 80 65, 120 60, 110 40"
          fill="none"
          strokeWidth="6"
        />
      </g>
      
      {/* Text */}
      <g className="text-container" transform="translate(0, 75)">
        <text className="logo-text" fontSize="20">
          <tspan className="text-main">ArtisanSkills </tspan>
          <tspan className="text-secondary">Afri</tspan>
          <tspan className="text-main">Q</tspan>
          <tspan className="text-secondary">ua</tspan>
        </text>
      </g>
    </svg>
  );
}
