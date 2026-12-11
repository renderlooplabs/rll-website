// Single source of truth for names, contact details and company information.
// Everything on the site, including the Markdown pages, reads from here.

export const SITE = {
  url: 'https://renderlooplabs.com',
  name: 'Render Loop Labs',
  description:
    'Render Loop Labs builds and publishes its own digital products, starting with mobile apps.',
  locale: 'en_GB',
  lang: 'en-GB',
} as const;

export const COMPANY = {
  legalName: 'Render Loop Labs Ltd',
  jurisdiction: 'England and Wales',
  number: '17497074',
  registeredOffice: '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ',
} as const;

export const EMAIL = {
  hello: 'hello@renderlooplabs.com',
  support: 'support@renderlooplabs.com',
} as const;

// The app's name and URL slug. "Pot" is a working title: change `name` here
// and every page, title and Markdown file updates on the next build.
// Changing `slug` changes the URLs (/couples-money-planner/...), so it is a neutral
// name that can stay even if the app is renamed. The privacy, terms and delete-account
// URLs are entered into App Store Connect and Google Play, so do not change it later.
//
// `enabled` builds the app's pages (landing page, support, privacy, terms, delete account).
// `listed` decides whether the company site links to them. While `listed` is false the pages
// exist at their web addresses (so the app stores and the app can link to them) but nothing
// on the company site points to them, they are left out of the sitemap and search engines
// are told to ignore them. Set `listed` to true when the app is announced.
export const PRODUCT = {
  enabled: true,
  listed: false,
  name: 'Pot',
  slug: 'couples-money-planner',
  status: 'Invite-only beta',
  supportResponse: 'within 3 working days',
} as const;

// True only when the app's pages are built AND listed, so the company site never links to a page that does not exist.
export const productIsListed = PRODUCT.enabled && PRODUCT.listed;

export const productPath = (page = '') =>
  `/${PRODUCT.slug}/${page ? `${page}/` : ''}`;

// Tokens available in Markdown content, written as {{TOKEN}}.
export const TOKENS: Record<string, string> = {
  APP_NAME: PRODUCT.name,
  APP_PATH: productPath(),
  SUPPORT_EMAIL: EMAIL.support,
  HELLO_EMAIL: EMAIL.hello,
  SUPPORT_RESPONSE: PRODUCT.supportResponse,
  COMPANY_NAME: COMPANY.legalName,
  COMPANY_NUMBER: COMPANY.number,
  REGISTERED_OFFICE: COMPANY.registeredOffice,
};

const lookup = (key: string) => {
  if (!(key in TOKENS)) throw new Error(`Unknown token {{${key}}} in Markdown content`);
  return TOKENS[key];
};

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// For plain text such as frontmatter titles.
export const fillTokens = (text: string) =>
  text.replace(/\{\{([A-Z_]+)\}\}/g, (_, key: string) => lookup(key));

// For rendered Markdown HTML. Tokens inside link URLs arrive percent-encoded.
// This runs on every build, so a name change is never hidden by Astro's content cache.
export const fillHtmlTokens = (html: string) =>
  html.replace(/\{\{([A-Z_]+)\}\}|%7B%7B([A-Z_]+)%7D%7D/g, (_, text?: string, url?: string) =>
    text ? escapeHtml(lookup(text)) : escapeHtml(encodeURI(lookup(url!))),
  );
