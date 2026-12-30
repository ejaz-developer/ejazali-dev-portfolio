# 06 — Move the portfolio to www.helloejaz.site

Status: ready-for-human

## Verified

- Vercel serves `https://www.helloejaz.site/` over HTTPS. Both
  `helloejaz.site` and `hello-ejaz.vercel.app` return permanent 308 redirects
  that preserve the tested blog path and query string.
- The local build uses the Astro site setting for canonical URLs, structured
  data, social metadata, the sitemap, robots.txt, RSS and llms.txt.
- The default social preview artwork contains no domain name.

## Release and Search Console

- Deploy the changes and confirm the live homepage canonical and sitemap use
  `https://www.helloejaz.site/`.
- Verify ownership of the new property in Google Search Console and submit
  `https://www.helloejaz.site/sitemap-index.xml`.
- Use Change of Address from the old property and keep the redirects active.
