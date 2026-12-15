import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';

test('launch RPC forwards epoch reads and preserves the method allowlist', async () => {
  const source = await readFile(new URL('../api/rpc.ts', import.meta.url), 'utf8');
  const { default: handler } = await import('data:text/javascript;base64,' + Buffer.from(stripTypeScriptTypes(source)).toString('base64'));
  const previousFetch = globalThis.fetch;
  const previousNetwork = process.env.MINTCLOAK_NETWORK;
  const previousUrl = process.env.HELIUS_MAINNET_RPC_URL;
  const forwarded = [];
  process.env.MINTCLOAK_NETWORK = 'mainnet';
  process.env.HELIUS_MAINNET_RPC_URL = 'https://rpc.example.test';
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://rpc.example.test');
    forwarded.push(JSON.parse(options.body));
    return Response.json({ jsonrpc: '2.0', id: 1, result: { epoch: 1 } });
  };
  const request = (body) => new Request('https://mintcloak.com/api/rpc', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://mintcloak.com' }, body: JSON.stringify(body),
  });
  try {
    const epoch = { jsonrpc: '2.0', id: 1, method: 'getEpochInfo', params: [{ commitment: 'confirmed' }] };
    const response = await handler.fetch(request(epoch));
    assert.equal(response.status, 200);
    assert.equal((await response.json()).result.epoch, 1);
    assert.deepEqual(forwarded, [epoch]);

    const batch = [epoch, { jsonrpc: '2.0', id: 2, method: 'getLatestBlockhash', params: [] }];
    assert.equal((await handler.fetch(request(batch))).status, 200);
    assert.deepEqual(forwarded[1], batch);

    for (const body of [
      { jsonrpc: '2.0', id: 3, method: 'requestAirdrop', params: [] },
      [epoch, { jsonrpc: '2.0', id: 4, method: 'requestAirdrop', params: [] }],
    ]) {
      assert.equal((await handler.fetch(request(body))).status, 400);
    }
    assert.equal(forwarded.length, 2);
  } finally {
    globalThis.fetch = previousFetch;
    for (const [key, value] of [['MINTCLOAK_NETWORK', previousNetwork], ['HELIUS_MAINNET_RPC_URL', previousUrl]]) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});
