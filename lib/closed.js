'use strict';

// The "site closed for a major update" switch. While CLOSED is true, the Vercel
// build serves public/closed.html in place of every page (scripts/close-site.js)
// and the function refuses every request, including the daily reminder cron
// (api/index.js). Local dev and the tests are unaffected.
// To reopen: set CLOSED to false and deploy. Change the announcement time here
// and in public/closed.html + public/closed.js.
const CLOSED = true;
const MESSAGE = 'The portal is closed for a major update. Further announcement: December 9, 2026, 3:00 PM.';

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
