# Study and submission guide
The assignment permits AI for learning/debugging and requires disclosure and your own explanation. Confirm with your teacher whether a generated scaffold is acceptable. Do not claim you wrote generated code unaided.

## Understand the code
- `MealCard.jsx`: props are meal, saved and onToggle. The parent supplies data and the callback; clicking Save calls that callback.
- `App.jsx`: useState stores favourites and dark mode; toggle uses a functional state update. useEffect persists preferences in localStorage.
- `api.js`: useEffect runs on endpoint or retry changes. fetch uses async/await, checks HTTP status, handles errors and converts null meals to an empty array. Cleanup aborts obsolete requests.
- `Detail.jsx`: useParams reads the recipe ID from the URL; lookup.php?i=ID fetches that recipe.
- `Home.jsx`: controlled TextField updates input; submit rejects fewer than two characters. Category filtering operates on returned recipes.
- Manifest defines app identity, icons and standalone display. Service worker caches the production shell and same-origin resources; it does not cache external API data. iOS PWA capabilities differ from native apps, e.g. access to some native APIs is limited.

## Test yourself
1. Run npm install and npm run dev. Open Chrome device toolbar, iPhone 12 Pro (390px). Check all four screens and horizontal overflow.
2. Search chicken; open a recipe; save it; reload and verify Saved. Remove it. Change dark mode and reload.
3. Search a single letter for validation, then a nonsense word for empty state. Use DevTools offline mode and retry for error state. Use network throttling for loading state.
4. Run npm run build and npm run preview. Check manifest, icons, service worker and install option in Chrome. Deploy and repeat on HTTPS. Offline recipe details/search are not supported.
5. Make meaningful changes and commit your actual work as you go. Do not fabricate earlier commits or dates.
6. Create public GitHub repo and push; deploy on Netlify; update README with real URL and screenshot.
7. Write your own 2–3 page PDF: summary (3–5 sentences), phone screenshots of four screens with captions, API endpoints/states, code excerpts for component/props/state/effect/routing/PWA, PWA limitation, personal reflection, sources and AI disclosure. Submit public repository URL, deployed URL and PDF on Omnivox.

The stated deadline was Dec 24, 2026 at 23:59; contact your teacher about late submission.
