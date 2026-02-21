import { useEffect, useRef, useState } from "react";

function loadTikTokScriptOnce() {
  return new Promise((resolve) => {
    // already available
    if (window.tiktokEmbed) return resolve(true);

    // already in DOM
    const existing = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(true), { once: true });
      // fallback in case load already happened
      setTimeout(() => resolve(true), 200);
      return;
    }

    // inject
    const s = document.createElement("script");
    s.src = "https://www.tiktok.com/embed.js";
    s.async = true;
    s.onload = () => resolve(true);
    document.body.appendChild(s);
  });
}

/**
 * Lazy loads TikTok embed script only when `ref` becomes visible.
 * Returns { ref, ready, visible }
 */
export default function useTikTokLazyEmbed({ rootMargin = "250px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0.01 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  useEffect(() => {
    let cancelled = false;

    if (!visible) return;

    (async () => {
      await loadTikTokScriptOnce();
      if (cancelled) return;

      setReady(true);

      // process after DOM paint
      setTimeout(() => {
        if (!cancelled) window.tiktokEmbed?.load?.();
      }, 150);
    })();

    return () => {
      cancelled = true;
    };
  }, [visible]);

  return { ref, ready, visible };
}
