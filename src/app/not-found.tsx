import type { Metadata } from "next";
import { Frame } from "@/components/home/frame";
import { LooseEnd } from "@/components/pages/loose-end";
import { Needle } from "@/components/pages/needle";
import s from "@/components/pages/needle.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Frame>
      <LooseEnd />
      <section aria-labelledby="needle" className={s.after}>
        <h2 id="needle">Or stay and thread a few letters</h2>
        <Needle />
      </section>
    </Frame>
  );
}
