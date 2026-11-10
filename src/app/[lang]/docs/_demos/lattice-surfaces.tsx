import { Badge } from "@/components/zero/badge";
import { Lattice } from "@/components/zero/lattice";

const cards = [
  {
    tier: "rare",
    tone: "text-zero-rarity-rare",
    motion: "cascade",
    name: "Canal pass",
    line: "Opens the north locks for one night.",
  },
  {
    tier: "epic",
    tone: "text-zero-rarity-epic",
    motion: "terrain",
    name: "Night shell",
    line: "A coat that reads the weather before you do.",
  },
  {
    tier: "legendary",
    tone: "text-zero-rarity-legendary",
    motion: "pulse",
    name: "Gate key",
    line: "One of four. The other three are spoken for.",
  },
] as const;

export default function LatticeSurfaces() {
  return (
    <ul className="grid w-full gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <li
          key={card.name}
          className="grid border-(length:--zero-stroke-thin) border-zero-line bg-zero-surface"
        >
          <div className="relative h-36 overflow-hidden bg-zero-void">
            {/* the text colour is the colour of the lit cells */}
            <Lattice
              motion={card.motion}
              pitch={11}
              bleed
              interactive
              className={`absolute inset-0 size-full ${card.tone}`}
            />
          </div>
          <div className="grid justify-items-start gap-2 p-4">
            <Badge rarity={card.tier}>{card.tier}</Badge>
            <p className="font-black font-zero text-zero-lg italic">
              {card.name}
            </p>
            <p className="font-medium text-zero-sm text-zero-text-2">
              {card.line}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
