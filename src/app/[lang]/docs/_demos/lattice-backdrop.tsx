import { Badge } from "@/components/zero/badge";
import { Button } from "@/components/zero/button";
import { ArrowRightIcon } from "@/components/zero/icons";
import { Lattice } from "@/components/zero/lattice";

export default function LatticeBackdrop() {
  return (
    <div className="relative isolate w-full overflow-hidden bg-zero-void">
      <Lattice
        motion="terrain"
        pitch={14}
        bleed
        interactive
        className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_right,rgb(0_0_0/0.35),black_60%)]"
      />
      <div className="grid min-h-80 content-end justify-items-start gap-4 p-6 sm:p-10">
        <Badge>Signal found</Badge>
        <p className="font-black font-zero text-zero-2xl italic">
          Move through the grid.
        </p>
        <p className="max-w-sm font-medium text-zero-sm text-zero-text-2">
          The cells follow the pointer and ring where it has been. Click for one
          more ring.
        </p>
        <Button>
          Deploy
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
