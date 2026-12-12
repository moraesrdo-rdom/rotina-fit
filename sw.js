// CHANGELOG v2.6.0:
// - Cache atualizado para 'rotina-fit-v2.6.6' (leitura de peso por Bluetooth).
//
// CHANGELOG v2.5.5:
// - Cache atualizado para 'rotina-fit-v2.5.5'.
// - Módulo de musculação Panobianco (treino-panobianco.js) incluído no App Shell para funcionar offline.
//
// CHANGELOG v2.5.4:
// - Atualização do cache para 'rotina-fit-v2.5.4' com restauração completa do HTML/CSS/JS da aplicação e limpeza de cercas de markdown.
// - Remoção automática de caches de versões anteriores no evento activate.

const CACHE = 'rotina-fit-v2.6.6';

// Arquivos essenciais do aplicativo para funcionamento offline (App Shell)
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "treino-panobianco.js"];

// Evento de instalação: armazena o App Shell no novo cache e ativa imediatamente
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

// Evento de ativação: limpa todas as versões antigas de cache
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Evento fetch: Network First com fallback offline seguro
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r && r.ok) {
          const c = r.clone();
          caches.open(CACHE).then(x => x.put(e.request, c));
        }
        return r;
      })
      .catch(() =>
        caches.match(e.request)
          .then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : null))
          .then(r => r || Response.error())
      )
  );
});
