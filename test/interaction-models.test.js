const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const MODELS_DIR = path.join(__dirname, '..', 'skill-package', 'interactionModels', 'custom');

const readModel = (locale) => JSON.parse(readFileSync(path.join(MODELS_DIR, `${locale}.json`), 'utf8'));

test('en-GB and en-US have the same invocation name and intents', () => {
  assert.deepStrictEqual(readModel('en-GB'), readModel('en-US'));
});
