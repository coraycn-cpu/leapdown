import { InlineLinks } from "@/components/ui/inline-links";
import { cn } from "@/lib/utils";

export type ContentTableData = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export function ContentTable({
  table,
  className,
}: {
  table: ContentTableData;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-x-auto rounded-xl border border-[color:var(--ad-line)] bg-white/80",
        className,
      )}
    >
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        {table.caption ? (
          <caption className="border-b border-[color:var(--ad-line)] bg-[color:var(--ad-mist)]/70 px-4 py-2.5 text-left text-xs font-semibold tracking-[0.06em] text-[color:var(--ad-ink)] uppercase">
            {table.caption}
          </caption>
        ) : null}
        <thead>
          <tr className="border-b border-[color:var(--ad-line)] bg-[color:var(--ad-snow)]">
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 font-semibold text-[color:var(--ad-ink)]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[color:var(--ad-line)]/80">
          {table.rows.map((row, rowIndex) => (
            <tr key={`${table.caption ?? "row"}-${rowIndex}`} className="align-top">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={`${rowIndex}-${cellIndex}`}
                    scope="row"
                    className="px-4 py-3 font-medium text-[color:var(--ad-ink)]"
                  >
                    <InlineLinks text={cell} />
                  </th>
                ) : (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className="px-4 py-3 text-[color:var(--ad-muted)]"
                  >
                    <InlineLinks text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
