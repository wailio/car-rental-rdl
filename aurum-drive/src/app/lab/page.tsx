import type { Metadata } from "next";
import { LabGrid } from "./LabGrid";

export const metadata: Metadata = {
  title: "Lab — Location voiture RDL",
  robots: { index: false, follow: false },
};

export default function LabIndexPage() {
  return <LabGrid />;
}
