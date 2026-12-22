import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Shown under the image. */
  caption?: string;
  /** Where this thing lives, if it is online. */
  href?: string;
};

/** A screenshot in a bordered frame, with a caption. Used from MDX. */
export function Figure({ src, alt, caption, href }: Props) {
  return (
    <figure className="figure">
      <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 780px) 100vw, 700px" />
      {caption && (
        <figcaption>
          {caption}
          {href && (
            <>
              {" "}
              <a href={href} target="_blank" rel="noreferrer">
                See it live
              </a>
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}
