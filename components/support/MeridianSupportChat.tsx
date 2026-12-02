"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

/*
 * The Meridian Support chat (support.mrdn.digital), answered in the Meridian Support inbox. The site key is
 * public (NEXT_PUBLIC_MERIDIAN_SITE_KEY); without it the page shows no chat.
 */
type ChatApi = { open: () => void; close: () => void; destroy: () => void };
declare global {
  interface Window {
    MeridianSupport?: { init: (o: { siteKey: string }) => ChatApi };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_MERIDIAN_SITE_KEY || "";
const SCRIPT_URL = "https://support.mrdn.digital/widget/v1.js";

export function MeridianSupportChat() {
  const api = useRef<ChatApi | null>(null);

  const start = useCallback(() => {
    if (!SITE_KEY || api.current || !window.MeridianSupport) return;
    api.current = window.MeridianSupport.init({ siteKey: SITE_KEY });
  }, []);

  useEffect(() => {
    start();
  }, [start]);

  if (!SITE_KEY) return null;
  return <Script src={SCRIPT_URL} strategy="afterInteractive" onLoad={start} onReady={start} />;
}
