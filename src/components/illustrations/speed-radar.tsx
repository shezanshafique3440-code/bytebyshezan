import { Art } from "./art";

function DetectionBox({
  x,
  y,
  width,
  height,
  label,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="none"
        stroke="var(--marker)"
        strokeWidth="5"
      />
      <rect x={x - 2.5} y={y - 38} width="142" height="38" fill="var(--marker)" />
      <text x={x + 10} y={y - 10} fontSize="27" fontWeight="700" fill="var(--art-ink)">
        {label}
      </text>
    </>
  );
}

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="var(--art-ink)" />
      <circle cx={x} cy={y} r={r * 0.45} fill="var(--art-card)" />
    </>
  );
}

export function SpeedRadarArt() {
  return (
    <Art
      ground="var(--art-night)"
      label="A roadside camera watches a van and a car on a two-lane road. Each has a detection box around it, labelled Vehicle 1 and Vehicle 2, and a dotted trail showing where it has been."
    >
      <path d="M0 196h640v224H0z" fill="var(--art-road)" />
      <path d="M0 196h640" stroke="var(--art-card)" strokeWidth="4" />
      <path d="M0 298h640" stroke="var(--art-card)" strokeWidth="6" strokeDasharray="52 38" />

      <g fill="var(--marker)">
        {[600, 624].map((x) => (
          <circle key={x} cx={x} cy="222" r="6" />
        ))}
        {[14, 38].map((x) => (
          <circle key={x} cx={x} cy="352" r="6" />
        ))}
      </g>

      {/* Camera on a pole */}
      <g fill="var(--art-sky)">
        <path d="M66 194V62h84v10H76v122z" />
        <path d="M132 46h62v42h-62zM194 56l22-10v42l-22-10z" />
      </g>

      {/* Van, heading left in the far lane */}
      <g transform="translate(60 0)">
      <path d="M306 244v-44l34-54h162v98z" fill="var(--art-sky)" />
      <path d="M326 196l22-34h38v34z" fill="var(--art-ink)" />
      <Wheel x={350} y={246} r={20} />
      <Wheel x={460} y={246} r={20} />
      <DetectionBox x={292} y={130} width={226} height={146} label="Vehicle 1" />
      </g>

      {/* Car, heading right in the near lane */}
      <g transform="translate(-28 0)">
      <path d="M108 372v-42l40-10 34-42h92l42 42 32 12v40z" fill="var(--art-card)" />
      <path d="M170 320l24-30h28v30zM234 290h34l30 30h-64z" fill="var(--art-ink)" />
      <Wheel x={160} y={374} r={22} />
      <Wheel x={296} y={374} r={22} />
      <DetectionBox x={92} y={262} width={272} height={142} label="Vehicle 2" />
      </g>
    </Art>
  );
}
