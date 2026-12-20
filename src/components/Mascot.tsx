export default function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" className={className} role="img" aria-label="Nova the mascot flying with a rainbow trail">
      <defs>
        <linearGradient id="sc" x1="0" x2="1"><stop offset="0" stopColor="#2dd4ff"/><stop offset=".5" stopColor="#c616b9"/><stop offset="1" stopColor="#ff7a45"/></linearGradient>
        <radialGradient id="gl" cx=".7" cy=".5"><stop offset="0" stopColor="#fff6c8"/><stop offset="1" stopColor="#ffb347" stopOpacity="0"/></radialGradient>
      </defs>
      <g opacity=".95">
        {["#ff4d4d","#ff9f1c","#ffe14d","#3ddc84","#2d9cff","#9b5cff"].map((c, i) => <path key={c} d={`M170 ${120 + i * 9} L320 ${100 + i * 16} L320 ${112 + i * 16} L170 ${130 + i * 9}Z`} fill={c} />)}
      </g>
      <circle cx="170" cy="140" r="90" fill="url(#gl)" />
      <ellipse cx="110" cy="140" rx="78" ry="70" fill="#ffd93b" />
      <circle cx="62" cy="82" r="18" fill="#ffd93b"/><circle cx="118" cy="76" r="18" fill="#ffd93b"/>
      <ellipse cx="110" cy="185" rx="56" ry="22" fill="#e9e6ff" opacity=".8"/>
      <circle cx="62" cy="130" r="6" fill="#141c26"/><circle cx="92" cy="128" r="6" fill="#141c26"/>
      <path d="M68 146 Q78 156 90 146" stroke="#141c26" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M100 150 Q150 120 190 150 L180 185 Q140 170 96 178Z" fill="url(#sc)" />
    </svg>
  );
}
