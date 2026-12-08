'use strict';

// This site is deactivated: the portal moved to https://clapacportal.com
// (2026-12-08). vercel.json redirects every page there. /api/ is left out so
// tabs still open on the old app get the message below instead of a failed
// cross-site request; the function refuses everything, the reminder cron
// included (api/index.js). Local dev and the tests are unaffected.
// To bring this site back: remove that redirect from vercel.json, set CLOSED to
// false and deploy.
const CLOSED = true;
const MESSAGE = 'This website has been deactivated. Please use the new portal: https://clapacportal.com';

function closedHandler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!/^\/api(\/|\?|$)/.test(req.url)) {
    res.statusCode = 302;
    res.setHeader('Location', '/');
    return res.end();
  }
  res.statusCode = 503;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: MESSAGE }));
}

module.exports = { CLOSED, closedHandler };
