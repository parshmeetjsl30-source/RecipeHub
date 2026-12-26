# RecipeHub
A mobile-first recipe explorer using React, Vite, Material UI, React Router and TheMealDB.

## Run locally
Install Node.js 20 or 22, then run `npm install` and `npm run dev`. Open the URL printed by Vite.

## Production and deployment
Run `npm run build` then `npm run preview` to test the production PWA. Push your own repository to GitHub and import it into Netlify. Build command: `npm run build`; publish directory: `dist`. Hash routing avoids server-side route rewrites.

Live URL: add after deployment.
Screenshot: capture at 390 px and add here after testing.

## Features
Search, category filter, recipe details, saved favourites, dark mode and offline status. Favourites and theme persist locally. The service worker caches the application shell, not live API data.

## API and sources
TheMealDB: https://www.themealdb.com/api.php — search.php?s= and lookup.php?i=.
React: https://react.dev/ ; MUI: https://mui.com/ ; Vite: https://vite.dev/ ; React Router: https://reactrouter.com/ .
AI disclosure: ChatGPT generated the initial source code, icons and documentation. Review and understand the code, disclose this assistance accurately, and confirm permitted use with the instructor before submission.
