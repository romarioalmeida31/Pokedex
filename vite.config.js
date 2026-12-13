import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Caminhos relativos: o build funciona em qualquer subcaminho
  // (ex.: GitHub Pages em /Pokedex/) sem configuração extra.
  base: './',
});
