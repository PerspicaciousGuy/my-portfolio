import Image from "next/image";
import type { HomeProject } from "@/data/site";
import s from "./home.module.css";

type Props = { image: NonNullable<HomeProject["image"]>; sizes: string; priority?: boolean; decorative?: boolean };

/** A project's screenshot, and its dark version when the project has one. The hidden one is not downloaded. */
export function Shot({ image, sizes, priority, decorative }: Props) {
  const { src, alt, dark, centered } = image;
  const base = centered ? s.centered : "";
  return (
    <>
      <Image src={src} alt={decorative ? "" : alt} fill sizes={sizes} priority={priority && !dark} className={dark ? `${base} ${s.onLight}` : base} />
      {dark && <Image src={dark.src} alt={decorative ? "" : dark.alt} fill sizes={sizes} className={`${base} ${s.onDark}`} />}
    </>
  );
}
