// Code the preview shows that's known before it runs, which the build highlights (highlighted.mjs) so the browser
// needn't fetch Shiki for it. Plain TypeScript, as Node reads this file as it is

/** A page's import line, or how a site uses what it shows, as the top of the page shows it */
export const usageOf = ({ exports, usage }: { exports?: string[]; usage?: string }) => (exports ? `import { ${exports.join(', ')} } from '@parchment/ui'` : (usage ?? ''));

/** The Code card's sample, on the components page */
export const cardSnippet = '<Button variant="primary">\n\tNew project\n</Button>';

/** What a snippet's highlighted HTML is filed under in virtual:highlighted-snippets */
export const snippetKey = (language: string, code: string) => `${language} ${code}`;
