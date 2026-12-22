"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { API_BASE, playgroundRequests } from "@/data/playground";
import s from "./pages.module.css";

type Result = {
  status: number;
  ms: number;
  rateLimit: { limit: string | null; remaining: string | null };
  body: unknown;
};

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?/g;

/** JSON with keys, strings and literals coloured. */
function Json({ value }: { value: unknown }) {
  const text = JSON.stringify(value, null, 2);
  const out = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    out.push(text.slice(at, m.index));
    const [all, string, colon] = m;
    out.push(
      <span key={m.index} className={colon ? s.jsonKey : string ? s.jsonString : s.jsonLiteral}>
        {string ?? all}
      </span>,
      colon ?? "",
    );
    at = m.index + all.length;
  }
  return [...out, text.slice(at)];
}

/**
 * A live console against the real ExerciseDB API. Requests
 * go through /api/playground, which holds the demo key server-side, so the
 * browser never sees it. Every response is genuinely fetched from production.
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

  const ok = result !== null && result.status >= 200 && result.status < 300;

  return (
    <section id="console" aria-label="Live API console" className={s.console}>
      <header>
        <h3>Try the API</h3>
        <p>Not a mock. Every request here hits {API_BASE.replace("https://", "")} in production.</p>
      </header>
      <div className={s.requests}>
        {playgroundRequests.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              if (r.id === active.id) return;
              setActive(r);
              run(r.path);
            }}
            aria-pressed={r.id === active.id}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className={s.address}>
        <span>GET</span>
        <code>{active.path}</code>
        <button type="button" onClick={() => run(active.path)} disabled={loading}>
          {loading ? "Sending" : "Send"}
        </button>
      </div>
      <pre tabIndex={0} aria-label="Response" aria-busy={loading}>
        {error ? <span className={s.jsonLiteral}>{error}</span> : result ? <Json value={result.body} /> : "Waiting for the first response"}
      </pre>
      <footer>
        {result && (
          <p className={s.meta} aria-live="polite">
            <span data-ok={ok}>{result.status}</span>
            <span>{result.ms} ms</span>
            {result.rateLimit.remaining && (
              <span>
                quota {result.rateLimit.remaining}/{result.rateLimit.limit}
              </span>
            )}
          </p>
        )}
        <p>{active.note}</p>
      </footer>
    </section>
  );
}
