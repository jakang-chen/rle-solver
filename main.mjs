import fs from 'fs';
const files = fs.readdirSync('/input');
for (const file of files) {
  const text = fs.readFileSync('/input/' + file, 'utf8');
  const values = text.trim().split(/\s+/).slice(1);
  const output = values.map(v => v.replace(/(.)\1*/g, (m, c) => m.length + c));
  const target = '/output/' + file.replace(/\.in$/, '.out');
  fs.writeFileSync(target, output.join('\n'));
}
