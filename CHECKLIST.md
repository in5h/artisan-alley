# Assignment rubric and verification checklist
Status: implemented in source is not equivalent to runtime tested. No marks guaranteed.

| Rubric | Marks | Source evidence / status |
|---|---:|---|
| Routing | 20 | 8 route patterns, two dynamic routes, root layout, next/link, custom not-found, notFound(), crafts/loading.tsx; static metadata and dynamic generateMetadata. Implemented, runtime pending. |
| Components and TS | 15 | 10 typed reusable components in components/; CraftCard reused on home, catalogue, seller and favourites; Heading reused with different props; keyed maps; next/image with remote Pexels URLs (unoptimized; availability untested). Implemented. |
| Server/client | 10 | Route pages are Server Components; Catalogue and RequestForm use useState and handlers; Favourites provider holds shared state; SaveButton and SavedGrid consume it. Implemented. |
| Interactivity | 15 | Search, category filter, two price sort directions, controlled request inputs, validation and confirmation, favourites add/remove. Implemented, test pending. |
| UI | 10 | Tailwind 4, responsive grid and navigation, cream/green theme. Actual 375/768/1280 screenshots and checks pending. |
| Code and Git | 10 | Typed mock data (18 crafts, 3 sellers), organized source. npm install/build/dev unverified; Git repo and real commits by all three pending. Scaffold manually created; create-next-app requirement not fulfilled. |
| Video | 20 | Not included by request; each member must record their own explanation. |
| Bonus | +5 | Vercel deployment not done. |

## Manual tests (not executed)
- [ ] Install dependencies, run dev and build without errors.
- [ ] Open all eight route patterns; click a product and artisan profile; test /crafts/unknown and /artisans/unknown.
- [ ] Search for mug; filter Candles; sort low/high; search nonexistent text and see empty state.
- [ ] Save a product on home, navigate to favourites, remove it; save on detail and verify shared state.
- [ ] Submit blank request: name, email, product errors; test invalid email and quantity 0 or 11; valid request shows confirmation and correct total.
- [ ] Click Request this craft and verify selected product.
- [ ] Inspect at 375, 768, 1280 px; check overflow and keyboard navigation.
- [ ] Check loading boundary (may be too fast to see with local data).
- [ ] Refresh and verify favourites reset (intentional).

## Not implemented / remaining
No backend, database, real login, real sellers, payments, email delivery, actual orders or persistence. These are outside the assignment scope. No external API. Product images reference representative remote Pexels photos; local SVGs remain unused. Direct photo loading is unverified.
- [ ] Confirm topic 5 is still available; register group of three and backup topic (6 Plant nursery store was available in supplied snapshot).
- [ ] To meet scaffold instruction, create a fresh Next.js 16 project using `npx create-next-app@latest artisan-alley --ts --tailwind --app --use-npm --no-src-dir --import-alias "@/*"` (verify latest is 16; if not, ask instructor or use create-next-app@16). Copy provided app, components, data, public and next.config.ts into it, retaining compatible generated configuration. Test again.
- [ ] Fill remaining README group/member details and actual contribution table; add repository link and actual AI disclosure.
- [ ] Each member implements/reviews real features and commits own changes to shared repo.
- [ ] Optional deploy to Vercel and add working link.
- [ ] Record 8–12 minute video, all three speak: intro, live demo including 404 and mobile, code walkthrough, problem/solution. Name A3_G<group no>_Video.mp4. If hosted, test public viewer link in incognito and keep until grades.
- [ ] Remove node_modules and .next; rename ZIP A3_G<group no>_<roll1>_<roll2>_<roll3>.zip. Leader submits once by Nov 29 2026 11:59 PM.

## Detailed source requirement checklist
Student: Insharah Aman (22i-1653). Status [x] means present in source, not runtime verified.

- [x] Next.js 16, React 19, TypeScript, Tailwind CSS 4 dependencies — package.json.
- [x] App Router — app/ directory.
- [x] At least 5 routes — 8 page patterns.
- [x] Dynamic ID routes — crafts/[id] and artisans/[id].
- [x] Shared layout, navbar, footer, next/link navigation.
- [x] Custom not-found.tsx and notFound() for unknown IDs.
- [x] Loading component — app/crafts/loading.tsx.
- [x] Titles/descriptions — metadata on static pages, generateMetadata on dynamic pages.
- [x] 10 reusable components with typed props interfaces; Heading and CraftCard reused.
- [x] Keyed .map() lists and next/image.
- [x] Typed mock records — 18 crafts and 3 sellers.
- [x] Display-only route pages are Server Components.
- [x] Multiple Client Components; Catalogue and RequestForm use useState and events.
- [x] Search by name, filter by category, sort price in both directions.
- [x] Controlled form validates name, email, product and quantity; shows errors and confirmation.
- [x] Favourites added/removed using shared React Context state.
- [x] Tailwind styling, consistent theme and responsive classes.
- [x] Topic-specific seller profiles, product details and favourites.
- [x] README includes description, run instructions, route table and AI disclosure.
- [x] Student credit on shared footer, About page and README.
- [ ] Verify photo URLs, responsive layouts and runtime behaviour.
- [ ] Verify npm install, npm run dev and npm run build.
- [ ] Official create-next-app scaffold migration.
- [ ] Group registration, two other members, actual contribution table and repository URL.
- [ ] Shared Git repository with genuine commits by all three members.
- [ ] Video demo (excluded from supplied files).
- [ ] Optional Vercel bonus.
- [ ] Final ZIP naming and submission.

## UI upgrade
- Implemented: editorial hero, category links with initial filtering, sticky navigation, scroll progress, scroll-triggered section animation, moving text strip, back-to-top control, card hover effects, reset filters, reduced-motion support.
- Added typed ScrollExperience client component; homepage remains a Server Component.
- Pending: browser testing at all three required widths, remote image loading, dependency installation and production build. No Git or video completion claimed.

### About and request enhancements
- About: editorial story, data-derived statistics, hover cards, expandable FAQs and scroll reveals.
- Request: selected craft photograph and details, live estimated total, responsive side-by-side preview.
- Browser testing pending: select different crafts, change quantity, open FAQs and check mobile layout.
