import { useId } from "react";

/** A shiny gold coin in SVG: milled rim, raised inner ring, a stamped star, and a glint that sweeps across the face. Spins in 3D about its vertical axis. */
export function Coin({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const star = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 17 : 40, a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
    return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}f`} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff7c2" /><stop offset=".35" stopColor="#fbbf24" /><stop offset=".75" stopColor="#b45309" /><stop offset="1" stopColor="#78350f" /></radialGradient>
        <linearGradient id={`${id}r`} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset=".5" stopColor="#b45309" /><stop offset="1" stopColor="#fcd34d" /></linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id={`${id}c`}><circle cx="100" cy="100" r="92" /></clipPath>
      </defs>
      <circle cx="100" cy="100" r="98" fill={`url(#${id}r)`} />
      <circle cx="100" cy="100" r="92" fill={`url(#${id}f)`} />
      <circle cx="100" cy="100" r="98" fill="none" stroke="#78350f" strokeOpacity=".5" strokeWidth="3" strokeDasharray="1.6 2.4" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#fef3c7" strokeOpacity=".55" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="72" fill="none" stroke="#78350f" strokeOpacity=".35" strokeWidth="1.5" />
      <polygon points={star} fill="#fde68a" stroke="#92400e" strokeWidth="1.5" strokeLinejoin="round" />
      <g clipPath={`url(#${id}c)`}><rect className="coin-glint" x="-70" y="0" width="60" height="200" fill={`url(#${id}w)`} /></g>
    </svg>
  );
}
