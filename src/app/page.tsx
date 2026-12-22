import { Home } from "@/components/home/home";
import { getContributionWeeks } from "@/lib/github";

export default async function Page() {
  return <Home weeks={await getContributionWeeks()} />;
}
