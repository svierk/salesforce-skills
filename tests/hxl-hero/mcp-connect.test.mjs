// Checks the decisions of the HXL Hero's connect script - the Tooling API calls
// around them need a real org and are tried by hand.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  activationStep,
  consumerKeyIn,
  myDomainPath,
  parseArgs,
  serverUrl
} from '../../plugins/hxl-hero/skills/salesforce-hxl-hero/scripts/mcp-connect.mjs';

const BASE = 'https://api.salesforce.com/platform/mcp/v1';

test("puts the org's My Domain into the server URL", () => {
  const url = (host, isSandbox) => serverUrl('arcade', `https://${host}.my.salesforce.com`, isSandbox);
  assert.equal(url('acme', false), `${BASE}/d/acme/custom/arcade`);
  assert.equal(url('acme--qa.sandbox', true), `${BASE}/d/acme--qa/sandbox/custom/arcade`);
  assert.equal(url('acme-dev-ed.scratch', true), `${BASE}/d/acme-dev-ed/scratch/custom/arcade`);
  assert.equal(url('acme-dev-ed.develop', false), `${BASE}/d/acme-dev-ed/develop/custom/arcade`);
});

test('accepts an instance URL with a trailing slash', () => {
  assert.equal(myDomainPath('https://acme.my.salesforce.com/'), 'acme');
});

test('falls back to the shared URL for hosts the My Domain form does not cover', () => {
  const playground = 'https://brave-otter-dev-ed.trailblaze.my.salesforce.com';
  assert.equal(myDomainPath(playground), undefined);
  assert.equal(serverUrl('arcade', playground, false), `${BASE}/custom/arcade`);
  assert.equal(serverUrl('arcade', 'https://cs42.salesforce.com', true), `${BASE}/sandbox/custom/arcade`);
});

test('creates the access record, sets it active, or leaves it', () => {
  assert.equal(activationStep(undefined), 'create');
  assert.equal(activationStep({ Id: '1fz', Active: false }), 'update');
  assert.equal(activationStep({ Id: '1fz', Active: true }), 'none');
});

test('reads the consumer key from retrieved global OAuth settings', () => {
  assert.equal(consumerKeyIn('<x><consumerKey>3MVGabc</consumerKey></x>'), '3MVGabc');
  assert.equal(consumerKeyIn('<x></x>'), undefined);
});

test('changes nothing without --activate', () => {
  assert.equal(parseArgs(['--target-org', 'dev', '--server', 'arcade']).activate, false);
  assert.equal(parseArgs(['-o', 'dev', '--server', 'arcade', '--activate']).targetOrg, 'dev');
});
