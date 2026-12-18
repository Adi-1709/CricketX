import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const mode = process.argv[2] === 'start' ? 'start' : 'dev';
const startPort = Number(process.env.PORT) || 3000;
const maxPort = startPort + 20;

function tryBind(port, host) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.on('error', () => resolve(false));
    const onListen = () => server.close(() => resolve(true));
    if (host) server.listen(port, host, onListen);
    else server.listen(port, onListen);
  });
}

async function isPortFree(port) {
  // Check IPv6 dual-stack (::) like Next.js does, plus IPv4 loopback/wildcard
  const v6 = await tryBind(port);
  if (!v6) return false;
  const v4 = await tryBind(port, '127.0.0.1');
  return v4;
}

async function findFreePort() {
  for (let port = startPort; port <= maxPort; port++) {
    if (await isPortFree(port)) return port;
  }
  throw new Error(`No free port found between ${startPort} and ${maxPort}`);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, '../apps/web');

const port = await findFreePort();
const baseUrl = `http://localhost:${port}`;

if (port !== startPort) {
  console.log(`⚠️  Port ${startPort} is occupied. Using port ${port} instead.`);
}
console.log(`🚀 CricketX Web:   ${baseUrl}`);
console.log(`🔐 CricketX Admin: ${baseUrl}/admin`);

const nextBin = path.resolve(__dirname, '../node_modules/next/dist/bin/next');
const child = spawn(process.execPath, [nextBin, mode, '-p', String(port)], {
  cwd: webDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: String(port),
    NEXT_PUBLIC_WEB_URL: baseUrl,
  },
});

child.on('exit', (code) => process.exit(code ?? 0));
