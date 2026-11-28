'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DIR = __dirname;
const ARTISANAL_BY_TOPIC = Object.create(null);

const files = fs.readdirSync(DIR)
  .filter(f => f.endsWith('.cjs') && f !== 'helpers.cjs' && f !== 'index.cjs')
  .sort();

for (const file of files) {
  const mod = require(path.join(DIR, file));
  for (const [topicRef, factories] of Object.entries(mod)) {
    if (ARTISANAL_BY_TOPIC[topicRef]) {
      throw new Error(`Tema artesanal duplicado: ${topicRef} en ${file}`);
    }
    ARTISANAL_BY_TOPIC[topicRef] = factories;
  }
}

function getArtisanalOriginals(topicRef) {
  return ARTISANAL_BY_TOPIC[topicRef] || [];
}

module.exports = { ARTISANAL_BY_TOPIC, getArtisanalOriginals, artisanalFiles: files };
