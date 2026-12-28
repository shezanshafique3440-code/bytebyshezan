import { Art } from "./art";

export function SupportChatbotArt() {
  return (
    <Art
      ground="var(--art-cobalt)"
      label="A customer asks, “Can I return worn shoes?” The chatbot answers, “Sorry, worn items can’t be returned,” with a link to its source, the returns policy."
    >
      <path d="M190 44h406v82h-40l22 28-62-28H190z" fill="var(--marker)" />
      <text x="216" y="95" fontSize="30" fontWeight="700" fill="var(--art-ink)">
        Can I return worn shoes?
      </text>

      <path d="M44 178h452v190H124l-62 28 22-28H44z" fill="var(--art-card)" />
      <g fontSize="30" fill="var(--art-ink)">
        <text x="74" y="228">Sorry, worn items</text>
        <text x="74" y="266">can’t be returned.</text>
      </g>
      <path d="M74 290h392" stroke="var(--art-line)" strokeWidth="2" />
      <g stroke="var(--art-link)" strokeWidth="4" fill="none">
        <path d="M76 312h16l8 8v24H76z" />
        <path d="M116 344h268" strokeWidth="3" />
      </g>
      <text x="116" y="337" fontSize="27" fontWeight="700" fill="var(--art-link)">
        Source: Returns policy
      </text>
    </Art>
  );
}
