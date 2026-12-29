import { Art } from "./art";

const months = [0, 1, 2, 3, 4];

export function ChatbotCostArt() {
  return (
    <Art
      ground="var(--art-pale)"
      label="Two ways to pay for a chatbot. Ready-made costs the same medium amount every month. Custom starts with one large cost to build it, then a small amount every month."
    >
      <g fontSize="30" fontWeight="700" fill="var(--art-label)">
        <text x="40" y="58">Ready-made</text>
        <text x="40" y="232">Custom</text>
      </g>
      <g fill="var(--art-label)">
        <rect x="40" y="160" width="560" height="4" />
        <rect x="40" y="364" width="560" height="4" />
      </g>
      {months.map((month) => (
        <rect key={month} x={206 + month * 80} y="98" width="62" height="62" fill="var(--marker)" />
      ))}
      <rect x="40" y="254" width="146" height="110" fill="var(--art-cobalt)" />
      <text x="113" y="319" fontSize="30" fontWeight="700" textAnchor="middle" fill="#ffffff">
        Build
      </text>
      {months.map((month) => (
        <rect key={month} x={206 + month * 80} y="344" width="62" height="20" fill="var(--marker)" />
      ))}
      <text x="404" y="402" fontSize="26" textAnchor="middle" fill="var(--art-label)">
        Paid each month
      </text>
    </Art>
  );
}
