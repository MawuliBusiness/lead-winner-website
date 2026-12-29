import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const routes = ['index.html','ai-klantenservice.html','ai-receptionist.html','leadopvolging.html','bedrijfsautomatisering.html','over-ons.html'];
for (const path of routes) {
 const html = readFileSync('dist/'+path,'utf8');
 assert.match(html,/Lead Winner/);
 assert.match(html,/property="og:image"/);
 assert.match(html,/Plan een gratis AI-scan/);
 assert.match(html,/wa\.me\/31613320233\?text=/);
 assert.doesNotMatch(html,/Zen Sabai|VAN DE|KLIMAATTECH/);
 for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
   if (href === '/' || href === '/privacy') continue;
   assert.ok(existsSync('dist'+href),path+': missing '+href);
 }
}
assert.match(readFileSync('dist/index.html','utf8'),/AI-agency voor lokale dienstverleners/);
assert.match(readFileSync('dist/demo.html','utf8'),/Opnieuw afspelen/);
assert.match(readFileSync('dist/privacy.html','utf8'),/Privacyverzoek of accountverwijdering/);
console.log('Agency landing page, service pages, links, demo and privacy verified');
