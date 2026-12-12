// Run: node scripts/check_ssr.js  (fails if article pages lose the share bar, follow box or inline links)
const assert = require('assert');
const { renderArticle } = require('../server/ssr');
const h = renderArticle('chakkar-aana-vertigo-sar-ghoomna-wajohat-kya-karein-aur-kab-doctor-se-milein');
assert.strictEqual((h.match(/class="share-bar"/g) || []).length, 2, 'share bar at top and bottom');
assert(h.includes('wa.me/?text=Chakkar%20Aana'), 'WhatsApp link carries the title');
assert(h.includes('class="follow-box"'), 'follow box');
assert(h.indexOf('inline-related') > 0 && h.indexOf('inline-related') < h.indexOf('id="s4"'), 'inline links before section 4');
console.log('ssr ok');
