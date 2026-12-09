import { useRef, useState } from 'react';
import { contactEndpoint, turnstileSiteKey } from '../config.js';
import { isContactEndpoint, sendContact } from '../contact.js';
import { toolIcons } from '../tool-icons.jsx';
import { Turnstile } from './Turnstile.jsx';

const CONTACT_EMAIL = 'contato@lukascandeia.me';

function ContactIcon({ kind }) {
  if (kind === 'github')
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        {toolIcons.GitHub}
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      {kind === 'email' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      )}
      {kind === 'linkedin' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 10v7m0-11v1m4 10v-7m0 3c0-4 6-4 6 0v4" />
        </>
      )}
    </svg>
  );
}

export function Contact({ language, theme, text, ui }) {
  const formRef = useRef(null);
  const pending = useRef(false);
  const captcha = useRef(null);
  const [token, setToken] = useState('');
  const configured = isContactEndpoint(contactEndpoint) && !!turnstileSiteKey;
  const [state, setState] = useState(configured ? '' : 'unavailable');
  const [errors, setErrors] = useState({});
  const sending = state === 'sending';

  async function submit(event) {
    event.preventDefault();
    if (pending.current || !configured) return;
    const form = formRef.current;
    const nextErrors = {};
    for (const field of [form.elements.name, form.elements.email, form.elements.message]) {
      if (!field.value.trim()) nextErrors[field.name] = 'required';
      else if (field.validity.typeMismatch) nextErrors[field.name] = 'invalidEmail';
      else if (field.value.length > field.maxLength) nextErrors[field.name] = 'tooLong';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.elements[Object.keys(nextErrors)[0]].focus();
      return;
    }
    if (!token) {
      setState('captchaPending');
      return;
    }
    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      website: form.elements.website.value,
      turnstileToken: token,
    };
    pending.current = true;
    setState('sending');
    const result = await sendContact(contactEndpoint, payload);
    if (result === 'success') form.reset();
    // Cada token do Turnstile vale para um único envio.
    setToken('');
    captcha.current?.reset();
    pending.current = false;
    setState(result);
  }
  const inputProps = (name) => ({
    name,
    required: true,
    readOnly: sending,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => {
      setErrors((previous) => ({ ...previous, [name]: undefined }));
      if (!pending.current && configured) setState('');
    },
  });
  const error = (name) =>
    errors[name] && (
      <span className="field-error" id={`${name}-error`}>
        {ui[errors[name]]}
      </span>
    );

  return (
    <section className="glass contact-section" id="contact" aria-labelledby="contact-heading">
      <div>
        <span className="pill">
          <span className="status-dot" />
          {text.opportunity}
        </span>
        <h2 id="contact-heading">{text.contactHeading}</h2>
        <p>{text.contactCopy}</p>
        <div className="contact-actions">
          <a className="email-address" href={`mailto:${CONTACT_EMAIL}`}>
            <ContactIcon kind="email" />
            {CONTACT_EMAIL}
          </a>
          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/lukascandeia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactIcon kind="linkedin" />
              LinkedIn
            </a>
            <a href="https://github.com/LukCandeia" target="_blank" rel="noopener noreferrer">
              <ContactIcon kind="github" />
              GitHub
            </a>
          </div>
        </div>
      </div>
      <form
        ref={formRef}
        className="contact-form"
        id="contact-form"
        aria-label={language === 'pt' ? 'Formulário de contato' : 'Contact form'}
        aria-describedby="form-privacy"
        aria-busy={sending}
        noValidate
        onSubmit={submit}
      >
        <div className="form-row">
          <label>
            <span>{ui.name}</span>
            <input {...inputProps('name')} autoComplete="name" maxLength={100} />
            {error('name')}
          </label>
          <label>
            <span>{ui.email}</span>
            <input {...inputProps('email')} type="email" autoComplete="email" maxLength={254} />
            {error('email')}
          </label>
        </div>
        <label>
          <span>{ui.message}</span>
          <textarea {...inputProps('message')} rows={5} maxLength={5000} />
          {error('message')}
        </label>
        {/* Honeypot: invisível para pessoas, preenchido por robôs. */}
        <div className="honeypot" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {configured && (
          <Turnstile
            siteKey={turnstileSiteKey}
            language={language}
            theme={theme}
            controlRef={captcha}
            onToken={(value) => {
              setToken(value);
              if (value) setState((current) => (current === 'captchaPending' ? '' : current));
            }}
          />
        )}
        <p className="form-privacy" id="form-privacy">
          {ui.privacy}
        </p>
        <button
          className="button primary form-submit"
          type="submit"
          disabled={sending || !configured}
        >
          {ui[sending ? 'sending' : 'send']}
        </button>
        <p className="form-status" role="status" aria-live="polite" data-state={state}>
          {state ? ui[state] : ''}
        </p>
      </form>
    </section>
  );
}
