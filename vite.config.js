import { defineConfig } from "vite";

function prettyPages() {
  const map = {
    "/join": "/join.html",
    "/join/": "/join.html",
    "/privacy": "/privacy.html",
    "/privacy/": "/privacy.html",
    "/terms": "/terms.html",
    "/terms/": "/terms.html",
  };
  function rewrite(req) {
    var next = map[req.url];
    if (next) req.url = next;
  }
  return {
    name: "pretty-pages",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req);
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req);
        next();
      });
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [prettyPages()],
  server: {
    allowedHosts: [".trycloudflare.com"],
  },
});
