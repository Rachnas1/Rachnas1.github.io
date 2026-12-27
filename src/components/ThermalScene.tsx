import { useRef } from "react";

// An original drawing. The same shapes are painted twice: once as a camera sees them at night,
// once by how warm they would be. It is an illustration, not model output.
const visible = {
  sky: "#0c1030", far: "#141a40", near: "#1b2150", side: "#171c46", window: "#e9b85c", dim: "#2a3064", road: "#262a4a", walk: "#33385f",
  mark: "#8d92b5", pole: "#0b0e26", lamp: "#ffe6ae", glow: 0.55, car: "#3a4078", glass: "#0f1433", tyre: "#080a1c", tail: "#ff3d3d",
  exhaust: "#262a4a", person: "#161b40", head: "#1a1f47", coat: "#1c2149", trunk: "#0e1230", leaf: "#10183a",
};
type Paint = typeof visible;
const infrared: Paint = {
  sky: "#12062e", far: "#3a0f5e", near: "#571675", side: "#4b126b", window: "#a5237c", dim: "#6d1b7f", road: "#7c1d80", walk: "#97227c",
  mark: "#8a2080", pole: "#3a0f5e", lamp: "#fff3c4", glow: 0, car: "#b32a70", glass: "#4b126b", tyre: "#f58a1f", tail: "#e0563f",
  exhaust: "#fff3c4", person: "#ffc23d", head: "#fff3c4", coat: "#f58a1f", trunk: "#4b126b", leaf: "#3f1064",
};

function Person({ x, y, s, p }: { x: number; y: number; s: number; p: Paint }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-11 62 L-18 128 M10 62 L20 126" stroke={p.person} strokeWidth="15" strokeLinecap="round" />
      <path d="M-20 8 Q0 -8 20 8 L23 70 Q0 80 -23 70 Z" fill={p.coat} />
      <path d="M-18 14 L-32 56 M18 14 L33 52" stroke={p.coat} strokeWidth="11" strokeLinecap="round" />
      <circle cy="-20" r="15" fill={p.head} />
    </g>
  );
}

function Street({ p, id }: { p: Paint; id: string }) {
  const grid = (rows: number, cols: number) => Array.from({ length: rows * cols }, (_, i) => [Math.floor(i / cols), i % cols]);
  return (
    <svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={p.lamp} stopOpacity={p.glow} />
          <stop offset="1" stopColor={p.lamp} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="900" fill={p.sky} />
      <path d="M200 400 V300 H268 V250 H330 V330 H372 V280 H430 V340 H486 V240 H556 V310 H640 V620 H200 Z" fill={p.far} />
      <path d="M0 110 H204 V640 H0 Z" fill={p.near} />
      <path d="M204 110 L262 190 V622 L204 640 Z" fill={p.side} />
      {grid(9, 4).map(([r, c]) => <rect key={`${r}-${c}`} x={28 + c * 44} y={150 + r * 48} width="22" height="28" fill={(r * 7 + c * 5) % 4 ? p.dim : p.window} />)}
      <path d="M800 60 H640 V640 H800 Z" fill={p.near} />
      <path d="M640 60 L580 160 V622 L640 640 Z" fill={p.side} />
      {grid(10, 3).map(([r, c]) => <rect key={`${r}-${c}`} x={662 + c * 46} y={96 + r * 50} width="24" height="30" fill={(r * 3 + c * 5) % 5 ? p.dim : p.window} />)}
      <path d="M0 640 L262 612 H580 L800 640 V900 H0 Z" fill={p.walk} />
      <path d="M330 612 H500 L780 900 H20 Z" fill={p.road} />
      <path d="M411 625 h8 l4 32 h-15 Z M405 680 h20 l7 52 h-33 Z M396 770 h38 l14 100 h-66 Z" fill={p.mark} opacity=".7" />
      <path d="M560 660 q-6 -120 4 -190" stroke={p.trunk} strokeWidth="13" fill="none" />
      <g fill={p.leaf}><circle cx="562" cy="430" r="52" /><circle cx="528" cy="462" r="36" /><circle cx="600" cy="465" r="38" /></g>
      <path d="M232 690 V330 Q232 300 265 300 H298" stroke={p.pole} strokeWidth="9" fill="none" />
      <circle cx="302" cy="308" r="190" fill={`url(#${id}-glow)`} />
      <ellipse cx="302" cy="306" rx="20" ry="9" fill={p.lamp} />
      <g transform="translate(318 640)">
        <path d="M-78 40 Q-74 4 -52 -34 Q-46 -46 -30 -46 H30 Q46 -46 52 -34 Q74 4 78 40 V92 H-78 Z" fill={p.car} />
        <path d="M-52 2 Q-46 -22 -38 -32 H38 Q46 -22 52 2 Z" fill={p.glass} />
        <rect x="-72" y="22" width="34" height="14" rx="3" fill={p.tail} /><rect x="38" y="22" width="34" height="14" rx="3" fill={p.tail} />
        <rect x="-74" y="90" width="28" height="26" rx="5" fill={p.tyre} /><rect x="46" y="90" width="28" height="26" rx="5" fill={p.tyre} />
        <ellipse cx="-26" cy="94" rx="11" ry="7" fill={p.exhaust} />
      </g>
      <Person x={478} y={668} s={0.72} p={p} />
      <Person x={592} y={690} s={1.05} p={p} />
      <Person x={690} y={660} s={0.8} p={p} />
    </svg>
  );
}

export default function ThermalScene() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="lens absolute inset-0 overflow-hidden bg-[#0c1030]">
      <Street p={visible} id="v" />
      <div className="infrared absolute inset-0"><Street p={infrared} id="i" /></div>
      <div className="edge pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white">
        <span className="absolute top-[42%] left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white text-[#17142b] shadow-lg">
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 1 7l5 5M16 2l5 5-5 5" /></svg>
        </span>
      </div>
      <input
        type="range" min="0" max="100" defaultValue="52" aria-label="Compare the visible and infrared views of the street"
        onInput={(e) => box.current?.style.setProperty("--x", `${e.currentTarget.value}%`)}
        className="absolute inset-0 m-0 size-full"
      />
    </div>
  );
}
