import { useEffect, useState } from "react";

/**
 * Loads TikTok embed script once and re-processes embeds when deps change.
 * Returns `true` when script is ready.
 */
export default function useTikTokEmbed(deps = []) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const process = () => {
      // If script exposes loader, re-scan current DOM
      try {
        window.tiktokEmbed?.load?.();
      } catch (e) {
        // ignore
      }
    };

    const loadScript = () =>
      new Promise((resolve) => {
        // already loaded
        if (window.tiktokEmbed) return resolve(true);

        // already present in DOM
        const existing = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');
        if (existing) {
          existing.addEventListener("load", () => resolve(true), { once: true });
          // it might already be loaded
          setTimeout(() => resolve(true), 200);
          return;
        }

        // inject once
        const s = document.createElement("script");
        s.src = "https://www.tiktok.com/embed.js";
        s.async = true;
        s.onload = () => resolve(true);
        document.body.appendChild(s);
      });

    (async () => {
      await loadScript();
      if (cancelled) return;
      setReady(true);

      // Let React paint the blockquotes first
      setTimeout(() => {
        if (!cancelled) process();
      }, 200);
    })();

    // Re-process embeds when deps change (route sections render)
    setTimeout(() => {
      if (!cancelled) process();
    }, 350);

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ready;
}
