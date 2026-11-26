"use client";
import { ExternalLink, Loader2, RotateCw } from "lucide-react";
import React, { useEffect, useState } from "react";

type Status = "loading" | "loaded" | "slow";

// How long we wait before suggesting the site may be blocking embedding.
const SLOW_AFTER_MS = 10000;

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/**
 * Live preview of a project.
 *
 * Browsers don't let a page read why an iframe failed (X-Frame-Options / CSP
 * `frame-ancestors` just render an error page and still fire `load`), so we
 * can't detect a block with certainty. Instead we:
 *  - show a loading state until the frame reports `load`,
 *  - after SLOW_AFTER_MS show a banner explaining the likely causes,
 *  - always keep a visible "open in new tab" action in the toolbar and below.
 */
export const ProjectFrame: React.FC<{ url: string; title: string }> = ({
  url,
  title,
}) => {
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);

  // biome-ignore lint: restart the timer whenever the frame is (re)loaded
  useEffect(() => {
    setStatus("loading");
    const t = setTimeout(
      () => setStatus((s) => (s === "loading" ? "slow" : s)),
      SLOW_AFTER_MS,
    );
    return () => clearTimeout(t);
  }, [attempt, url]);

  const host = hostOf(url);

  return (
    <section aria-label={`Live preview of ${title}`}>
      <div className="overflow-hidden border rounded-xl border-zinc-700 bg-zinc-900/60 shadow-2xl shadow-black/40">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-3 py-2 border-b border-zinc-800 bg-zinc-900">
          <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <div
            className="flex-1 min-w-0 px-3 py-1 text-xs truncate border rounded-md border-zinc-800 bg-zinc-950/70 text-zinc-400"
            title={url}
          >
            {host}
          </div>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="p-1.5 duration-200 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            aria-label="Reload preview"
            title="Reload preview"
          >
            <RotateCw className="w-4 h-4" />
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium duration-200 rounded-md text-zinc-200 hover:text-white hover:bg-zinc-800"
          >
            <span className="hidden sm:inline">Open in new tab</span>
            <span className="sm:hidden">Open</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Viewport */}
        <div className="relative h-[70dvh] min-h-[28rem] max-h-[64rem] bg-white">
          <iframe
            key={attempt}
            title={`${title} – live preview`}
            src={url}
            loading="lazy"
            allow="fullscreen"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setStatus("loaded")}
            className="block w-full h-full border-0"
          />

          {status !== "loaded" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center bg-zinc-950"
              role="status"
              aria-live="polite"
            >
              <Loader2
                className="w-6 h-6 text-cyan-300/80 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              {status === "loading" ? (
                <p className="text-sm text-zinc-400">Loading {host}…</p>
              ) : (
                <>
                  <p className="max-w-md text-sm text-zinc-300">
                    This is taking a while. The site may be waking up, or it may
                    not allow itself to be embedded.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium duration-200 rounded-lg text-zinc-950 bg-zinc-100 hover:bg-white"
                    >
                      Open live site
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setAttempt((n) => n + 1)}
                      className="px-4 py-2 text-sm duration-200 border rounded-lg border-zinc-600 text-zinc-300 hover:border-zinc-400 hover:text-white"
                    >
                      Try again
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm text-center text-zinc-500">
        Seeing a blank page or “refused to connect”? Some sites block embedding.{" "}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline duration-200 underline-offset-4 hover:text-zinc-200"
        >
          Open it in a new tab
        </a>
        .
      </p>
    </section>
  );
};
