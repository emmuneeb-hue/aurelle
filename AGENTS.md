<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AURELLE project notes

- Static export (`output: "export"` in next.config.ts) — no server features; dynamic routes need `generateStaticParams`, and `params` are Promises (await them).
- Deployed to Netlify site `aurelle-atelier` (site id 12aba0dc-f510-4247-9359-7506c8a781ff), publish dir `out`.
- Product/journal data lives in `src/data/index.ts`; images are hot-linked Unsplash IDs — verify new IDs return 200 before adding.
- `/watches#demo` auto-runs the 3D assembly without scrolling (used for testing).
- lucide-react version here has NO brand icons (Instagram etc.) — use text links.
