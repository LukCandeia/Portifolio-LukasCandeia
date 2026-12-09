import test from 'node:test';
import assert from 'node:assert/strict';
import { isContactEndpoint, sendContact } from '../src/contact.js';
const endpoint = 'https://api.lukascandeia.me/contact';
test('não envia dados sem endpoint válido', async () => {
  let requests = 0;
  for (const url of [
    '',
    'https://outro.site/contact',
    'http://api.lukascandeia.me/contact',
    'https://api.lukascandeia.me.evil/contact',
    'nao e url',
    null,
    undefined,
  ]) {
    assert.equal(isContactEndpoint(url), false);
    assert.equal(
      await sendContact(url, {}, () => {
        requests++;
        return { ok: true };
      }),
      'unavailable',
    );
  }
  assert.equal(requests, 0);
});
test('envia JSON por POST e só confirma sucesso após resposta positiva', async () => {
  const payload = { message: 'Teste simulado' };
  assert.equal(
    await sendContact(endpoint, payload, async (url, options) => {
      assert.equal(url, endpoint);
      assert.equal(options.method, 'POST');
      assert.deepEqual(JSON.parse(options.body), payload);
      assert.equal(options.headers['Content-Type'], 'application/json');
      return { ok: true };
    }),
    'success',
  );
});
test('distingue limite, captcha, rejeição e falha de rede sem sucesso falso', async () => {
  assert.equal(await sendContact(endpoint, {}, async () => ({ ok: false, status: 429 })), 'limit');
  assert.equal(
    await sendContact(endpoint, {}, async () => ({ ok: false, status: 403 })),
    'captcha',
  );
  assert.equal(await sendContact(endpoint, {}, async () => ({ ok: false, status: 400 })), 'error');
  assert.equal(
    await sendContact(endpoint, {}, async () => {
      throw Error('offline');
    }),
    'network',
  );
});
