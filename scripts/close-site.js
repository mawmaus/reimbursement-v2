'use strict';

// Last build step on Vercel: while the site is closed (lib/closed.js), serve the
// closed page at the app's and the password-reset page's addresses. Overwrites
// those files, so it only runs in the Vercel build, never in a local checkout.
const fs = require('fs');
const path = require('path');
const { CLOSED } = require('../lib/closed');

if (CLOSED && process.env.VERCEL === '1') {
  const pub = path.join(__dirname, '..', 'public');
  for (const page of ['index.html', 'reset.html']) {
    fs.copyFileSync(path.join(pub, 'closed.html'), path.join(pub, page));
  }
  console.log('close-site: the site is CLOSED — pages replaced with closed.html');
}
