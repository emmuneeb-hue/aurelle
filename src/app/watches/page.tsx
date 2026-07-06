import type { Metadata } from "next";
import { WatchesView } from "@/components/sections/WatchesView";

export const metadata: Metadata = {
  title: "The Watch — Calibre One",
  description:
    "An interactive assembly of the AURELLE Calibre One. Scroll to build the watch, piece by piece.",
};

export default function WatchesPage() {
  return <WatchesView />;
}
