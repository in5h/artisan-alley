# Artisan Alley — CS4032 Assignment 3
Topic 5: Handmade crafts marketplace. Group: [fill in].
A frontend marketplace for browsing 18 fictional crafts, exploring sellers, saving favourites and requesting purchases. All data and actions are simulated.

## Run
Node.js 20.9+ (22 recommended). On PowerShell use `npm.cmd` if script execution is blocked. Run `npm install`, `npm run dev`, open http://localhost:3000. Run `npm run build` and `npm start` for production. Dependency installation and build were not verified in the generation environment (registry DNS unavailable). Project scaffold was authored manually, not via create-next-app; see checklist.

## Routes
| Route | Purpose |
|---|---|
| / | Home and featured crafts |
| /crafts | Search, category filter, price sort |
| /crafts/[id] | Product detail, seller link, save and request |
| /artisans | Seller directory |
| /artisans/[id] | Seller profile and products |
| /favourites | Saved products |
| /request | Validated mock request |
| /about | Project information |
Unknown paths and IDs show a custom 404. Catalogue has a loading boundary.

## Group and contributions (proposed, not completed)
| Name / roll | Suggested ownership to implement/review and commit |
|---|---|
| Insharah Aman / 22i-1653 | Layout, Navbar, Footer, Home, About, styling |
| [Member 2] | Data, Catalogue, CraftCard, dynamic craft and artisan routes |
| [Member 3] | Favourites context, SaveButton, SavedGrid, RequestForm |
Replace with actual contributions after each member performs real work. Do not claim generated code as independently authored.

Repository: [add accessible GitHub/GitLab URL].
Video: [add link if hosted externally].
Vercel: [optional deployment URL].
AI disclosure: ChatGPT generated initial source code, SVG illustrations, remote photo references, README and checklist. Update this with actual subsequent use.

## Product photos
Product images use remote Pexels URLs via next/image. Internet access is required. See IMAGE_CREDITS.md. Photos are representative of fictional items; direct image loading has not been verified.

### UI upgrade
The homepage includes an editorial hero, category shortcuts, animated text strip and scroll-triggered section reveals. ScrollExperience uses browser scroll events and IntersectionObserver; reduced-motion preferences disable animations. The catalogue accepts a category query and includes a reset control. AI assistance was also used for this UI revision. Browser and build verification remain pending.

The About page includes expandable FAQs and editorial sections. The request form displays a live selected-craft preview with price and quantity total.
