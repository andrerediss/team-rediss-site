import { serve } from "srvx/node";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import handler from "./dist/server/server.js";

const CLIENT_DIR = new URL("./dist/client", import.meta.url).pathname;

const MIME = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

// Location relativo: mantém o domínio e o https vistos pelo visitante, atrás do proxy.
function permanentRedirect(location) {
  return new Response(null, { status: 301, headers: { location } });
}

async function fetchWithStatic(request) {
  const url = new URL(request.url);

  if (url.hostname.toLowerCase() === "www.andrerediss.com") {
    url.hostname = "andrerediss.com";
    url.protocol = "https:";
    return Response.redirect(url, 301);
  }

  // Páginas antigas das turmas por academia: hoje há uma única lista de espera.
  if (/^\/treinar\/turma\/(studio-top-fitness|ct-ishigeki)(\/|$)/.test(url.pathname)) {
    return permanentRedirect("/treinar/turma");
  }

  // Endereço canônico sem barra no final (o roteador responderia com 307).
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    // Junta barras iniciais repetidas para "//outro-site.com/" não virar redirecionamento externo.
    return permanentRedirect("/" + url.pathname.replace(/^\/+|\/+$/g, "") + url.search);
  }

  const filePath = join(CLIENT_DIR, url.pathname);

  try {
    const s = await stat(filePath);
    if (s.isFile()) {
      const body = await readFile(filePath);
      const mime = MIME[extname(filePath)] ?? "application/octet-stream";
      const headers = { "content-type": mime };
      // Long-lived cache for hashed assets, no cache for everything else
      if (url.pathname.startsWith("/assets/")) {
        headers["cache-control"] = "public, max-age=31536000, immutable";
      }
      return new Response(body, { headers });
    }
  } catch {
    // file not found — fall through to SSR
  }

  return handler.fetch(request);
}

serve({
  fetch: fetchWithStatic,
  port: Number(process.env.PORT) || 3000,
});
