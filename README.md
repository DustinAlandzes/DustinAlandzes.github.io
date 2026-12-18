# dustinalandzes.github.io

My personal website. Next.js static export in `frontend/`, Tailwind CSS v4 + shadcn/ui, hosted on GitHub Pages.

Content lives in `frontend/src/app/data.ts`. Set `hidden: true` on a certification to keep it in the data but not show it.

## Develop

```bash
cd frontend
npm ci
npm run dev        # http://localhost:3000
npm test           # Jest
npm run test:e2e   # Playwright
npm run build      # static export to frontend/out
```

## Resources
- https://nextjs.org/docs
- https://tailwindcss.com/docs
- https://ui.shadcn.com/
- https://threejs.org/
