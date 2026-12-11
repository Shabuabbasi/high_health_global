import { cn } from "@/lib/utils";

export type ArtKind =
  | "scissors"
  | "forceps"
  | "needle-holder"
  | "clamp"
  | "retractor"
  | "scalpel"
  | "probe"
  | "extraction"
  | "elevator"
  | "hammer"
  | "mirror"
  | "scaler";

export function artKindFor(title: string, categorySlug?: string | null): ArtKind {
  const t = title.toLowerCase();
  if (t.includes("scissor")) return "scissors";
  if (t.includes("needle holder")) return "needle-holder";
  if (t.includes("hammer")) return "hammer";
  if (t.includes("mirror")) return "mirror";
  if (t.includes("elevator")) return "elevator";
  if (t.includes("curette") || t.includes("scaler")) return "scaler";
  if (t.includes("probe") || t.includes("explorer")) return "probe";
  if (t.includes("scalpel") || t.includes("handle")) return "scalpel";
  if (t.includes("extraction")) return "extraction";
  if (t.includes("retractor")) return "retractor";
  if (categorySlug === "clamps" || t.includes("clamp")) return "clamp";
  if (categorySlug === "retractors") return "retractor";
  return "forceps";
}

const steel = "#c3cfdb";
const edge = "#6b7f95";
const dark = "#415468";

function Rings({ x = 56 }: { x?: number }) {
  return (
    <>
      <circle cx={x} cy={96} r={17} fill="none" stroke={edge} strokeWidth={6} />
      <circle cx={x} cy={144} r={17} fill="none" stroke={edge} strokeWidth={6} />
    </>
  );
}

function Shape({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case "scissors":
      return (
        <g>
          <Rings x={52} />
          <path d="M68 100 L128 122 L210 108 L130 126 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M68 140 L128 118 L210 132 L130 114 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={128} cy={120} r={5} fill={dark} />
        </g>
      );
    case "needle-holder":
    case "clamp":
      return (
        <g>
          <Rings x={52} />
          <path d="M68 100 L126 120 M68 140 L126 120" stroke={edge} strokeWidth={7} strokeLinecap="round" />
          <rect x={112} y={110} width={20} height={20} rx={3} fill={dark} />
          <path
            d={
              kind === "clamp"
                ? "M132 116 L214 112 L214 128 L132 124 Z"
                : "M132 114 L196 114 L206 120 L196 126 L132 126 Z"
            }
            fill={steel}
            stroke={edge}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path d="M150 122 H200" stroke={edge} strokeWidth={1.5} strokeDasharray="3 3" />
          <path d="M90 122 l10 -6 M90 122 l10 6" stroke={dark} strokeWidth={3} />
        </g>
      );
    case "retractor":
      return (
        <g>
          <rect x={26} y={112} width={100} height={16} rx={8} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M126 112 H176 V84 M126 128 H176" fill="none" stroke={edge} strokeWidth={3} />
          <path d="M176 112 V84 h30 v28 z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M176 128 V156 h30 v-28 z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
        </g>
      );
    case "scalpel":
      return (
        <g>
          <rect x={22} y={110} width={120} height={20} rx={10} fill={steel} stroke={edge} strokeWidth={3} />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${40 + i * 10} 114 v12`} stroke={edge} strokeWidth={2} />
          ))}
          <path d="M142 114 H196 L212 120 L196 126 H142 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M160 120 H196" stroke={dark} strokeWidth={2.5} />
        </g>
      );
    case "probe":
      return (
        <g>
          <rect x={80} y={112} width={72} height={16} rx={8} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M80 120 H36 q-10 0 -10 -12" fill="none" stroke={edge} strokeWidth={4} strokeLinecap="round" />
          <path d="M152 120 H196 q14 0 14 14" fill="none" stroke={edge} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "mirror":
      return (
        <g>
          <rect x={22} y={112} width={110} height={16} rx={8} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M132 120 H176" stroke={edge} strokeWidth={5} strokeLinecap="round" />
          <circle cx={196} cy={120} r={16} fill="#eaf4f9" stroke={edge} strokeWidth={4} />
        </g>
      );
    case "elevator":
      return (
        <g>
          <rect x={22} y={108} width={80} height={24} rx={12} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M102 120 H176" stroke={edge} strokeWidth={6} strokeLinecap="round" />
          <path d="M176 120 q30 -4 34 -26 q-6 22 -34 36 z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
        </g>
      );
    case "scaler":
      return (
        <g>
          <rect x={22} y={108} width={80} height={24} rx={12} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M102 120 H160 q30 0 40 -20" fill="none" stroke={edge} strokeWidth={5} strokeLinecap="round" />
          <path d="M196 106 l16 -14" stroke={dark} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case "hammer":
      return (
        <g>
          <rect x={26} y={112} width={110} height={16} rx={8} fill={steel} stroke={edge} strokeWidth={3} />
          <path d="M136 120 H170" stroke={edge} strokeWidth={5} />
          <path d="M170 90 L210 108 V132 L170 150 Z" fill={dark} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
        </g>
      );
    case "extraction":
      return (
        <g>
          <path d="M26 102 Q90 96 128 118 L128 126 Q90 108 26 112 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M26 138 Q90 144 128 124 L128 118 Q90 132 26 128 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M128 118 Q170 126 190 94 L204 100 Q184 150 128 126 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={128} cy={122} r={5} fill={dark} />
        </g>
      );
    case "forceps":
    default:
      return (
        <g>
          <path d="M26 108 L190 117 L214 120 L190 123 L26 132 Q16 120 26 108 Z" fill={steel} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
          <path d="M26 120 H212" stroke={edge} strokeWidth={1.5} />
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M${46 + i * 8} 110 v20`} stroke={edge} strokeWidth={1.5} />
          ))}
        </g>
      );
  }
}

export function InstrumentArt({
  kind,
  className,
}: {
  kind: ArtKind;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label="Illustrative instrument graphic"
      className={cn("h-full w-full", className)}
    >
      <g transform="rotate(-32 120 120)">
        <Shape kind={kind} />
      </g>
    </svg>
  );
}
