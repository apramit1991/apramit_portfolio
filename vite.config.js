import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { viteStaticCopy } from "vite-plugin-static-copy";

const alias = { "@": path.resolve(__dirname, "src") };

// Writes each page's content and structured data into its HTML (see src/static.jsx),
// so search engines and AI agents that don't run JavaScript can read it.
function staticPages() {
  let own;
  const load = async (server) => {
    own ||= server
      ? null
      : await createServer({
          configFile: false,
          logLevel: "error",
          appType: "custom",
          server: { middlewareMode: true, hmr: false, ws: false, watch: null },
          optimizeDeps: { noDiscovery: true },
          esbuild: { jsx: "automatic", jsxDev: false },
          resolve: { alias },
        });
    return (server || own).ssrLoadModule("/src/static.jsx");
  };
  return {
    name: "static-pages",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === "/about") req.url = "/about/"; // as on Vercel
        next();
      });
    },
    transformIndexHtml: {
      order: "post",
      async handler(html, ctx) {
        const page = (await load(ctx.server)).page(ctx.path);
        if (!page) return html;
        // the app replaces this content, so hide it from the start when it will run
        const app = html.includes('type="module"') && !ctx.path.startsWith("/about");
        const head = app
          ? '<script>document.documentElement.className="js"</script><style>.js .sk-static{display:none}</style>'
          : "";
        return html
          .replace("</head>", () => `${head}<script type="application/ld+json">${page.data}</script></head>`)
          .replace('<div id="root"></div>', () => `<div id="root"><div class="sk-static">${page.html}</div></div>`);
      },
    },
    async generateBundle() {
      this.emitFile({ type: "asset", fileName: "llms.txt", source: (await load()).llms() });
    },
    closeBundle: () => own?.close(),
  };
}

export default defineConfig({
  plugins: [
    react(),
    staticPages(),
    viteStaticCopy({
      targets: [
        {
          src: "assets/**/*",
          dest: "assets",
        },
      ],
    }),
  ],
  resolve: {
    alias,
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        about: path.resolve(__dirname, "about/index.html"),
        classic: path.resolve(__dirname, "classic.html"),
        csFitlyn: path.resolve(__dirname, "case-studies/fitlyn/index.html"),
        csTradeup: path.resolve(__dirname, "case-studies/tradeup/index.html"),
        csVow: path.resolve(__dirname, "case-studies/vow/index.html"),
      },
    },
  },
});
