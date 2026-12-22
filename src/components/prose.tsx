import { MDXRemote } from "next-mdx-remote/rsc";
import { Console } from "./console";
import { Figure } from "./figure";

const components = { Figure, Playground: Console };

/** MDX body styled by `.prose` in globals.css. */
export function Prose({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
