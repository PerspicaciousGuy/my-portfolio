import { shareCard, SHARE_SIZE } from "@/lib/share-card";

export const alt = "Thread the needle, a small game: a blue thread woven through the word good";
export const size = SHARE_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareCard({ kind: "play" });
}
