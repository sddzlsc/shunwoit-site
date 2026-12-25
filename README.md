# Shunwo website

Production site for **https://shunwoit.com/**: WeChat Mini Programs, WeChat AI agents and China-market software for teams in the US, Canada, UK/EU and Australia.

Next.js 16 static export, React 19, TypeScript, plain CSS. Shared design system with GreenFDE and Wiwana.

## Pages

- `/` home
- `/services/` hub; `/services/wechat-mini-program-development/`, `/services/wechat-ai-agents/`, `/services/china-market-software/`
- `/pricing/`, `/about/`, `/contact/`, `/privacy/`, `/terms/`
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/og.png`

## Run / build

```bash
npm install
npm run dev
npm run typecheck
npm run build   # out/
```

## Contact and env

- Phone: +86 183 1585 2058.

- Contact email: `sddzlsc@gmail.com` (change in `lib/site.ts` or `NEXT_PUBLIC_CONTACT_EMAIL`).
- `NEXT_PUBLIC_SITE_URL` defaults to `https://shunwoit.com`.
- Optional GA4 / Search Console / Bing verification env vars. Create a separate GA4 property for Shunwo.

## Pricing (confirmed 2026-12-25 by owner)

WeChat Mini Program from US$3,900; WeChat AI agent from US$4,900; China-market software from US$4,900; Care from US$300/month. Edit `lib/site.ts`, pricing page and llms files if changed.

## Deploy

GitHub repo `sddzlsc/shunwoit-site`, Vercel project `shunwoit-site`. Add `shunwoit.com` and `www.shunwoit.com`; in Cloudflare DNS set apex A `216.198.79.1` (DNS only) and www CNAME `cname.vercel-dns.com` (DNS only), or whatever Vercel currently specifies. `vercel.json` redirects www → apex.

## Notes

- Accent is China red and gold (`app/globals.css`).
- `public/og.png` generated with `scripts/make_og.py`.
- Do not make legal, tax, filing or platform-approval guarantees. This is an engineering service, not a law firm.
