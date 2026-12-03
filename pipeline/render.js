// Renderiza engine.html con un plan. Uso:
//   node render.js plan.json preview carpeta t1 t2 ...
//   node render.js plan.json full salida.mp4 DURACION
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path');
const DIR = __dirname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
(async () => {
  const [planFile, mode, outArg, ...rest] = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
  await new Promise(r => server.listen(0, r)); const port = server.address().port;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.addInitScript(pl => { window.PLAN = pl; }, plan);
  await p.goto(`http://localhost:${port}/engine.html`);
  await p.waitForFunction('window.ready===true', { timeout: 120000 });
  const grab = async t => Buffer.from((await p.evaluate(t => frame(t), t)).split(',')[1], 'base64');
  if (mode === 'preview') {
    fs.mkdirSync(outArg, { recursive: true });
    for (const s of rest) fs.writeFileSync(path.join(outArg, `t_${s}.jpg`), await grab(parseFloat(s)));
  } else {
    const N = Math.round(parseFloat(rest[0]) * 30);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', '-frames:v', String(N), outArg], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < N; f++) { const buf = await grab(f / 30); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 300 === 0) console.log('frame', f, '/', N); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', outArg);
  }
  await b.close(); server.close();
})();
