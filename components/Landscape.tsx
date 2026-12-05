// Hand-drawn style landscape for the home page side panel. Pure SVG: sharp at any size, no image request.
// To use a photo instead, swap this for <img src="/side.jpg" ...> in app/(site)/page.tsx.

// deterministic pseudo-random so server and client render the same flowers
function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const r = rand(42);
const flowers = Array.from({ length: 70 }, () => {
  const x = r() * 400;
  const y = 625 + r() * 95;
  const color = ["#e8453c", "#f28ab2", "#ffd24a", "#ffffff", "#ff8a3d"][Math.floor(r() * 5)];
  return { x, y, s: 3 + (y - 625) / 22 + r() * 2, color };
});
const grass = Array.from({ length: 60 }, () => ({ x: r() * 400, y: 640 + r() * 80, h: 10 + r() * 18, lean: (r() - 0.5) * 8 }));
const pines = [18, 44, 66, 300, 326, 352, 378].map((x, i) => ({ x, y: 528 + (i % 2) * 8, h: 34 + (i % 3) * 8 }));
const farPines = Array.from({ length: 16 }, (_, i) => ({ x: 100 + i * 12 + r() * 6, y: 486 + r() * 6, h: 14 + r() * 6 }));

const Cloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fffdf6">
    <ellipse cx="0" cy="0" rx="34" ry="14" />
    <ellipse cx="-18" cy="-8" rx="18" ry="14" />
    <ellipse cx="10" cy="-14" rx="22" ry="18" />
    <ellipse cx="32" cy="-4" rx="16" ry="12" />
  </g>
);

export default function Landscape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of mountains and a flower meadow" className={className}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc0e6" />
          <stop offset="0.55" stopColor="#bfe3f3" />
          <stop offset="1" stopColor="#fbefd9" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc9e8" />
          <stop offset="1" stopColor="#5fa6cf" />
        </linearGradient>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      <rect width="400" height="720" fill="url(#sky)" />
      <circle cx="292" cy="150" r="66" fill="#ffffff" opacity="0.3" />
      <circle cx="292" cy="150" r="50" fill="#fff6d8" opacity="0.5" />
      <circle cx="292" cy="150" r="38" fill="#ffc861" />
      <Cloud x={84} y={118} s={1.15} />
      <Cloud x={330} y={238} s={0.8} />
      <Cloud x={170} y={262} s={0.65} />
      <path d="M58 196 q7 -7 14 0 q7 -7 14 0 M98 176 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#2d4660" strokeWidth="2" strokeLinecap="round" />

      {/* far range with snow */}
      <path d="M0 372 L42 314 L74 340 L122 252 L156 296 L196 214 L236 282 L262 252 L302 300 L344 232 L382 290 L400 270 V440 H0Z" fill="#a8bfdc" />
      <path d="M122 252 L108 278 L119 271 L127 281 L137 268Z M196 214 L180 244 L192 236 L201 248 L212 238Z M344 232 L330 256 L341 250 L350 260 L358 250Z" fill="#fffdf6" />
      {/* mid range */}
      <path d="M0 430 L58 356 L104 404 L168 334 L226 410 L286 346 L346 400 L400 362 V490 H0Z" fill="#7c9cc3" />
      <path d="M168 334 L154 352 L165 348 L172 356 L182 346Z M286 346 L274 362 L284 358 L291 366 L299 357Z" fill="#e9f1fa" />

      {/* lake */}
      <path d="M90 498 Q200 486 330 500 Q210 516 90 498Z" fill="url(#lake)" />
      {/* hills */}
      <path d="M0 482 Q70 452 150 484 Q90 500 0 506Z" fill="#9ccf86" />
      <path d="M260 488 Q340 456 400 474 V510 Q330 504 260 488Z" fill="#9ccf86" />
      {farPines.map((p, i) => (
        <path key={i} d={`M${p.x} ${p.y} l${p.h / 3} ${p.h} h${(-p.h * 2) / 3}Z`} fill="#3f7d52" opacity="0.8" />
      ))}
      <path d="M0 520 Q110 488 230 522 T400 512 V720 H0Z" fill="#73b366" />
      {pines.map((p, i) => (
        <g key={i} fill="#2c6741">
          <path d={`M${p.x} ${p.y - p.h} l${p.h / 3.2} ${p.h * 0.55} h${-p.h / 1.6}Z`} />
          <path d={`M${p.x} ${p.y - p.h * 0.6} l${p.h / 2.6} ${p.h * 0.62} h${-p.h / 1.3}Z`} />
          <rect x={p.x - 2} y={p.y} width="4" height="7" fill="#6b4a2f" />
        </g>
      ))}
      {/* meadow */}
      <path d="M0 600 Q130 566 250 598 T400 588 V720 H0Z" fill="#5a9e4e" />
      <path d="M0 646 Q150 620 400 640 V720 H0Z" fill="#4c8f43" />
      {grass.map((g, i) => (
        <path key={i} d={`M${g.x} ${g.y} q${g.lean} ${-g.h / 2} ${g.lean * 1.6} ${-g.h}`} stroke="#e7b94a" strokeWidth="2" fill="none" strokeLinecap="round" />
      ))}
      {flowers.map((f, i) => (
        <g key={i}>
          <circle cx={f.x} cy={f.y} r={f.s} fill={f.color} />
          <circle cx={f.x} cy={f.y} r={f.s / 2.8} fill={f.color === "#ffd24a" ? "#e8453c" : "#ffd24a"} />
        </g>
      ))}
      <rect width="400" height="720" filter="url(#grain)" />
    </svg>
  );
}
