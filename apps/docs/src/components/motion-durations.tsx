"use client";

import { useState, type CSSProperties } from "react";

import { Button } from "@allfitone/react/components/button";
import { motion } from "@allfitone/react/tokens";

import { TokenCell, TokenRow, TokenTable, TokenVariable } from "@/components/token-table";
import { cssVariable } from "@/lib/token-reference";

// `instant` is 0 ms: there is nothing to watch, and it is listed with the roles.
const durations = Object.entries(motion.duration).filter(([name]) => name !== "instant");

/**
 * Every duration runs the same distance at once, so the difference between
 * 80 ms and 700 ms is seen side by side instead of read as a number.
 */
export function MotionDurations() {
  const [atEnd, setAtEnd] = useState(false);

  return (
    <div className="motion-durations" data-at-end={atEnd}>
      <Button type="button" variant="outline" size="sm" onClick={() => setAtEnd((current) => !current)}>
        {atEnd ? "Play back" : "Play"}
      </Button>
      <TokenTable label="Durations" columns={["Duration", "CSS variable", "Value", "Travel"]}>
        {durations.map(([name, value]) => (
          <TokenRow key={name}>
            <TokenCell>{name}</TokenCell>
            <TokenCell><TokenVariable name={cssVariable("motion-duration", name)} /></TokenCell>
            <TokenCell>{value} ms</TokenCell>
            <TokenCell>
              <span
                className="motion-track"
                style={{ "--motion-duration": `${value}ms` } as CSSProperties}
                aria-hidden="true"
              >
                <span />
              </span>
            </TokenCell>
          </TokenRow>
        ))}
      </TokenTable>
    </div>
  );
}
