# reliahr.in — Relia careers site

Candidate-facing recruitment site for Relia (ReliaHR), built with Next.js 14 (App Router) + Tailwind.
Companion to the employer site at reliahr.com. Same brand: navy #16222F, gold #E6A53D, emerald #16936A.

## What's inside
- `app/page.tsx` — homepage (Hero, Why, Roles, How it works, Hours, Life, FAQ, CTA)
- `app/apply/page.tsx` — application form page
- `app/api/apply/route.ts` — receives applications (currently logs server-side; TODO: forward to ReliaHR CRM)
- `components/` — one component per section
- `public/relia-nav.png`, `public/relia-foot.png` — logo (navy + reverse)
- `app/icon.png` — favicon

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```
Requires Node 18.17+.

## Deploy (GitHub + Vercel)
1. Create a GitHub repo (e.g. `raivdental/reliahr-in`), then from this folder:
   ```
   git init && git add -A && git commit -m "Relia careers site"
   git branch -M main
   git remote add origin https://github.com/<you>/reliahr-in.git
   git push -u origin main
   ```
2. In Vercel: New Project → Import this repo. Framework auto-detects as Next.js. Click Deploy.
3. Add the domain: Vercel → Project → Settings → Domains → add `reliahr.in` (and `www.reliahr.in`).
4. In GoDaddy DNS for reliahr.in, add the records Vercel shows you. Typically:
   - `A` record, host `@` → `76.76.21.21`
   - `CNAME` record, host `www` → `cname.vercel-dns.com`
   Use the exact values Vercel displays — they are authoritative.

## Next steps
- Replace the logo PNGs with the original `relia` **SVG** for vector-perfect scaling.
- Wire `app/api/apply/route.ts` to the ReliaHR CRM candidate pipeline (or an email/Resend notification) where the `// TODO` is.
