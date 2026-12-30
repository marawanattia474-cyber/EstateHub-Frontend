# EstateHub — Real Estate Discovery Platform

EstateHub is a responsive, dark-premium real estate discovery frontend built with **React, TypeScript, Vite and React Router**. It lets visitors explore a curated collection of properties, search and filter listings, view property details, and save favourite homes.

> **Project type:** Frontend portfolio project  
> **Level:** Beginner-friendly / Junior Frontend portfolio  
> **Status:** Frontend demo — no backend or real property transactions

## Preview

The interface uses a charcoal and warm-gold visual identity, editorial typography, property photography, responsive layouts and reusable listing cards.

### Main features

- **Home page:** Hero section, quick search, featured properties, property categories and value propositions.
- **Property catalogue:** Search by title, city or location; filter by listing type and property type; set a maximum price; sort by featured, price or area.
- **Property details:** Property information, image gallery, specifications, amenities, related listings and enquiry link.
- **Favourites:** Add or remove properties from a shortlist. Favourites persist in browser `localStorage` after refresh.
- **About page:** Brand story and values.
- **Contact page:** Client-side form validation and a demo success state.
- **Responsive UI:** Desktop, tablet and mobile navigation and layouts.
- **Routing:** Dedicated routes and a not-found page.

## Tech stack

| Technology   | Purpose                                 |
| ------------ | --------------------------------------- |
| React 18     | Component-based user interface          |
| TypeScript   | Static typing for data and components   |
| Vite         | Development server and production build |
| React Router | Client-side navigation                  |
| CSS          | Responsive styling and dark theme       |
| Lucide React | Interface icons                         |
| localStorage | Persisting favourite property IDs       |

## Getting started

### Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/estatehub.git
   ```

2. Move into the project folder:

   ```bash
   cd estatehub
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist/` directory.

## Project structure

```text
estatehub/
├── public/
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── PropertyCard.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── SectionHeading.tsx
│   ├── context/
│   │   └── FavoritesContext.tsx
│   ├── data/
│   │   └── properties.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Favorites.tsx
│   │   ├── Home.tsx
│   │   ├── NotFound.tsx
│   │   ├── Properties.tsx
│   │   └── PropertyDetails.tsx
│   ├── types/
│   │   └── property.ts
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Routes

| Route             | Description                    |
| ----------------- | ------------------------------ |
| `/`               | Home page                      |
| `/properties`     | Property catalogue and filters |
| `/properties/:id` | Property details               |
| `/favorites`      | Saved properties               |
| `/about`          | About EstateHub                |
| `/contact`        | Contact form                   |
| `*`               | Not-found page                 |

The catalogue accepts optional query parameters such as `/properties?q=New%20Cairo` and `/properties?type=Villa`.

## Data and behaviour

Property data is currently stored in `src/data/properties.ts`. The `Property` interface is defined in `src/types/property.ts`.

Favourites are managed by `FavoritesContext` and stored under the `estatehub-favorites` key in browser local storage. Clearing browser storage will clear the saved list.

The contact form validates the user's input in the browser and displays a success message. **It does not send an email or save a message to a server.** Property prices, listings, contact details and statistics are illustrative sample data and must not be treated as live market information.

## Images and external resources

Property and interior images are loaded from Unsplash image URLs. An internet connection is required to display these remote images. Replace the sample images with licensed or owned assets before using the project commercially.

## Possible future improvements

- Connect a real backend and database.
- Add authentication and user profiles.
- Add server-side search, pagination and listing management.
- Add real agent contact and enquiry submission.
- Add automated component and end-to-end tests.
- Add map-based property discovery.

## Deployment

This is a Vite single-page application and can be deployed to **Vercel** or **Netlify**. The repository includes `vercel.json` and `public/_redirects` so client-side routes can fall back to `index.html` on those platforms. On Vercel, import the GitHub repository and use the Vite defaults (`npm run build`, output directory `dist`). On Netlify, use the same build command and publish directory.

## Author

**Your Name** — replace this line with your name and add your portfolio / LinkedIn links.

## License

This project is provided for portfolio and educational use. Add a license file if you intend to distribute or reuse it under specific terms.
