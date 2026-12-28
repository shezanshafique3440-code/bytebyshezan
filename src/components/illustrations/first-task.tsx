import { Art } from "./art";

const jobs = [
  { y: 52, name: "Handle my invoices", yes: 2 },
  { y: 164, name: "Draft a late-bill reminder", yes: 4 },
  { y: 276, name: "Decide on refunds", yes: 1 },
];

export function FirstTaskArt() {
  return (
    <Art
      ground="var(--art-pale)"
      label="Three jobs, each with four boxes to tick. Only “Draft a late-bill reminder” has all four ticks, and it is highlighted."
    >
      {jobs.map(({ y, name, yes }) => {
        const chosen = yes === 4;
        const x = chosen ? 40 : 72;
        return (
          <g key={name}>
            <rect
              x={x}
              y={y}
              width={chosen ? 560 : 496}
              height="96"
              fill={chosen ? "var(--marker)" : "var(--art-card)"}
            />
            <text
              x={x + 24}
              y={y + 42}
              fontSize="29"
              fontWeight={chosen ? 700 : 400}
              fill="var(--art-ink)"
            >
              {name}
            </text>
            {[0, 1, 2, 3].map((box) => {
              const left = x + 26 + box * 36;
              return (
                <g key={box} fill="none" stroke="var(--art-ink)" strokeWidth="3">
                  <rect x={left} y={y + 58} width="22" height="22" />
                  {box < yes && (
                    <path d={`M${left + 5} ${y + 69}l5 6 9-12`} strokeWidth="4" />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </Art>
  );
}
