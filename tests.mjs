import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';const concept=JSON.parse(readFileSync('concept.json','utf8'));assert.equal(concept.transactionVersion,1);assert.equal(concept.maxTransactionBytes,4096);assert.ok(concept.description.length>40);const app=readFileSync('app.js','utf8');assert.match(app,/maxSupportedTransactionVersion|supportedTransactionVersions|transactionConfig|v1/);console.log('Product contract verified:',concept.slug);
const fieldsSource=app.match(/function fields\(value\)\{.*?\n/)?.[0];assert.ok(fieldsSource,'fields() parser not found in app.js');const fields=new Function(fieldsSource+';return fields;')();
assert.deepEqual(fields('rpc=https://example.org:8899/path\nnote: a=b'),{rpc:'https://example.org:8899/path',note:'a=b'},'values that contain : or = must be kept whole');
assert.deepEqual(fields('cluster=mainnet-beta\nversion: 1\nno separator here'),{cluster:'mainnet-beta',version:'1'});
console.log('Field parser verified');
