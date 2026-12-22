// Redirect the www host to the apex, keeping path and query.
// Every other host, including the apex and the pages.dev preview hosts, passes through untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname !== "www.promobot.bot.cd") return context.next();
  const target = "https://promobot.bot.cd" + url.pathname + url.search;
  return Response.redirect(target, 301);
}
