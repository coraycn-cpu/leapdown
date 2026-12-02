"use client";

import { useState } from "react";

type Props = {
  adminKey: string;
};

export function OverdueDigestButton({ adminKey }: Props) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function sendDigest(dryRun: boolean) {
    setPending(true);
    setMessage(null);
    setError(null);
    try {
      const response = await fetch("/api/inquiries/overdue-digest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ dryRun }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        count?: number;
        dryRun?: boolean;
        notify?: { sent?: boolean; reason?: string; via?: string };
      };
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Request failed.");
        return;
      }
      if (payload.dryRun) {
        setMessage(`Preview: ${payload.count ?? 0} need attention.`);
        return;
      }
      if (payload.notify?.sent === false) {
        setError(payload.notify.reason || "Email failed.");
        return;
      }
      setMessage(
        payload.count
          ? `Sent digest for ${payload.count} via ${payload.notify?.via || "email"}.`
          : "No attention items — nothing emailed.",
      );
    } catch {
      setError("Network error.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
      <button
        type="button"
        disabled={pending}
        onClick={() => void sendDigest(true)}
        className="rounded-md border border-[color:var(--ad-line)] bg-white px-3 py-1.5 disabled:opacity-60"
      >
        Preview SLA list
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => void sendDigest(false)}
        className="rounded-md bg-[color:var(--ad-navy)] px-3 py-1.5 text-white disabled:opacity-60"
      >
        Email SLA digest
      </button>
      {message ? (
        <span className="text-xs text-[color:var(--ad-teal)]">{message}</span>
      ) : null}
      {error ? <span className="text-xs text-red-700">{error}</span> : null}
    </div>
  );
}
