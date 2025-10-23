import type { NextRequest } from "next/server";

const ALLOWED_HOSTS = new Set([
  "cdn.jsdelivr.net",
  "images.ctfassets.net",
  "images.unsplash.com",
  "raw.githubusercontent.com",
]);

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const target = url.searchParams.get("url");
  if (!target) {
    return new Response("Missing url", { status: 400 });
  }

  let remote: URL;
  try {
    remote = new URL(target);
  } catch {
    return new Response("Invalid url", { status: 400 });
  }

  if (!ALLOWED_HOSTS.has(remote.hostname)) {
    return new Response("Host not allowed", { status: 403 });
  }

  try {
    const upstream = await fetch(remote.toString(), {
      // Avoid server caching to let Cache-Control headers control client/CDN caching
      cache: "no-store",
      headers: {
        // Some CDNs block generic Node fetches; emulate a browser
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123 Safari/537.36",
        "Accept": "image/avif,image/webp,image/*,*/*;q=0.8",
      },
    });

    if (!upstream.ok) {
      return new Response(`Upstream error: ${upstream.status}`, { status: 502 });
    }

    const contentType =
      upstream.headers.get("content-type") ||
      (remote.pathname.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream");

    const arrayBuf = await upstream.arrayBuffer();

    return new Response(arrayBuf, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        // Cache for a day; tune as needed
        "Cache-Control": "public, max-age=86400, s-maxage=86400, immutable",
      },
    });
  } catch (e) {
    return new Response("Proxy fetch failed", { status: 500 });
  }
}