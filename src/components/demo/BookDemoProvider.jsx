"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useMemo, useState } from "react";

// Lazy-load the Calendly modal (and its Radix Dialog + external stylesheet)
// only after a user opens "Book a demo".
const CalendlyModal = dynamic(() => import("@/components/demo/CalendlyModal"), {
  ssr: false,
});

const BookDemoContext = createContext(null);

/**
 * Wraps the app and mounts a single Calendly modal on first open. Any
 * descendant can call `useBookDemo().openDemo()` (e.g. BookDemoButton).
 */
export function BookDemoProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const value = useMemo(
    () => ({
      open,
      openDemo: () => {
        setMounted(true);
        setOpen(true);
      },
      closeDemo: () => setOpen(false),
    }),
    [open]
  );

  return (
    <BookDemoContext.Provider value={value}>
      {children}
      {mounted && <CalendlyModal open={open} onOpenChange={setOpen} />}
    </BookDemoContext.Provider>
  );
}

export function useBookDemo() {
  const ctx = useContext(BookDemoContext);
  if (!ctx) {
    throw new Error("useBookDemo must be used within <BookDemoProvider>");
  }
  return ctx;
}
