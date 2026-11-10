import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lab } from "./_components/lab";

export const metadata: Metadata = {
  title: "Lattice",
  robots: { index: false, follow: false },
};

/**
 * The lattice prototype: an engine that lights a grid of slant-cut cells, tried here as loaders,
 * a live backdrop and card surfaces before any of it goes to the registry. Local only.
 */
export default function LatticePage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Lab />;
}
