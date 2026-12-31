"use client";

import { useState } from "react";
import { CONTACT } from "@/data/site";

export default function CopyEmailButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost">
      <span aria-live="polite">
        {status === "copied" ? "Email copied" : status === "failed" ? "Copy failed, please select it above" : "Copy email address"}
      </span>
    </button>
  );
}
