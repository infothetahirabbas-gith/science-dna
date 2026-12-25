# Science / DNA
Independent global science, genetics, DNA and discovery knowledge platform. Education only: not medical advice, not a genetic testing service, not an official institution.
Repository: https://github.com/infothetahirabbas-gith/science-dna
Live: https://science-dna-pi.vercel.app
## Stack
Next.js 15, TypeScript, Tailwind CSS 4. Structured content layer in src/lib, PostgreSQL schema in db/schema.sql.
## Develop
npm install
npm run dev
## Build and QA
npm run build
npm run qa
## Deploy
Vercel production deployment from this repository. Set NEXT_PUBLIC_SITE_URL to the production URL. Optional pending env vars: DATABASE_URL, NASA_API_KEY, newsletter and contact provider keys. Never commit secrets.
## Docs
docs/PRD-SUMMARY.md, docs/PROGRESS.md, docs/QA-REPORT.md, docs/APIS.md, docs/CMS.md.
Brand and domain are finalised by the owner; rename in one place: src/lib/site.ts.
