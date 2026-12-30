interface Env {
  ASSETS: Fetcher;
}

// Mounted at jtapia.dev/nexport/* via Cloudflare routes (see README).
// Next.js is built with basePath "/nexport", so every URL inside the HTML
// is prefixed with /nexport — but `output: export` writes files flat into
// ./out. This Worker strips the prefix before ASSETS, and keeps redirects
// on the subpath.
const PREFIX = "/nexport";

function looksLikeFile(pathname: string): boolean {
  const last = pathname.split("/").pop() ?? "";
  return last.includes(".");
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === PREFIX) {
      url.pathname = `${PREFIX}/`;
      return Response.redirect(url.toString(), 308);
    }

    if (
      url.pathname.startsWith(`${PREFIX}/`) &&
      url.pathname !== `${PREFIX}/` &&
      !url.pathname.endsWith("/") &&
      !looksLikeFile(url.pathname)
    ) {
      url.pathname = `${url.pathname}/`;
      return Response.redirect(url.toString(), 308);
    }

    if (url.pathname.startsWith(`${PREFIX}/`)) {
      const stripped = new URL(request.url);
      stripped.pathname = url.pathname.slice(PREFIX.length) || "/";
      const response = await env.ASSETS.fetch(new Request(stripped, request));

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("Location");
        if (
          location &&
          location.startsWith("/") &&
          !location.startsWith(`${PREFIX}/`) &&
          location !== PREFIX
        ) {
          const fixed = new URL(request.url);
          fixed.pathname = `${PREFIX}${location}`;
          return Response.redirect(fixed.toString(), response.status);
        }
      }

      return response;
    }

    return env.ASSETS.fetch(request);
  },
};
