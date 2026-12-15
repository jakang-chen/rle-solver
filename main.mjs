import fs from 'fs';
for (const file of fs.readdirSync('/input')) {
  const text = fs.readFileSync('/input/' + file, 'utf8');
  const values = text.trim().split(/\s+/).slice(1);
  const output = values.map(v => v.replace(/(.)\1*/g, (m, c) => m.length + c));
  fs.writeFileSync('/output/' + file.replace(/\.in$/, '.out'), output.join('\n'));
}
