"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  INQUIRY_STATUSES,
  type InquiryStatus,
} from "@/lib/inquiry-status";

type Props = {
  inquiryId: string;
  adminKey: string;
  status: InquiryStatus;
  notes: string;
  nextFollowUpAt?: string;
};

function toLocalInputValue(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function InquiryFollowUpForm({
  inquiryId,
  adminKey,
  status,
  notes,
  nextFollowUpAt,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [currentStatus, setCurrentStatus] = useState<InquiryStatus>(status);
  const [currentNotes, setCurrentNotes] = useState(notes);
  const [followUp, setFollowUp] = useState(toLocalInputValue(nextFollowUpAt));
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    const response = await fetch(`/api/inquiries/${inquiryId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify({
        status: currentStatus,
        notes: currentNotes,
        nextFollowUpAt: followUp ? new Date(followUp).toISOString() : null,
      }),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      setError(payload.error || "Update failed.");
      return;
    }

    setMessage("Saved.");
    startTransition(() => router.refresh());
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 space-y-3 rounded-xl border border-[color:var(--ad-line)] bg-[color:var(--ad-mist)]/60 p-4"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs">
          <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
            Status
          </span>
          <select
            className="mt-1 w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm text-[color:var(--ad-ink)]"
            value={currentStatus}
            onChange={(event) =>
              setCurrentStatus(event.target.value as InquiryStatus)
            }
          >
            {INQUIRY_STATUSES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs">
          <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
            Next follow-up
          </span>
          <input
            type="datetime-local"
            className="mt-1 w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm text-[color:var(--ad-ink)]"
            value={followUp}
            onChange={(event) => setFollowUp(event.target.value)}
          />
        </label>
      </div>
      <label className="block text-xs">
        <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
          Notes
        </span>
        <textarea
          className="mt-1 min-h-[72px] w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm text-[color:var(--ad-ink)]"
          value={currentNotes}
          onChange={(event) => setCurrentNotes(event.target.value)}
          maxLength={2000}
          placeholder="Quote sent, waiting on tech pack, lost to price…"
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[color:var(--ad-navy)] px-3 py-1.5 text-sm text-white disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save follow-up"}
        </button>
        {message ? (
          <span className="text-xs text-[color:var(--ad-teal)]">{message}</span>
        ) : null}
        {error ? <span className="text-xs text-red-700">{error}</span> : null}
      </div>
    </form>
  );
}
