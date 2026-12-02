"use client";

import { useState } from "react";

export default function CopyCitation({ citation }: { citation: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setStatus("Citation copied.");
    } catch {
      setStatus("Copy unavailable. Select the citation text to copy it manually.");
    }
  }
  return <div className="citationCopy"><button type="button" onClick={copy}>Copy citation</button><span role="status">{status}</span></div>;
}
