export const config = {
  matcher: [
    "/work/pcm-agent",
    "/work/pcm-agent.html",
    "/images/pcm-agent-full.mp4",
    "/images/pcm-still-attributes.jpg",
    "/images/pcm-still-bundle.jpg",
    "/images/pcm-still-rules.jpg",
    "/images/pcm-still-catalog.jpg"
  ]
};

export default function middleware(request) {
  var cookie = request.headers.get("cookie") || "";
  if (/(?:^|;\s*)case_study=1(?:;|$)/.test(cookie)) {
    return;
  }
  return Response.redirect(new URL("/work/unlock.html", request.url), 302);
}
