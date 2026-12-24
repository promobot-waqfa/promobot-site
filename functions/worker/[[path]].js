// The Worker's source lives in this repo so Cloudflare can build and deploy it, but the
// published site must not hand it out. Anything under /worker/ answers 404 here, before the
// static asset is served.
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex"
    }
  });
}
