import s from "./pages.module.css";

/** The chapters, in the empty space right of the column. Only shown where they fit. */
export function Toc({ chapters }: { chapters: { id: string; title: string }[] }) {
  return (
    <nav aria-label="On this page" className={s.toc} data-toc>
      <ol>
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`}>{chapter.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
