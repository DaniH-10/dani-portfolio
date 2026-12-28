const paths: Record<string, string> = {
  code: '<path d="m8 17-5-5 5-5M16 7l5 5-5 5m-2-12-4 14"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  design: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18m0-12h12"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19.3 5a5.2 5.2 0 0 0-.1-3.9S18 .7 15 2.7a13.5 13.5 0 0 0-7 0C5 0.7 3.8 1.1 3.8 1.1A5.2 5.2 0 0 0 3.7 5a5.6 5.6 0 0 0-1.5 4c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.7V22"/>',
};

export function icon(name: string, className = ""): string {
  const content = paths[name] ?? paths.code;
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
}
