import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prévias de site para clientes: HTML estático em public/previa/<slug>.html,
  // servido em /previa/<slug> (sem extensão) e fora dos buscadores.
  async redirects() {
    // Slug antigo da prévia da Barbearia Concept, mantido para links já enviados.
    return [
      {
        source: "/previa/concept",
        destination: "/previa/barbearia-concept",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [{ source: "/previa/:slug", destination: "/previa/:slug.html" }];
  },
  async headers() {
    return [
      {
        source: "/previa/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
