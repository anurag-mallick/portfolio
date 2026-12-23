"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return <button type="button" className="btn" onClick={() => window.print()}><Printer size={18} aria-hidden /> Print or save as PDF</button>;
}
