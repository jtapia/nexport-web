"use client";

import { asset } from "@/lib/asset";
import { APP_STORE_URL } from "@/lib/site";

const BADGE_HEIGHT = 48;

const APP_STORE = {
  light: "/badge-light.svg",
  dark: "/badge-dark.svg",
  alt: "Download on the App Store",
  width: 162,
};

/**
 * Renders the App Store badge. Until NexPort ships (APP_STORE_URL is null) it
 * shows an inert "Coming to the App Store" pill instead of a dead link. Set
 * APP_STORE_URL in src/lib/site.ts to turn it into a real link everywhere.
 */
export default function StoreBadge() {
  if (!APP_STORE_URL) {
    return (
      <div className="flex items-center justify-center">
        <span
          className="inline-flex items-center gap-2.5 rounded-xl border border-border-light bg-card px-5 text-sm font-semibold text-muted select-none"
          style={{ height: BADGE_HEIGHT }}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-foreground/70"
          >
            <path d="M16.365 1.43c0 1.14-.42 2.2-1.12 3-.78.9-2.06 1.6-3.12 1.52-.13-1.1.42-2.27 1.09-3 .76-.86 2.1-1.5 3.15-1.52zM20.9 17.1c-.56 1.3-.83 1.87-1.55 3.02-1 1.6-2.42 3.6-4.17 3.61-1.56.02-1.96-1.02-4.08-1.01-2.12.01-2.56 1.03-4.12 1.01-1.75-.02-3.09-1.82-4.09-3.42C-.08 16.9-.5 11.5 2.1 8.63c1.18-1.3 2.9-2.12 4.5-2.12 1.63 0 2.66 1.03 4.01 1.03 1.31 0 2.11-1.03 4-1.03 1.42 0 2.93.78 4 2.12-3.52 1.93-2.95 6.96.29 8.37z" />
          </svg>
          Coming to the App Store
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center">
      <a
        href={APP_STORE_URL}
        rel="noopener"
        className="inline-flex transition-opacity hover:opacity-80"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(APP_STORE.light)}
          alt={APP_STORE.alt}
          width={APP_STORE.width}
          height={BADGE_HEIGHT}
          style={{ height: BADGE_HEIGHT, width: "auto" }}
          className="dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(APP_STORE.dark)}
          alt=""
          aria-hidden
          width={APP_STORE.width}
          height={BADGE_HEIGHT}
          style={{ height: BADGE_HEIGHT, width: "auto" }}
          className="hidden dark:block"
        />
      </a>
    </div>
  );
}
