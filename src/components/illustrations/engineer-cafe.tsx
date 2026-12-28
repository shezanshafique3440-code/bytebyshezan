import { Art } from "./art";

function MenuRow({ y, name }: { y: number; name: string }) {
  return (
    <>
      <text x="56" y={y} fontSize="28" fill="var(--art-ink)">
        {name}
      </text>
      <rect x="198" y={y - 28} width="36" height="36" fill="var(--art-cobalt)" />
      <path
        d={`M216 ${y - 20}v20M206 ${y - 10}h20`}
        stroke="var(--art-card)"
        strokeWidth="4"
      />
    </>
  );
}

export function EngineerCafeArt() {
  return (
    <Art
      ground="var(--marker)"
      label="A menu with chai and paratha, a cart with items in it, and a phone showing an order message that lists two chai, one paratha and a total."
    >
      <rect x="34" y="98" width="222" height="216" fill="var(--art-card)" />
      <text x="56" y="150" fontSize="34" fontWeight="700" fill="var(--art-ink)">
        Menu
      </text>
      <path d="M56 170h178" stroke="var(--art-ink)" strokeWidth="3" />
      <MenuRow y={222} name="Chai" />
      <MenuRow y={280} name="Paratha" />

      <g fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinejoin="round">
        <path d="M280 170h16l14 62h56l12-44h-76" />
      </g>
      <g fill="var(--art-ink)">
        <circle cx="318" cy="254" r="8" />
        <circle cx="358" cy="254" r="8" />
        <path d="M318 148h16v36h-16zM340 158h16v26h-16z" />
      </g>

      <rect x="402" y="26" width="204" height="368" rx="22" fill="var(--art-ink)" />
      <rect x="414" y="56" width="180" height="308" fill="var(--art-bubble)" />
      <path d="M426 96h156v196h-16l-14 20-14-20H426z" fill="var(--art-card)" />
      <g fill="var(--art-ink)">
        <text x="442" y="134" fontSize="27" fontWeight="700">
          New order
        </text>
        <text x="442" y="178" fontSize="27">
          2 chai
        </text>
        <text x="442" y="214" fontSize="27">
          1 paratha
        </text>
        <text x="442" y="268" fontSize="27" fontWeight="700">
          Total
        </text>
      </g>
      <path d="M442 232h124" stroke="var(--art-line)" strokeWidth="3" />
      <rect x="520" y="250" width="46" height="18" fill="var(--art-line)" />
    </Art>
  );
}
