# RecipeHub

RecipeHub is a mobile-first Progressive Web App (PWA) for discovering recipes, searching by name, viewing ingredients and cooking instructions, and saving favourites. It uses TheMealDB for recipe information and stores saved recipes and the appearance preference in the browser.

## Live Demo and GitHub Repository

- **Live website:** [https://dulcet-cocada-4631b3.netlify.app/](https://dulcet-cocada-4631b3.netlify.app/)
- **GitHub repository:** [https://github.com/parshmeetjsl30-source/RecipeHub](https://github.com/parshmeetjsl30-source/RecipeHub)

## Features

- Search recipes by name, with validation requiring at least two non-space characters.
- Filter the currently loaded search results by their available categories.
- Open recipe details, including category, cuisine area, ingredients, measures, and cooking instructions.
- Save and remove favourite recipes; saved recipe data persists in browser storage.
- Switch between light and dark themes; the selected theme persists on the device.
- Use a responsive, mobile-oriented interface with navigation for Explore, Favourites, and Settings.
- See loading, error/retry, empty-results, and offline-status messages.
- Install RecipeHub from a compatible browser's install option or menu when served in an eligible context (typically HTTPS or localhost).
- Load a cached application shell while offline. Recipe searches and fresh recipe details still require a network connection.

## Technologies Used

- **React** for the user interface and stateful interactions.
- **Vite** for local development and production builds.
- **Material UI (MUI)** for interface components, layout, and light/dark themes.
- **React Router** for hash-based navigation between application views.
- **TheMealDB API** for recipe search and recipe details.
- **Browser localStorage** for saved recipes and the theme preference; the Cache API is used by the service worker for application-shell resources.
- **GitHub** for source-code hosting and **Netlify** for the live deployment. The repository includes Netlify build and publish settings.

## Project Folder Structure

```text
RecipeHub/
├── index.html                  # HTML entry point; links the manifest and starts src/main.jsx
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked npm dependency tree
├── vite.config.js              # Vite configuration (relative asset base)
├── netlify.toml                # Netlify build command and publish directory
├── README.md                   # Project documentation
├── LEARNING-GUIDE.md           # Study notes and student submission guidance
├── TESTING.md                  # Manual verification checklist (not a test-results report)
├── public/
│   ├── manifest.webmanifest     # PWA name, display settings, and icon declarations
│   ├── sw.js                   # Production service worker and offline shell fallback
│   ├── icon-192.png            # Root-level icons present in the repository
│   ├── icon-512.png
│   └── icons/
│       ├── icon-192.png        # Icons referenced by the manifest and HTML favicon
│       └── icon-512.png
└── src/
    ├── main.jsx                # Active application entry point and currently wired app implementation
    ├── App.jsx                 # Separate modular app implementation, not loaded by index.html
    ├── api.js                  # Separate API hook, not imported by the active entry point
    ├── style.css               # Global and responsive styles
    ├── components/
    │   ├── MealCard.jsx        # Modular recipe card component
    │   └── Results.jsx         # Modular loading, error, and empty-results states
    └── pages/
        ├── Home.jsx            # Modular Explore/search page
        ├── Detail.jsx          # Modular recipe detail page
        ├── Favorites.jsx       # Modular saved-recipes page
        └── Settings.jsx        # Modular settings page
```

`index.html` currently loads `src/main.jsx`. The files under `src/components` and `src/pages`, along with `src/App.jsx` and `src/api.js`, are present as a separate modular implementation and are not imported by that active entry point.

## Installation and Setup

You will need Node.js with npm installed.

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/parshmeetjsl30-source/RecipeHub.git
   cd RecipeHub
   ```

2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

   Open the local URL printed in the terminal.

4. Create a production build:

   ```bash
   npm run build
   ```

5. Preview the production build locally:

   ```bash
   npm run preview
   ```

## API Integration

The app requests recipe data from TheMealDB's public API at `https://www.themealdb.com/api/json/v1/1/`:

- **Search:** `search.php?s=<search-term>` returns meals matching the entered name. The initial Explore view requests `search.php?s=` to load the default results.
- **Recipe details:** `lookup.php?i=<meal-id>` fetches a selected recipe by its TheMealDB ID.

The app uses the returned meals to build its category-filter options; category filtering is performed locally on the loaded results rather than through a separate category endpoint. Requests are made by the browser, with loading, failure/retry, and no-results states in the interface. API responses are not cached by the service worker.

API reference: [TheMealDB API](https://www.themealdb.com/api.php).

## PWA Functionality

- **Web manifest:** `public/manifest.webmanifest` supplies the app name, standalone display mode, start URL, scope, colors, and 192 × 192 and 512 × 512 PNG icons.
- **Icons:** the manifest points to `public/icons/icon-192.png` and `public/icons/icon-512.png`. The HTML page also references the 192 px icon as its favicon.
- **Service worker:** `public/sw.js` is registered by the active app in production. During installation it caches the application root, same-origin assets referenced by the root HTML, and the 512 px icon. It removes older RecipeHub caches and claims clients on activation.
- **Installation:** when served from an eligible context, install RecipeHub using the browser's install control or menu. The app does not provide a custom in-app installation prompt.
- **Offline limitations:** for same-origin GET requests the service worker tries the network first, then uses a matching cached response; failed page navigations can fall back to the cached application root. It does not cache TheMealDB API responses or remote recipe images, nor does it add newly fetched resources to the cache at runtime. Previously saved recipe data remains in localStorage and can be listed, but live search and recipe details need internet access and images may not be available offline.

## Application Screenshots

Replace each placeholder with a screenshot when available.

### Explore

> Screenshot placeholder — add the Explore/search screen here.

### Recipe Details

> Screenshot placeholder — add a recipe's details, ingredients, and instructions here.

### Favourites

> Screenshot placeholder — add the saved recipes screen here.

### Dark Mode Settings

> Screenshot placeholder — add Settings with dark mode enabled here.

## Testing and Deployment

`TESTING.md` contains a manual checklist for development, search validation, saving/removing favourites, theme persistence, production preview, PWA checks, and offline behavior. The checklist is guidance, not evidence that those checks have passed. No automated test script is defined in `package.json`, and this README does not claim unverified test results.

Suggested manual verification includes:

- Check the responsive layout at **390 × 844 pixels**, including that the interface has no horizontal overflow.
- Inspect the web manifest and icon declarations in the browser's application/developer tools.
- Confirm that the service worker registers and activates in a production preview or HTTPS deployment, and test the cached-shell behavior offline.
- Exercise search, one-character form validation, no-results and error states, recipe details, favourite persistence, and theme persistence.

For Netlify, the repository's `netlify.toml` configures `npm run build` as the build command and `dist` as the publish directory. The site uses hash-based routes, so application routes do not require server-side rewrite rules. Deployments and verification should be checked in the target environment; the configuration itself is not a record of successful test results.

## AI Usage Disclosure

ChatGPT assisted substantially with generating application code, development guidance, debugging, and documentation during this project. GitHub Copilot assisted with the README documentation. This disclosure is intended to describe that assistance transparently; students should review the code, understand the work they submit, and follow their course's AI-use requirements.

## Acknowledgements

Thanks to [TheMealDB](https://www.themealdb.com/) for providing the recipe data and API used by RecipeHub.
