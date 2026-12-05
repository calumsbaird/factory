// factory.csbaird.com: static generic site (assets) first; this script runs only when no asset matches.
// Transitional: this host used to serve the game factory site (now factory.game.csbaird.com).
// - /api/* and /usage-export.mjs go to that Worker through a service binding, so clients that
//   fetch without following redirects (curl -sO, open pages posting telemetry) keep working.
// - Any other unknown path 301s to the same path there, so old links still land.
const OLD = 'https://factory.game.csbaird.com';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/') || url.pathname === '/usage-export.mjs') {
      if (env.OLD) return env.OLD.fetch(req);
      return fetch(new Request(OLD + url.pathname + url.search, req));
    }
    return Response.redirect(OLD + url.pathname + url.search, 301);
  },
};
