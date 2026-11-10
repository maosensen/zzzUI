import { Loader } from "@/components/zero/loader";

export default function LoaderShapes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <Loader size="lg" motion="chase" mask="frame" />
      <Loader size="lg" motion="pulse" mask="diamond" />
      <Loader
        size="lg"
        motion="levels"
        className="text-zero-rarity-legendary"
      />
      <Loader size="lg" motion="cascade" className="text-zero-rarity-rare" />
    </div>
  );
}
