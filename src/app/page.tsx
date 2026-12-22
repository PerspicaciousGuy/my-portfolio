import { Home } from "@/components/home/home";
import { getContributions } from "@/lib/github";

export default async function Page() {
  return <Home days={await getContributions()} />;
}
