// Private admin data must never be written to a service-worker cache.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== "GET") return;
  event.respondWith(fetch(request));
});
