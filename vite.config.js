import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Menyamarkan jawaban di berkas hasil build supaya tidak langsung terbaca.
// Ini bukan pengaman: tanpa backend, jawaban tetap bisa dibongkar oleh yang berniat.
function jawabanSamar() {
  const berkas = fileURLToPath(new URL('./src/data/jawaban.json', import.meta.url));
  return {
    name: 'jawaban-samar',
    resolveId: (id) => (id === 'virtual:jawaban' ? '\0jawaban' : null),
    load(id) {
      if (id !== '\0jawaban') return null;
      this.addWatchFile(berkas);
      const isi = Buffer.from(JSON.stringify(JSON.parse(readFileSync(berkas, 'utf8')))).toString('base64');
      return `export default JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("${isi}"), (c) => c.charCodeAt(0))));`;
    },
  };
}

export default defineConfig({ plugins: [react(), jawabanSamar()] });
