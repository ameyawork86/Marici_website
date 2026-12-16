/** Run the independently deployable Next.js standalone output with local assets. */
const fs = require('node:fs');
const path = require('node:path');
const app = path.resolve(__dirname, '..');
const standalone = path.join(app, '.next', 'standalone', 'Marici');
const server = path.join(standalone, 'server.js');
if (!fs.existsSync(server)) {
  console.error('Build Marici first: pnpm --filter @helios/web-marici build');
  process.exit(1);
}
fs.cpSync(path.join(app, 'public'), path.join(standalone, 'public'), { recursive: true });
fs.cpSync(path.join(app, '.next', 'static'), path.join(standalone, '.next', 'static'), { recursive: true });
process.env.PORT ||= '3001';
process.env.HOSTNAME = process.env.MARICI_HOSTNAME || '127.0.0.1';
require(server);
