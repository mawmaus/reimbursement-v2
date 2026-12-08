'use strict';
const { CLOSED, closedHandler } = require('../lib/closed');
module.exports = CLOSED ? closedHandler : require('../app');
