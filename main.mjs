import fs from 'fs';
for (const f of fs.readdirSync('/input')) {
  const parts = fs.readFileSync('/input/' + f, 'utf8').trim().split(/\s+/).slice(1);
  const lines = parts.map(s => s.replace(/(.)\1*/g, (m, c) => m.length + c));
  fs.writeFileSync('/output/' + f.replace(/\.in$/, '.out'), lines.join('\n'));
}
