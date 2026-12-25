# FileSure company search

Search 600 fictional Indian companies by current name, previous name or CIN. Runs entirely in the browser.

## Features
Typo-tolerant search, state and status filters, match highlighting, filtered or full CSV download, responsive layout.

## Run
Needs Node.js 20 or newer.

    npm install
    npm test
    npm run dev      # http://localhost:5173
    npm run build

## Technologies
React (UI), Vite (build), Tailwind CSS (styling), Fuse.js (fuzzy matching), Lucide (icons).

## Structure
    public/companies.csv   data
    src/lib/csv.js         read, validate, export
    src/lib/search.js      matching and ranking
    src/components/        UI pieces
    src/App.jsx            state and data flow
    test.mjs               logic tests

## How search works
1. Text is lowercased; punctuation and extra spaces are removed; Pvt/Ltd are expanded.
2. Ranking: exact, starts with, contains, all words, then fuzzy.
3. Fuse.js compares word by word, so every typed word (except Private/Limited) must match.
4. CINs match exactly or partially (4+ characters), never fuzzily.

## Filters and export
App.jsx searches first, then applies state and status. The same list is shown and exported.

## Deploy on Vercel (free)
Push to a public GitHub repository, then on vercel.com choose Add New > Project, import it, keep the Vite preset and click Deploy.

## AI chats
Put your unedited Markdown chat exports in `ai-chats/`.
