const USER = "PerspicaciousGuy";

/**
 * Contributions per day for the last year, 53 weeks x 7 days. The calendar is
 * GraphQL-only and needs a token: without GITHUB_TOKEN this returns null and
 * the commit graph is simply not rendered. Cached for a day.
 */
export async function getContributionWeeks(): Promise<number[][] | null> {
  if (!process.env.GITHUB_TOKEN) return null;

  const query = `
    query {
      user(login: "${USER}") {
        contributionsCollection {
          contributionCalendar {
            weeks { contributionDays { contributionCount } }
          }
        }
      }
    }`;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return (cal.weeks as { contributionDays: { contributionCount: number }[] }[]).map((w) =>
      w.contributionDays.map((d) => d.contributionCount),
    );
  } catch {
    return null;
  }
}
