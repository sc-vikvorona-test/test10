function parsePort(v) {
  return parseInt(v) || 8080;
}

module.exports = { parsePort };
