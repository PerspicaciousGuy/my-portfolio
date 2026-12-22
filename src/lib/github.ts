const USER = "PerspicaciousGuy";

export type Day = { date: string; count: number };

/**
 * Contributions per day for the last year, oldest first. The calendar is
 * GraphQL-only and needs a token: without GITHUB_TOKEN this returns null and
 * the commit graph is simply not rendered. Cached for a day.
 */
export async function getContributions(): Promise<Day[] | null> {
  if (!process.env.GITHUB_TOKEN) return null;

  const query = `
    query {
      user(login: "${USER}") {
        contributionsCollection {
          contributionCalendar {
            weeks { contributionDays { date contributionCount } }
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
    return (cal.weeks as { contributionDays: { date: string; contributionCount: number }[] }[]).flatMap((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
    );
  } catch {
    return null;
  }
}
