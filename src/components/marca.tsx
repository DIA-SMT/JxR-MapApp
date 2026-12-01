/**
 * Marca "El mapa rosa" — isotipo: un mapa plegado en blanco sobre rosa
 * (#E14F82) con un pin azul marino (#14213D) marcando el territorio.
 */

export function InsigniaMapaRosa({ tam = 30 }: { tam?: number }) {
  return (
    <svg width={tam} height={tam} viewBox="0 0 64 64" aria-hidden>
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#E14F82" />
      {/* Mapa plegado en tres paños */}
      <path d="M11 21 L23 16 L23 46 L11 51 Z" fill="#ffffff" />
      <path d="M23 16 L41 22 L41 52 L23 46 Z" fill="#F9D3E0" />
      <path d="M41 22 L53 17 L53 47 L41 52 Z" fill="#ffffff" />
      {/* Pin */}
      <path
        d="M32 45 C32 45 22.5 35.5 22.5 28.5 A9.5 9.5 0 0 1 41.5 28.5 C41.5 35.5 32 45 32 45 Z"
        fill="#14213D"
        stroke="#E14F82"
        strokeWidth="2"
      />
      <circle cx="32" cy="28.5" r="3.6" fill="#E14F82" />
    </svg>
  );
}

export function LogoMapaRosa({ tam = 30 }: { tam?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <InsigniaMapaRosa tam={tam} />
      <div className="leading-none">
        <div className="text-[8px] font-semibold tracking-[0.18em] text-texto-2 uppercase">Comando territorial</div>
        <div className="text-sm font-extrabold tracking-tight">
          El mapa <span className="text-[#E14F82]">rosa</span>
        </div>
      </div>
    </div>
  );
}
