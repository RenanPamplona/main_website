import type { NextConfig } from "next";

// Deploy no root (renanrp.dev) não precisa de basePath; a env fica aqui só pra
// flexibilidade caso um dia o site vá pra uma subpasta.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Projetos do /lab são apps estáticas em public/lab/<slug>/. Servimos o
  // index.html delas no URL limpo (ex.: /lab/arcade → public/lab/arcade/index.html).
  async rewrites() {
    return [
      { source: "/lab/arcade", destination: "/lab/arcade/index.html" },
      { source: "/lab/arcade/", destination: "/lab/arcade/index.html" },
      // Planeta Copa usa BrowserRouter (URLs limpas, ex.: /lab/copa/edicoes),
      // então precisa de um catch-all servindo o index pra qualquer sub-rota.
      // (rewrites em array rodam no afterFiles → assets reais em public/ são
      // servidos antes e não caem no catch-all.)
      { source: "/lab/copa", destination: "/lab/copa/index.html" },
      { source: "/lab/copa/:path*", destination: "/lab/copa/index.html" },
      { source: "/lab/termo", destination: "/lab/termo/index.html" },
      { source: "/lab/termo/", destination: "/lab/termo/index.html" },
      { source: "/lab/focuszen", destination: "/lab/focuszen/index.html" },
      { source: "/lab/focuszen/", destination: "/lab/focuszen/index.html" },
      // CineList usa HashRouter, então todas as rotas vivem após o #
      // (ex.: /lab/movies/#/quiz) — basta servir o index.
      { source: "/lab/movies", destination: "/lab/movies/index.html" },
      { source: "/lab/movies/", destination: "/lab/movies/index.html" },
    ];
  },
};

export default nextConfig;
