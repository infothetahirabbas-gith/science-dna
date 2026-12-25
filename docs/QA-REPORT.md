# QA Report: Science / DNA phase 1 (25 Dec 2026)
## Completed and tested
- Build: Next.js production build passes, 368 static pages generated, 362 HTML pages in QA scan.
- QA script (npm run qa): em dash in source 0, em dash in built HTML 0, broken internal links 0, images missing alt 0, duplicate titles 0 (362 unique titles).
- Sitemap: 197 indexable URLs, including the /glossary/ index. The old /explore/reference/glossary/ path redirects permanently to /glossary/. Thin subcategory hubs are noindex and excluded until guides publish.
- Content: 28 articles, 48 glossary terms, 12 scientist profiles, 8 research items, 20 timeline milestones, 24 quiz questions, 12 question-explorer entries, 13 interactive tools, 118 elements verified from PubChem (NIH).
- Logo and favicon: original DNA helix mark, favicon.ico, icon.svg, 16, 32, 180 apple-touch, 192 and 512 manifest icons, site.webmanifest, OG image 1200x630.
- Live: Vercel production deployment READY, deployment protection off, homepage and key routes fetched on the plain public URL with no login wall.
## Known limitations
- GitHub repository: https://github.com/infothetahirabbas-gith/science-dna (public, main branch). Connector create_repository returned 403, so the repo was created in the signed-in browser; code push uses the connector snapshot route and is reported separately with its commit.
- CMS editing, accounts, newsletter and contact are honest not-connected states until DATABASE_URL, auth and provider keys are supplied. Nothing is faked.
- Subcategory hubs without published guides show an honest in-preparation state and are noindex.
- NASA, NCBI, PubMed, Ensembl, Europe PMC, ESA, USGS and NOAA integrations are planned and documented, not claimed working.
## Pending credentials and owner items
Brand name and domain, DATABASE_URL, auth provider, newsletter and contact providers, NASA_API_KEY, GA4 and Search Console.
## Next steps
Verify pushed code on GitHub; connect database and providers; publish guides into noindex hubs in priority order; add GA4 and GSC once domain is final.

## Perfection overhaul QA, 26 Dec 2026
- Homepage img tags: 2 before, 86 after (51 unique). Image registry: 116 entries, 115 unique URLs, sample 25 of 25 HEAD 200.
- Build: 368 static pages. QA script: builtHtmlPages 362, uniqueTitles 362, duplicateTitles 0, brokenInternalLinks 0, imagesMissingAlt 0, emDashInSource 0, emDashInHtml 0.
- All images credited with licence and Wikimedia Commons source link. No press or reference images used.
