import { next } from "@vercel/functions";

/**
 * Vercel Routing Middleware (runs before the CDN cache).
 *
 * Blocks automated secret scanners and vulnerability probes so they do not reach the
 * static pages. Normal browsers, Googlebot and AI-search crawlers continue untouched.
 */
const SCANNER_UA =
  /(python-requests|python-urllib|python-httpx|scrapy|aiohttp|go-http-client|nikto|nmap|sqlmap|zgrab|masscan|nuclei|ffuf|gobuster|dirbuster|dirsearch|feroxbuster|wpscan|acunetix|nessus|openvas|netsparker|w3af|xstrike|commix|joomscan|wapiti)/i;

const PROBE_PATH =
  /^\/(?:\.env|\.git|wp-admin|wp-login|phpmyadmin|config\.json|credentials|backup|\.aws|\.ssh|\.well-known\/security)/i;

export default function proxy(request: Request): Response {
  const ua = request.headers.get("user-agent") ?? "";
  const { pathname } = new URL(request.url);

  if (SCANNER_UA.test(ua) || PROBE_PATH.test(pathname)) {
    return new Response("Not found", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  }

  return next();
}
