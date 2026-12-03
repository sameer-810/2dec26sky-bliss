"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

/** Soft fade between routes. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </m.div>
  );
}
