# CMS and backend
Structured content layer: src/lib/site.ts (taxonomy, brand config), src/lib/content.ts (articles, glossary, scientists, timeline, research, quiz, questions), src/lib/elements.ts (verified element dataset), src/lib/routes.ts (route registry driving sitemap, search and static generation).
Persistence target: PostgreSQL, schema in db/schema.sql (users, roles, articles, categories, subcategories, tags, authors, scientists, research, glossary, media, citations, reviews, revisions, redirects, newsletter, interactive tools).
Admin at /admin/ shows real counts and honest not-connected state until DATABASE_URL and an auth provider are connected. Workflow: Draft, Editorial Review, Scientific Review, Approved, Scheduled, Published, Archived. Roles: author, editor, scientific reviewer, admin. Review badge only with a completed review record.
Environment variables: NEXT_PUBLIC_SITE_URL, DATABASE_URL (pending), NASA_API_KEY (pending), newsletter and contact provider keys (pending). No secrets in code or git.
Backup: repository is the source of truth for content until the CMS database is connected; then schedule pg_dump backups and test restores.
