
# Artisan Alley

Artisan Alley is a handmade crafts marketplace built with Next.js. The platform allows users to explore handcrafted products, discover independent artisans, save their favourite items and submit purchase requests.

The idea behind this project was to create a simple, visually appealing marketplace that highlights handmade products while providing a smooth and interactive browsing experience.

## Live Demo

https://artisan-alley-gray.vercel.app/

## Features

- Browse a collection of 18 handmade products.
- Search products by name.
- Filter products by category.
- Sort products by price.
- View individual product details.
- Explore artisan profiles and their collections.
- Add and remove products from favourites.
- Submit purchase requests through a validated form.
- Preview selected products directly within the request form.
- View dynamically calculated prices based on quantity.
- Enjoy smooth scrolling, interactive animations and hover effects.
- Responsive layouts for mobile, tablet and desktop.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework and routing |
| React 19 | Interactive UI and state management |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| CSS | Custom animations and transitions |
| Vercel | Deployment |

## Getting Started

Make sure Node.js and npm are installed on your system.

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

To create a production build:

```bash
npm run build
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage and featured collections |
| `/crafts` | Product catalogue with search and filters |
| `/crafts/[id]` | Individual product details |
| `/artisans` | Artisan directory |
| `/artisans/[id]` | Individual artisan profile |
| `/favourites` | Saved products |
| `/request` | Purchase request form |
| `/about` | Marketplace story and information |

The application also includes a custom 404 page and a loading component.

## Project Structure

```text
artisan-alley/
├── app/
│   ├── about/
│   ├── artisans/
│   ├── crafts/
│   ├── favourites/
│   ├── request/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
├── data/
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

## Implementation

### Routing

The application uses the Next.js App Router with static and dynamic routes. Product and artisan detail pages are generated using their unique IDs.

### State Management

React's useState and Context API are used to manage search filters, favourites, form inputs and product selections.

### Components

The interface is divided into reusable TypeScript components, including product cards, navigation, footer, catalogue, request form and scroll animations.

### Product Requests

Users can select a product, enter their details and specify a quantity. The selected product's image and price update automatically, providing a live preview before submission.

The form includes client-side validation and displays a confirmation after successful submission.

### Data

Product and artisan information is stored locally as typed mock data. The application is frontend-based and does not require an external database or backend service.

### UI and Design

The visual design uses a warm, earthy colour palette with neutral backgrounds, olive green accents and editorial product photography.

Smooth scrolling, scroll-reveal animations, interactive cards and responsive layouts create a more engaging browsing experience.

## Developer

**Insharah Aman**

Roll Number: 22i-1653

BS Cyber Security

FAST-NUCES

### Contributions

| Area | Contributor |
|---|---|
| UI design and layout | Insharah Aman |
| Application routing | Insharah Aman |
| Product catalogue and filtering | Insharah Aman |
| Favourites and state management | Insharah Aman |
| Request form and validation | Insharah Aman |
| Responsive design and animations | Insharah Aman |
| Deployment and documentation | Insharah Aman |

## Tools and Resources

- Visual Studio Code
- Next.js and React documentation
- Pexels product photography
- GitHub
- Vercel
- ChatGPT for UI refinement,code writing help and documentation assistance.

---

Artisan Alley — Celebrating creativity, craftsmanship and the beauty of handmade things.
