"use client";

import { useEffect, useState } from "react";

/**
 * Spotlight badge. "New today" is decided on the client against
 * today's date in PKT (the site's publishing timezone), because the
 * homepage HTML is static: a build-time check would keep claiming
 * "New today" for yesterday's article if the next deploy landed
 * late. Until mounted it renders the plain "Spotlight" label, so
 * the claim is never made before it is verified.
 */
export function SpotlightBadge({ date }: { date: string }) {
  const [isNewToday, setIsNewToday] = useState(false);

  useEffect(() => {
    const todayPkt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Karachi",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    setIsNewToday(date === todayPkt);
  }, [date]);

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-[#111827] py-1.5 pl-3 pr-4 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300 shadow-[0_10px_24px_-12px_rgba(17,24,39,0.6)]">
      <span aria-hidden="true" className="relative flex h-2 w-2">
        {isNewToday && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
      </span>
      {isNewToday ? "Spotlight · New today" : "Spotlight"}
    </p>
  );
}
