// Ícones vetoriais locais em JSX, sem HTML injetado. Codex usa um símbolo de terminal;
// Claude Code usa uma estrela de raios no estilo do símbolo do Claude.
export const toolIcons = {
  'Claude Code': (
    <path
      d="M16 3v8M16 21v8M3 16h8M21 16h8M6.8 6.8l5.6 5.6M19.6 19.6l5.6 5.6M25.2 6.8l-5.6 5.6M12.4 19.6l-5.6 5.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  ),
  Codex: (
    <>
      <rect
        x="2"
        y="4"
        width="28"
        height="24"
        rx="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="m8 11 5 5-5 5m9 0h7" fill="none" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  Figma: (
    <path
      d="M16 16a5 5 0 1 1 5 5 5 5 0 0 1-5-5ZM11 1a5 5 0 0 0 0 10h5V1Zm5 0v10h5a5 5 0 0 0 0-10ZM11 11a5 5 0 0 0 0 10h5V11Zm0 10a5 5 0 1 0 5 5v-5Z"
      fill="currentColor"
    />
  ),
  Render: (
    <>
      <circle cx="23" cy="9" r="7" fill="currentColor" />
      <path d="M2 2h12v12H2zm0 15h12v13H2z" fill="currentColor" />
    </>
  ),
  GitHub: (
    <path
      fill="currentColor"
      d="M16 2a14 14 0 0 0-4.4 27.3c.7.1 1-.3 1-.7v-2.7c-4 .9-4.8-1.7-4.8-1.7-.7-1.7-1.6-2.1-1.6-2.1-1.3-.9.1-.9.1-.9 1.4.1 2.1 1.4 2.1 1.4 1.2 2.1 3.2 1.5 4.1 1.1.1-.9.5-1.5.9-1.9-3.2-.4-6.5-1.6-6.5-7a5.5 5.5 0 0 1 1.4-3.8c-.1-.3-.6-1.8.2-3.8 0 0 1.2-.4 3.9 1.4a13.6 13.6 0 0 1 7.2 0c2.7-1.8 3.9-1.4 3.9-1.4.8 2 .3 3.5.2 3.8a5.5 5.5 0 0 1 1.4 3.8c0 5.4-3.3 6.6-6.5 7 .5.4 1 1.3 1 2.6v4.2c0 .4.3.8 1 .7A14 14 0 0 0 16 2Z"
    />
  ),
  Obsidian: (
    <>
      <path d="m18 1 10 9-3 17-9 4-11-9 3-14Z" fill="currentColor" />
      <path
        d="m18 1-5 13 12 13M13 14 5 22m8-8 3 17"
        fill="none"
        stroke="var(--solid)"
        strokeWidth="1.1"
      />
    </>
  ),
  'VS Code': (
    <path
      d="m23 2 7 3v22l-7 3L9 20l-5 4-3-2V10l3-2 5 4ZM23 9l-9 7 9 7ZM4 12v8l4-4Z"
      fill="currentColor"
    />
  ),
};
