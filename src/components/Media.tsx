import Image from "next/image";

type Props = {
  asset: string;
  alt: string;
  available: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
};

// Affiche public/assets/img/<asset> s'il existe, sinon un placeholder « viseur ».
export default function Media({ asset, alt, available, sizes, priority, className = "" }: Props) {
  return (
    <div data-asset={asset} className={`relative overflow-hidden bg-[#0d1016] ${className}`}>
      {available ? (
        <Image src={`/assets/img/${asset}`} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <svg role="img" aria-label={`${alt} (visuel à venir)`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          {/* Grille de cadrage (règle des tiers) */}
          <path d="M133 0V300M267 0V300M0 100H400M0 200H400" stroke="#fff" strokeOpacity=".07" />
          {/* Repères du viseur */}
          <path d="M70 80V60h20M310 60h20v20M330 220v20h-20M90 240H70v-20" fill="none" stroke="#f59e0b" strokeWidth="2" />
          {/* Objectif */}
          <g fill="none" stroke="#94a3b8" strokeOpacity=".45">
            <circle cx="200" cy="140" r="46" />
            <circle cx="200" cy="140" r="30" />
            <circle cx="200" cy="140" r="12" stroke="#f59e0b" strokeOpacity="1" />
          </g>
          {/* Onde audio */}
          <path d="M150 213v8M160 208v18M170 202v30M180 210v14M190 197v40M200 206v22M210 200v34M220 209v16M230 204v26M240 211v12M250 214v6" stroke="#f59e0b" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="156" cy="72" r="4" fill="#ef4444" />
          <text x="166" y="76" fill="#f8fafc" fontSize="11" letterSpacing="2" fontFamily="monospace">REC • 4K</text>
        </svg>
      )}
    </div>
  );
}
