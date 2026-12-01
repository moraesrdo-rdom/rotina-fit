
// CHANGELOG v2.2.9:
// - Atualização do cache para 'rotina-fit-v2.2.9' com todas as correções de debug do fluxo OAuth2 e Google Fit API.
// - Removidas cercas markdown literais do início/fim do arquivo.
// - Limpeza automática dos caches anteriores no evento activate.

const CACHE = 'rotina-fit-v2.2.9';

// Arquivos essenciais do aplicativo para funcionamento offline (App Shell)
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

// Evento de instalação: abre o novo cache, armazena os arquivos essenciais e ativa imediatamente
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

// Evento de ativação: remove todos os caches antigos que não correspondem à versão v2.2.9
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Evento fetch: estratégia Network First com atualização de cache e fallback offline seguro
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  // Ignora requisições que não sejam GET ou que sejam de domínios externos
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
