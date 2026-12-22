import { site } from "@/data/site";
import { getPosts } from "@/lib/posts";
import { shareCard, SHARE_SIZE } from "@/lib/share-card";

export const alt = `Blog by ${site.name}`;
export const size = SHARE_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return shareCard({ kind: "blog", slugs: (await getPosts()).map((post) => post.slug) });
}
