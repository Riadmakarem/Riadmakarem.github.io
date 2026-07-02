import type { NextConfig } from "next";

/**
 * Static export configuration for GitHub Pages.
 * - `output: "export"` gera HTML estático em `out/` (SSG), ideal para o GitHub Pages.
 * - `trailingSlash: true` gera `/pt/index.html`, servido corretamente em `/pt/`.
 * - `images.unoptimized` é obrigatório no export estático (não há servidor de otimização).
 * O domínio é raiz (riadcode.com.br via CNAME), então não é necessário basePath.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Falha o build em erros de tipo/lint para manter a qualidade.
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
