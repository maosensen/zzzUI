import { Loader } from "@/components/zero/loader";

const motions = [
  "sweep",
  "fill",
  "charge",
  "pulse",
  "chase",
  "scan",
  "levels",
  "cascade",
  "static",
  "hazard",
] as const;

export default function LoaderMotions() {
  return (
    <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-5">
      {motions.map((motion) => (
        <li key={motion} className="grid justify-items-center gap-3">
          <Loader size="lg" motion={motion} label={`Loading (${motion})`} />
          <span className="font-bold font-zero text-zero-text-2 text-zero-xs italic">
            {motion}
          </span>
        </li>
      ))}
    </ul>
  );
}
