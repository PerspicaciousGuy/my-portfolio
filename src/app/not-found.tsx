import type { Metadata } from "next";
import { Frame } from "@/components/home/frame";
import { LooseEnd } from "@/components/pages/loose-end";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Frame>
      <LooseEnd />
    </Frame>
  );
}
