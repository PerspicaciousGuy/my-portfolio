"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { API_BASE, playgroundRequests } from "@/data/playground";

type Result = {
  status: number;
  ms: number;
  rateLimit: { limit: string | null; remaining: string | null };
  body: unknown;
};

/**
 * A live console against the real ExerciseDB API. Requests go through
 * /api/playground, which holds the demo key server-side, so the browser never
 * sees it.
 */
export function Console() {
  const [active, setActive] = useState(playgroundRequests[0]);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  // Ignore a slow response if the visitor has since picked another request.
  const seq = useRef(0);

  const fetchResult = useCallback(async (path: string, mine: number) => {
    try {
      const res = await fetch(`/api/playground?path=${encodeURIComponent(path)}`);
      const json = await res.json();
      if (mine !== seq.current) return;
      if (!res.ok) {
        setError(json.error ?? "Something went wrong.");
        setResult(null);
      } else {
        setResult(json);
      }
    } catch {
      if (mine === seq.current) setError("Couldn't reach the server.");
    } finally {
      if (mine === seq.current) setLoading(false);
    }
  }, []);

  const run = (path: string) => {
    const mine = ++seq.current;
    setLoading(true);
    setError(null);
    return fetchResult(path, mine);
  };

  // Run the first request on mount so the screen is never empty.
  useEffect(() => {
    // The rule cannot see that fetchResult only sets state after its await.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchResult(playgroundRequests[0].path, ++seq.current);
  }, [fetchResult]);

  return (
    <section id="console" aria-label="Live API console" className="console">
      <p className="meta">
        Live: every request below goes to {API_BASE.replace("https://", "")}.
      </p>
      <div className="chips">
        {playgroundRequests.map((r) => (
          <button
            key={r.id}
            type="button"
            className="chip"
            aria-pressed={r.id === active.id}
            onClick={() => {
              if (r.id === active.id) return;
              setActive(r);
              run(r.path);
            }}
          >
            {r.label}
          </button>
        ))}
      </div>
      <pre>
        {`GET ${active.path}\n`}
        {result && `${result.status} · ${result.ms} ms\n`}
        {"\n"}
        {error ?? (result ? JSON.stringify(result.body, null, 2) : "Running…")}
      </pre>
      <div className="console-foot">
        <button type="button" className="btn" disabled={loading} onClick={() => run(active.path)}>
          Send
        </button>
        <span className="meta">{active.note}</span>
      </div>
    </section>
  );
}
