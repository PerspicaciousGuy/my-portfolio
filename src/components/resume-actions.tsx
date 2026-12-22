"use client";

import { useState } from "react";

/** Print / save as PDF, and copy the résumé as plain text. */
export function ResumeActions({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="resume-actions">
      <button type="button" className="btn btn-solid" onClick={() => window.print()}>
        Print / save as PDF
      </button>
      <button
        type="button"
        className="btn"
        onClick={() => {
          navigator.clipboard
            .writeText(text)
            .then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            })
            .catch(() => {});
        }}
      >
        {copied ? "Copied" : "Copy plain text"}
      </button>
    </div>
  );
}
