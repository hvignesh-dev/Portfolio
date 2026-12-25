"use client";

import { useEffect, useState } from "react";

/** Copies the address, for visitors whose browser has no email app set up. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Without clipboard access the address is still there to select.
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className="button min-w-36">
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {copied && "Email address copied"}
      </span>
    </>
  );
}
