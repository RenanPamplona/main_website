import { NextRequest } from "next/server";

// Proxy server-side pro TMDB. O app do /lab/movies (CineList) é estático e não
// pode guardar a chave; ele chama /api/tmdb/... e o Next adiciona a chave aqui,
// que vive só na env do servidor (TMDB_API_KEY no VPS). A chave nunca vai pro
// browser. Veja movies-list/src/api/tmdb-client.ts.
const TMDB_BASE = "https://api.themoviedb.org/3";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "TMDB_API_KEY não configurada no servidor" },
      { status: 500 },
    );
  }

  const { path } = await params;
  const url = new URL(`${TMDB_BASE}/${path.join("/")}`);

  // Repassa a query do cliente (language, page, filtros...) e injeta a chave.
  req.nextUrl.searchParams.forEach((value, key) => {
    if (key !== "api_key") url.searchParams.set(key, value);
  });
  url.searchParams.set("api_key", apiKey);

  const upstream = await fetch(url, {
    headers: { accept: "application/json" },
  });
  const body = await upstream.text();

  return new Response(body, {
    status: upstream.status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      // Cache leve na CDN/borda — dados do TMDB mudam pouco.
      "cache-control": "public, max-age=300, s-maxage=86400",
    },
  });
}
