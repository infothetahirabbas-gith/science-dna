# Official API integrations
Working now: PubChem Periodic Table (National Library of Medicine, NIH), CSV dataset imported 2026-12-25, all 118 elements verified in src/lib/elements.ts.
Planned, not claimed working until tested live: NASA, ESA, USGS, NOAA, NCBI, PubMed, NIH, NIST, Ensembl, Europe PMC, Wikidata.
Rules: official APIs only, server-side calls, caching, rate-limit handling, attribution, fetch timestamps shown, graceful failure, stale data never presented as current, no individual genomic data ever. Pending credentials: NASA_API_KEY and any provider keys, supplied by owner through environment variables only, never committed.
