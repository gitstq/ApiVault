# Contributing to ApiVault

Thanks for taking the time to contribute! 🎉

## Ways to contribute

- **Add a new API** — the fastest way to help. Open `js/data.js` and follow the format below.
- **Fix inaccurate metadata** — API details drift over time; corrections are very welcome.
- **Improve the UI/UX** — polish in `index.html`, `css/style.css` and `js/app.js`.
- **Write documentation** — README, usage guides, translations.

## Adding or editing an API entry

Each entry in `js/data.js` must contain **all** of these fields:

```js
{
  id: "kebab-case-unique-id",        // unique, lowercase, hyphenated
  name: "API Name",
  description: "One or two sentences describing what it does.",
  category: "Category",              // must match an existing category, or add a new one
  auth: "No",                        // "No" | "apiKey" | "OAuth" | "User-Agent" | "X-Mashape-Key"
  https: true,                       // boolean
  cors: "unknown",                   // "yes" | "no" | "unknown"
  baseUrl: "https://api.example.com",
  docs: "https://docs.example.com",
  sample: "curl https://api.example.com/endpoint"
}
```

Guidelines:

- Only include **real, publicly documented** APIs. Do not invent endpoints.
- Keep entries grouped by category and roughly alphabetical.
- If you add a new category, add it to the `CATEGORIES` array in `js/app.js` as well (it is auto-derived, so this is usually automatic).

## Verifying your changes

```bash
npm run validate   # validates id uniqueness, required fields, auth/CORS values, https type
npm test           # same as above
npm run build      # validate + produce dist/
```

The validation must pass before a Pull Request can be merged.

## Commit convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: add Petfinder API entry`
- `fix: correct CORS value for FooBar API`
- `docs: update quick-start section`
- `style: refine card hover state`

## Pull request process

1. Fork the repository and create a feature branch.
2. Make your changes and run `npm run validate`.
3. Open a Pull Request with a clear title and description.
4. Keep PRs focused — one logical change per PR is preferred.

## Code of conduct

Be kind and constructive. All interactions in this project are expected to be respectful and inclusive.

---

ApiVault is an independent, community-driven project and is not affiliated with any of the APIs listed in its directory.
