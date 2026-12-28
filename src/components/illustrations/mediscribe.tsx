import { Art, Lines } from "./art";

export function MediScribeArt() {
  return (
    <Art
      ground="var(--art-pale)"
      label="A page of untidy handwritten lines turns into a tidy page with sections headed History, Exam and Plan, and a highlighted note that says codes to review."
    >
      <g transform="rotate(-5 140 210)">
        <rect x="38" y="76" width="206" height="268" fill="var(--art-card)" />
        <g fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 118q8-22 16 0t16 0 16-2 16 2 14-8 20 6" />
          <path d="M62 160q12-18 20 0t18-2 14 4 22-8 14 6 18-6 24 4" />
          <path d="M66 202q6-14 14 0t20 0 12-6 20 6 22-2" />
          <path d="M62 244q10-20 18 0t16 0 20-4 14 4 18-8 26 8" />
          <path d="M64 290q8-16 18 0t16-2 18 4" />
          <path d="M58 206l98-8" strokeWidth="3" />
        </g>
      </g>

      <path d="M268 200h40v-20l38 32-38 32v-20h-40z" fill="var(--art-arrow)" />

      <rect x="368" y="34" width="238" height="352" fill="var(--art-card)" />
      <g fontSize="27" fontWeight="700" fill="var(--art-ink)">
        <text x="390" y="78">History</text>
        <text x="390" y="166">Exam</text>
        <text x="390" y="254">Plan</text>
      </g>
      <Lines x={390} y={92} widths={[190, 144]} />
      <Lines x={390} y={180} widths={[172, 190]} />
      <Lines x={390} y={268} widths={[190, 120]} />
      <rect x="384" y="324" width="206" height="42" fill="var(--marker)" />
      <text x="487" y="354" fontSize="26" fontWeight="700" textAnchor="middle" fill="var(--art-ink)">
        Codes to review
      </text>
    </Art>
  );
}
