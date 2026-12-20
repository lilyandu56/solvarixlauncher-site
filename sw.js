// Service worker de SolvarixLauncher : notifications push (site fermé), synchro périodique en secours.
const API = "/api/latest";
const ICON = "/img/logo-192.png";
const L = { "fr": { "title": "SolvarixLauncher {tag} est disponible", "body": "Touche pour télécharger la nouvelle version.", "test": "Test réussi : tu seras prévenu à chaque nouvelle version.", "dl": "Télécharger" }, "en": { "title": "SolvarixLauncher {tag} is available", "body": "Tap to download the new version.", "test": "Test successful: you’ll be notified of every new version.", "dl": "Download" }, "es": { "title": "SolvarixLauncher {tag} ya está disponible", "body": "Toca para descargar la nueva versión.", "test": "Prueba correcta: te avisaremos con cada versión nueva.", "dl": "Descargar" }, "de": { "title": "SolvarixLauncher {tag} ist verfügbar", "body": "Tippe, um die neue Version herunterzuladen.", "test": "Test erfolgreich: Du wirst bei jeder neuen Version benachrichtigt.", "dl": "Herunterladen" }, "pt": { "title": "O SolvarixLauncher {tag} está disponível", "body": "Toque para baixar a nova versão.", "test": "Teste concluído: você será avisado a cada nova versão.", "dl": "Baixar" } };
const FR_BODY = "Une nouvelle version vient de sortir. Touche pour la télécharger.";
const FR_TEST = "Les notifications fonctionnent : tu seras prévenu à chaque nouvelle version.";

// la page range la langue choisie dans ce cache
async function tr() {
  try {
    const r = await (await caches.open("solvarix")).match("lang");
    const l = r ? await r.text() : "fr";
    return { l, s: L[l] || L.fr };
  } catch (e) { return { l: "fr", s: L.fr }; }
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// push : reçu même quand aucun onglet du site n'est ouvert
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    const { l, s } = await tr();
    let title = d.title || "SolvarixLauncher", body = d.body || s.body;
    if (l !== "fr") {
      if (d.version) title = s.title.replace("{tag}", d.version);
      if (!d.body || d.body === FR_BODY) body = s.body;
      if (d.body === FR_TEST) body = s.test;
    }
    return self.registration.showNotification(title, {
      body,
      icon: ICON,
      badge: ICON,
      tag: d.tag || "solvarix",
      renotify: true,
      requireInteraction: false,
      timestamp: Date.now(),
      data: { url: d.url || "/" },
      actions: [{ action: "open", title: s.dl }],
    });
  })());
});

// si le navigateur renouvelle l'abonnement, on le réenregistre
self.addEventListener("pushsubscriptionchange", (e) => {
  e.waitUntil(
    (async () => {
      try {
        const { key } = await (await fetch("/api/push-key")).json();
        if (!key) return;
        const pad = "=".repeat((4 - (key.length % 4)) % 4);
        const raw = atob((key + pad).replace(/-/g, "+").replace(/_/g, "/"));
        const appKey = Uint8Array.from(raw, (c) => c.charCodeAt(0));
        const sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: appKey });
        await fetch("/api/push-subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: sub.toJSON() }) });
      } catch (err) {}
    })()
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin).href;
  e.waitUntil(
    (async () => {
      const all = await clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const c of all) {
        if (c.url.startsWith(self.location.origin) && "focus" in c) {
          if ("navigate" in c) await c.navigate(url).catch(() => {});
          return c.focus();
        }
      }
      return clients.openWindow(url);
    })()
  );
});

// secours : vérification périodique (Chrome/Edge installés)
async function check() {
  const r = await fetch(API);
  if (!r.ok) return;
  const rel = await r.json(), c = await caches.open("solvarix"), old = await c.match("tag"), seen = old ? await old.text() : null;
  await c.put("tag", new Response(rel.tag_name));
  if (seen && seen !== rel.tag_name) {
    const { s } = await tr();
    await self.registration.showNotification(s.title.replace("{tag}", rel.tag_name), {
      body: s.body, icon: ICON, tag: "solvarix-" + rel.tag_name, data: { url: "/#telecharger" },
    });
  }
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "solvarix-release") e.waitUntil(check()); });
