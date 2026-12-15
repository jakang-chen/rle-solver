import fs from 'fs';
for (const name of fs.readdirSync('/input')) {
  const data = fs.readFileSync('/input/' + name, 'utf8');
  const items = data.trim().split(/\s+/).slice(1);
  const result = items.map(s => s.replace(/(.)\1*/g, (m, c) => m.length + c));
  fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), result.join('\n'));
}
