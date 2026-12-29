export const site = {
  name: 'Landing Page',
  email: 'hello@example.com',
  /** Cloudflare Web Analytics site token. Empty turns analytics off. */
  analyticsToken: '',
};

export const nav = [
  { key: 'home', href: '/' },
  { key: 'faq', href: '/#faq' },
] as const;
