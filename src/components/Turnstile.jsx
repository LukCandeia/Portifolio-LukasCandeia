import { useEffect, useRef } from 'react';

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      loading = undefined;
      reject(new Error('turnstile'));
    };
    document.head.append(script);
  });
  return loading;
}

// Widget anti-spam da Cloudflare. Entrega o token por onToken e expõe reset() por controlRef.
export function Turnstile({ siteKey, language, theme, onToken, controlRef }) {
  const container = useRef(null);
  const callback = useRef(onToken);
  callback.current = onToken;

  useEffect(() => {
    let widget;
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled) return;
        widget = turnstile.render(container.current, {
          sitekey: siteKey,
          language: language === 'pt' ? 'pt-br' : 'en',
          theme,
          callback: (token) => callback.current(token),
          'expired-callback': () => callback.current(''),
          'error-callback': () => callback.current(''),
        });
        controlRef.current = { reset: () => turnstile.reset(widget) };
      })
      .catch(() => callback.current(''));
    return () => {
      cancelled = true;
      if (widget !== undefined) window.turnstile?.remove(widget);
      controlRef.current = null;
    };
  }, [siteKey, language, theme, controlRef]);

  return <div className="turnstile" ref={container} />;
}
