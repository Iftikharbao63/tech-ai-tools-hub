"use client";

/**
 * Newspaper dateline: today's date in long format, rendered on the
 * client so it always reflects the reader's current day.
 * suppressHydrationWarning avoids a mismatch flash at midnight edges.
 */
export function DateLine() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <time dateTime={new Date().toISOString().slice(0, 10)} suppressHydrationWarning>
      {today}
    </time>
  );
}
