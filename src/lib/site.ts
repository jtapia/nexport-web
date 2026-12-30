// The site is served under /nexport, and plain <a> tags (unlike next/link) do
// NOT get basePath prepended. Home-page section anchors must therefore be
// absolute so they navigate back to the home page from a subpage like
// /nexport/support/ instead of resolving against the current URL.
export const HOME = "/nexport/";

export const PRIVACY_URL = `${HOME}privacy/`;
export const TERMS_URL = `${HOME}terms/`;
export const SUPPORT_URL = `${HOME}support/`;

export const SUPPORT_EMAIL = "support@jtapia.dev";

/** Use in App Store Connect (Support URL, Privacy Policy URL). */
export const SITE_ORIGIN = "https://jtapia.dev";

// App Store link. NexPort has not shipped yet, so the store badge renders an
// inert "coming soon" state while this is null. When the app is live, set this
// to the full product URL (e.g. "https://apps.apple.com/app/id0000000000") and
// the badge everywhere becomes a real link — no other file needs to change.
export const APP_STORE_URL: string | null = null;
