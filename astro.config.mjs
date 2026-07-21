// @ts-check
import { defineConfig } from 'astro/config';

// PREVIEW para aprovacao do Mailson (NAO e producao).
// Producao real: repo mendonca-ferreira-advocacia (dominio mendoncaferreiraadv.com.br) — intocado.
export default defineConfig({
  site: 'https://tvmaia.github.io',
  base: '/mf-advocacia-preview',
  build: { inlineStylesheets: 'auto' },
});
