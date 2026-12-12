"use client";

/**
 * Newspaper dateline: today's date in long format, rendered on the
 * client so it always reflects the reader's current day.
 * suppressHydrationWarning avoids a mismatch flash at midnight edges.
 */
export function DateLine({ className }: { className?: string }) {
  const now = new Date();
  const today = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <time
      dateTime={now.toISOString().slice(0, 10)}
      suppressHydrationWarning
      className={className}
    >
      {today}
    </time>
  );
}
