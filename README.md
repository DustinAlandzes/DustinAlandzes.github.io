# dustinalandzes.github.io

My personal website. Next.js static export in `frontend/`, Tailwind CSS v4, hosted on GitHub Pages.

Content lives in `frontend/src/app/data.ts`.

## Develop

```bash
cd frontend
npm ci
npm run dev        # http://localhost:3000
npm test           # Jest
npm run test:e2e   # Playwright
npm run build      # static export to frontend/out
```

Jest's `glob` and `test-exclude` dependencies use temporary security overrides; revisit them when upstream supports patched versions. Native install-script approvals are pinned in `frontend/package.json` and should be reviewed when those packages change.

## Resources
- https://nextjs.org/docs
- https://tailwindcss.com/docs
- https://threejs.org/
