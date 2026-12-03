"use client";

import { PrinterIcon } from "@phosphor-icons/react/ssr";
import { buttonClasses } from "@/components/ui/button";

/** Opens the browser's print dialog, where "Save as PDF" lives. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonClasses({ variant: "secondary" })}
    >
      <PrinterIcon size={16} aria-hidden />
      Print / save as PDF
    </button>
  );
}
