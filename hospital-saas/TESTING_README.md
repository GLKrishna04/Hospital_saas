Role-based E2E testing with Playwright

Prerequisites:
- Node.js installed
- From project root run `npm install` to install dependencies (this will include Playwright)

Recommended install command to add Playwright browsers:

```bash
npm install
npx playwright install --with-deps
```

Run dev server in one terminal:

```bash
npm run dev
```

Run tests in another terminal:

```bash
npm run test:e2e
```

Open HTML report:

```bash
npm run test:e2e:report
```

Notes:
- Tests assume demo users with password `admin123` (as defined in `src/context/AuthContext.jsx`).
- Some public landing pages (like `/apply`) may not be implemented; those tests will skip or fail — scaffold pages to enable full coverage.
