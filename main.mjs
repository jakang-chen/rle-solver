import fs from 'fs';
for (let f of fs.readdirSync('/input')) {
  const s = fs.readFileSync('/input/' + f, 'utf8').trim().split(/\s+/).slice(1);
  let o = s.map(x => x.replace(/(.)\1*/g, (m, c) => m.length + c)).join('\n');
  fs.writeFileSync('/output/' + f.replace(/\.in$/, '.out'), o);
}
