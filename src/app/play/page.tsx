import type { Metadata } from "next";
import { Frame } from "@/components/home/frame";
import { Needle } from "@/components/pages/needle";
import s from "@/components/pages/needle.module.css";

const title = "Thread the needle";
const description = "A small game: fly a thread through the eyes of the letters.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/play" },
  openGraph: { title, description, url: "/play" },
};

export default function PlayPage() {
  return (
    <Frame>
      <header className={s.head}>
        <h1>{title}</h1>
        <p>Fly the thread through the eye of each letter. They get smaller and faster as you go.</p>
      </header>
      <Needle />
    </Frame>
  );
}
