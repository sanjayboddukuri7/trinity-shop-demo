import { photoUrl, type GadgetKind, type Product } from './shops';

/** A product picture: an Unsplash photo, or a gadget drawn in code (phones use made-up brands, so no real product photos). */
export function ProductImage({ p, w = 500, className = '', eager = false }: { p: Product; w?: number; className?: string; eager?: boolean }) {
  if (p.photo) {
    return (
      <div className={`overflow-hidden bg-soft ${className}`}>
        <img src={photoUrl(p.photo.id, w)} alt={p.name} loading={eager ? 'eager' : 'lazy'} decoding="async" className="w-full h-full object-cover" />
      </div>
    );
  }
  const g = p.gadget!;
  return (
    <div className={`relative overflow-hidden grid place-items-center ${className}`} style={{ background: `radial-gradient(90% 80% at 50% 30%, #FFFFFF, #E9EEF7)` }} role="img" aria-label={`${p.name} (illustration)`}>
      <Gadget kind={g.kind} colors={g.colors} />
    </div>
  );
}

function Gadget({ kind, colors: [a, b] }: { kind: GadgetKind; colors: [string, string] }) {
  switch (kind) {
    case 'phone':
      return (
        <svg viewBox="0 0 200 200" className="w-[78%] h-[78%]" aria-hidden>
          <defs>
            <linearGradient id={`ph-${a.slice(1)}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
          </defs>
          {/* back */}
          <rect x="96" y="22" width="72" height="150" rx="14" fill={`url(#ph-${a.slice(1)})`} transform="rotate(8 132 97)" />
          <rect x="108" y="32" width="30" height="40" rx="8" fill="#0F172A" opacity=".85" transform="rotate(8 132 97)" />
          <circle cx="118" cy="44" r="6" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" transform="rotate(8 132 97)" />
          <circle cx="129" cy="60" r="5" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" transform="rotate(8 132 97)" />
          {/* front */}
          <rect x="34" y="26" width="76" height="154" rx="15" fill="#0F172A" />
          <rect x="38" y="30" width="68" height="146" rx="12" fill={`url(#ph-${a.slice(1)})`} opacity=".9" />
          <circle cx="72" cy="38" r="3" fill="#0F172A" />
          <rect x="46" y="120" width="52" height="8" rx="4" fill="#fff" opacity=".85" />
          <rect x="52" y="134" width="40" height="5" rx="2.5" fill="#fff" opacity=".55" />
          <text x="72" y="92" textAnchor="middle" fontFamily="Inter" fontSize="20" fontWeight="700" fill="#fff">10:08</text>
        </svg>
      );
    case 'buds':
      return (
        <svg viewBox="0 0 200 200" className="w-[70%] h-[70%]" aria-hidden>
          <rect x="45" y="95" width="110" height="70" rx="34" fill={b} />
          <rect x="45" y="95" width="110" height="18" rx="9" fill="#fff" opacity=".12" />
          <circle cx="100" cy="150" r="3" fill={a} />
          {[70, 130].map((x, i) => (
            <g key={x} transform={`rotate(${i ? 15 : -15} ${x} 70)`}>
              <ellipse cx={x} cy="62" rx="20" ry="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <rect x={x - 6} y="70" width="12" height="38" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx={x} cy="58" r="8" fill={a} opacity=".8" />
            </g>
          ))}
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 200 200" className="w-[70%] h-[70%]" aria-hidden>
          <rect x="74" y="10" width="52" height="180" rx="16" fill={a} />
          <rect x="56" y="52" width="88" height="100" rx="24" fill={b} />
          <rect x="62" y="58" width="76" height="88" rx="19" fill="#020617" />
          <text x="100" y="98" textAnchor="middle" fontFamily="Inter" fontSize="22" fontWeight="700" fill="#fff">10:08</text>
          <path d="M76 118 h12 l5 -10 l6 18 l5 -8 h20" stroke={a} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="144" y="86" width="6" height="18" rx="3" fill={b} />
        </svg>
      );
    case 'charger':
      return (
        <svg viewBox="0 0 200 200" className="w-[70%] h-[70%]" aria-hidden>
          <rect x="60" y="50" width="80" height="80" rx="14" fill="#F8FAFC" stroke={b} strokeWidth="3" />
          <rect x="78" y="30" width="8" height="22" rx="2" fill={b} />
          <rect x="114" y="30" width="8" height="22" rx="2" fill={b} />
          <rect x="88" y="108" width="24" height="8" rx="4" fill={b} />
          <text x="100" y="96" textAnchor="middle" fontFamily="Inter" fontSize="18" fontWeight="800" fill="#2563EB">33W</text>
          <path d="M100 130 C 100 160, 150 150, 150 185" stroke={b} strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'speaker':
      return (
        <svg viewBox="0 0 200 200" className="w-[72%] h-[72%]" aria-hidden>
          <rect x="36" y="60" width="128" height="90" rx="45" fill={a} />
          <rect x="44" y="68" width="112" height="74" rx="37" fill={b} opacity=".9" />
          {[0, 1, 2, 3, 4, 5, 6].map(i => <circle key={i} cx={70 + i * 10} cy="105" r="3" fill="#fff" opacity=".35" />)}
          <circle cx="100" cy="105" r="22" fill="none" stroke={a} strokeWidth="5" />
          <rect x="88" y="52" width="24" height="10" rx="5" fill={b} />
        </svg>
      );
  }
}
