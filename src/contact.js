export function isContactEndpoint(endpoint) {
  if (typeof endpoint !== 'string') return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && url.hostname === 'api.lukascandeia.me';
  } catch {
    return false;
  }
}

export async function sendContact(endpoint, payload, request = fetch) {
  if (!isContactEndpoint(endpoint)) return 'unavailable';
  try {
    const response = await request(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
    });
    if (response.ok) return 'success';
    if (response.status === 429) return 'limit';
    if (response.status === 403) return 'captcha';
    return 'error';
  } catch {
    return 'network';
  }
}
