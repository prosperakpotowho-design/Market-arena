/** Detailed stylized SVG characters, one per entertainment mode. */

export interface CharProps {
  action: 'charge' | 'lunge' | 'strike' | 'idle';
  accent: string;
}

/* ---------------- Anime Battle: armored warriors ---------------- */

export function AnimeBull({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="ab-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="ab-armor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
      </defs>
      {/* spiky hair */}
      <path d="M50 4 L60 16 L56 20 L64 24 L54 27 L58 32 L44 30 L34 33 L38 25 L30 24 L40 16 Z" fill="url(#ab-hair)" />
      {/* determined eyes */}
      <path d="M38 40 L48 42" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M62 40 L52 42" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
      {/* battle grin */}
      <path d="M42 50 Q50 56 58 50" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* shoulder armor */}
      <path d="M22 62 Q28 52 38 58 L36 72 Q28 74 22 62 Z" fill="url(#ab-armor)" stroke="#a7f3d0" strokeWidth="1.2" />
      <path d="M78 62 Q72 52 62 58 L64 72 Q72 74 78 62 Z" fill="url(#ab-armor)" stroke="#a7f3d0" strokeWidth="1.2" />
      {/* chest plate */}
      <path d="M34 60 Q50 54 66 60 L62 86 Q50 92 38 86 Z" fill="url(#ab-armor)" stroke="#a7f3d0" strokeWidth="1.4" />
      {/* emblem */}
      <path d="M50 66 L54 74 L50 82 L46 74 Z" fill={accent} />
      {/* great sword */}
      <g transform={action === 'lunge' ? 'rotate(-38 78 78)' : 'rotate(-14 78 78)'}>
        <rect x="76" y="34" width="5" height="44" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="70" y="76" width="17" height="4" rx="2" fill="#b45309" />
        <rect x="76.5" y="80" width="4" height="10" rx="1.5" fill="#7c2d12" />
      </g>
      {action === 'charge' && (
        <path d="M18 30 Q12 40 18 48 M12 36 Q8 42 12 48" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      {action === 'lunge' && (
        <path d="M6 44 Q20 20 44 12" stroke={accent} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeDasharray="4 4" />
      )}
    </svg>
  );
}

export function AnimeBear({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="ab-bear-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id="ab-bear-armor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      {/* swept-back horns of hair */}
      <path d="M36 6 Q28 18 34 30 Q40 20 42 12 Z" fill="url(#ab-bear-hair)" />
      <path d="M64 6 Q72 18 66 30 Q60 20 58 12 Z" fill="url(#ab-bear-hair)" />
      {/* cold narrowed eyes */}
      <path d="M38 42 L48 40" stroke="#1a0505" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M62 42 L52 40" stroke="#1a0505" strokeWidth="2.4" strokeLinecap="round" />
      {/* smirk */}
      <path d="M43 51 Q50 47 57 52" stroke="#1a0505" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* pauldrons */}
      <path d="M20 64 Q28 54 38 60 L36 74 Q26 76 20 64 Z" fill="url(#ab-bear-armor)" stroke="#fecaca" strokeWidth="1.2" />
      <path d="M80 64 Q72 54 62 60 L64 74 Q74 76 80 64 Z" fill="url(#ab-bear-armor)" stroke="#fecaca" strokeWidth="1.2" />
      {/* chest plate */}
      <path d="M34 62 Q50 56 66 62 L62 88 Q50 94 38 88 Z" fill="url(#ab-bear-armor)" stroke="#fecaca" strokeWidth="1.4" />
      {/* crescent emblem */}
      <path d="M50 68 Q58 74 50 84 Q54 76 50 68 Z" fill={accent} />
      {/* curved blade */}
      <g transform={action === 'strike' ? 'rotate(34 22 78)' : 'rotate(14 22 78)'}>
        <path d="M22 34 Q14 56 20 78 L26 78 Q30 54 26 34 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="14" y="76" width="17" height="4" rx="2" fill="#450a0a" />
      </g>
      {action === 'strike' && (
        <>
          <path d="M8 20 Q24 34 36 30" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M4 34 Q16 44 28 42" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

/* ---------------- Sports Broadcast: jersey athletes ---------------- */

export function SportsBull({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="sp-jersey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      {/* headband */}
      <rect x="30" y="30" width="40" height="7" rx="3.5" fill="#fbbf24" />
      {/* face */}
      <circle cx="50" cy="42" r="14" fill="#fcd9b8" />
      {/* focused eyes */}
      <circle cx="44" cy="41" r="1.8" fill="#1f2937" />
      <circle cx="56" cy="41" r="1.8" fill="#1f2937" />
      <path d="M46 49 Q50 52 54 49" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* number 9 jersey */}
      <path d="M30 62 L42 58 L50 62 L58 58 L70 62 L66 92 L34 92 Z" fill="url(#sp-jersey)" stroke="#a7f3d0" strokeWidth="1.2" />
      <text x="50" y="82" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fef3c7">
        9
      </text>
      {/* running arms */}
      <path
        d={action === 'lunge' ? 'M30 64 L14 52' : 'M30 64 L18 70'}
        stroke="#fcd9b8"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d={action === 'lunge' ? 'M70 64 L86 52' : 'M70 64 L82 70'}
        stroke="#fcd9b8"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* legs mid-stride */}
      <path d={action === 'lunge' ? 'M40 92 L28 106' : 'M40 92 L38 106'} stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path d={action === 'lunge' ? 'M60 92 L76 104' : 'M60 92 L64 106'} stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      {/* speed lines */}
      {action === 'lunge' && (
        <path d="M84 66 L96 62 M84 74 L96 72" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      )}
      {action === 'charge' && <path d="M20 78 Q14 84 20 90" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />}
    </svg>
  );
}

export function SportsBear({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="sp-bear-jersey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      {/* sweatband */}
      <rect x="30" y="30" width="40" height="7" rx="3.5" fill="#e5e7eb" />
      {/* face */}
      <circle cx="50" cy="42" r="14" fill="#e8b48a" />
      {/* intense eyes */}
      <circle cx="44" cy="41" r="1.8" fill="#1f2937" />
      <circle cx="56" cy="41" r="1.8" fill="#1f2937" />
      <path d="M45 49 Q50 46 55 50" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* number 4 jersey */}
      <path d="M30 62 L42 58 L50 62 L58 58 L70 62 L66 92 L34 92 Z" fill="url(#sp-bear-jersey)" stroke="#fecaca" strokeWidth="1.2" />
      <text x="50" y="82" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fee2e2">
        4
      </text>
      {/* sprinting arms */}
      <path
        d={action === 'strike' ? 'M30 64 L12 74' : 'M30 64 L18 70'}
        stroke="#e8b48a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d={action === 'strike' ? 'M70 64 L88 54' : 'M70 64 L82 70'}
        stroke="#e8b48a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* legs */}
      <path d={action === 'strike' ? 'M40 92 L22 104' : 'M40 92 L38 106'} stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
      <path d={action === 'strike' ? 'M60 92 L80 102' : 'M60 92 L64 106'} stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
      {/* dust burst on counter */}
      {action === 'strike' && (
        <path d="M12 90 L4 88 M14 98 L6 100 M90 88 L98 84" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      )}
    </svg>
  );
}

/* ---------------- Market Detective: trench coat sleuths ---------------- */

export function DetectiveBull({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="dt-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4a855" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* fedora */}
      <ellipse cx="50" cy="26" rx="26" ry="5" fill="#451a03" />
      <path d="M32 26 Q34 12 50 12 Q66 12 68 26 Z" fill="#57250a" />
      <rect x="32" y="22" width="36" height="4" fill={accent} />
      {/* face shadow */}
      <circle cx="50" cy="40" r="13" fill="#e8c39a" />
      {/* piercing eyes */}
      <circle cx="44" cy="39" r="1.8" fill="#111827" />
      <circle cx="56" cy="39" r="1.8" fill="#111827" />
      {/* thoughtful frown */}
      <path d="M45 48 Q50 46 55 48" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* trench coat */}
      <path d="M32 56 L50 52 L68 56 L72 96 L28 96 Z" fill="url(#dt-coat)" stroke="#451a03" strokeWidth="1.2" />
      <path d="M50 54 L50 96" stroke="#451a03" strokeWidth="1.4" />
      {/* magnifying glass */}
      <g transform={action === 'lunge' ? 'translate(10 -6)' : ''}>
        <circle cx="82" cy="58" r="9" fill="#dbeafe" fillOpacity="0.45" stroke="#0f172a" strokeWidth="2.4" />
        <path d="M88 66 L96 76" stroke="#0f172a" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      {/* notebook arm */}
      <path d="M32 60 L20 74" stroke="#d4a855" strokeWidth="7" strokeLinecap="round" />
      <rect x="10" y="70" width="12" height="14" rx="2" fill="#f5f5f4" stroke="#a8a29e" />
      {/* glowing clue lines */}
      {action === 'charge' && (
        <>
          <circle cx="82" cy="58" r="12" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.6" />
          <path d="M88 44 L92 38" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {action === 'lunge' && (
        <path d="M70 34 Q80 28 88 34" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="3 3" />
      )}
    </svg>
  );
}

export function DetectiveBear({ action, accent }: CharProps) {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full">
      <defs>
        <linearGradient id="dt-bear-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b7280" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
      </defs>
      {/* wide-brim hat */}
      <ellipse cx="50" cy="26" rx="27" ry="5" fill="#0f172a" />
      <path d="M31 26 Q34 10 50 10 Q66 10 69 26 Z" fill="#1e293b" />
      <rect x="31" y="22" width="38" height="4" fill={accent} />
      {/* shadowed face */}
      <circle cx="50" cy="40" r="13" fill="#c8a284" />
      {/* gleaming eyes under shadow */}
      <path d="M36 34 L64 34 L60 40 L40 40 Z" fill="#0f172a" opacity="0.85" />
      <circle cx="44" cy="38" r="1.6" fill={accent} />
      <circle cx="56" cy="38" r="1.6" fill={accent} />
      {/* cold smirk */}
      <path d="M44 48 Q50 52 56 47" stroke="#1f2937" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* dark coat */}
      <path d="M32 56 L50 52 L68 56 L74 96 L26 96 Z" fill="url(#dt-bear-coat)" stroke="#020617" strokeWidth="1.2" />
      {/* cigar */}
      <path d="M56 47 L66 45" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
      <circle cx="67" cy="45" r="1.6" fill="#f97316" />
      {/* flashlight beam on strike */}
      {action === 'strike' && (
        <>
          <path d="M12 40 L2 30 L2 62 L12 52 Z" fill="#fef08a" opacity="0.4" />
          <rect x="10" y="42" width="10" height="8" rx="2" fill="#334155" stroke="#0f172a" />
        </>
      )}
      {/* reaching arm */}
      <path d={action === 'strike' ? 'M68 60 L86 68' : 'M68 60 L82 62'} stroke="#374151" strokeWidth="7" strokeLinecap="round" />
      {action === 'strike' && (
        <path d="M4 26 Q14 34 12 44" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
      )}
    </svg>
  );
}
