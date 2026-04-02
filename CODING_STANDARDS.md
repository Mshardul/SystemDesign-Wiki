# Coding Standards & Principles

## 1. TypeScript Configuration

- **Strict Mode:** Always enabled. No `any` types unless absolutely necessary
  (with justification comment).
- **Interfaces:** Use `interface` for object shapes, `type` for
  unions/intersections.
- **Props:** Always define explicit types for component props.
- **Event Handlers:** Type event handlers explicitly (e.g.,
  `React.MouseEventHandler<HTMLButtonElement>`).

```typescript
// ✅ Good
interface ButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

// ❌ Bad
const Button = (props: any) => {};
```

### Path Aliases

- Configure `tsconfig.json` to map `@/*` to `./src/*`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

- All imports should use absolute paths (e.g., @/components/Button) instead of
  relative paths.

## 2. Component Architecture

- **Functional Components:** Only use functional components with hooks.
- **File Naming:** PascalCase for components (e.g., `Sidebar.tsx`), kebab-case
  for content files (e.g., `load-balancer.md`).
- **Single Responsibility:** Each component should do one thing. Extract logic
  into custom hooks if needed.
- **Composition:** Prefer composition over inheritance. Use `children` prop for
  layout flexibility.
- **Server Components:** Default to React Server Components (RSC) in Next.js App
  Router. Use `'use client'` only when interactivity is required.

```typescript
// ✅ Good (Server Component by default)
export async function ComponentPage({ params }: { params: { slug: string } }) {
  const data = await getData(params.slug);
  return <div>{data.title}</div>;
}

// ✅ Good (Client Component when needed)
'use client';
export function InteractiveChart() { ... }
```

### When to Use 'use client'

```
Does it need...
├── Browser APIs (window, localStorage)? → YES → Client Component
├── Event Listeners (onClick, onChange)? → YES → Client Component
├── State (useState, useReducer)? → YES → Client Component
├── Effects (useEffect, useLayoutEffect)? → YES → Client Component
└── Custom Hooks using above? → YES → Client Component

If ALL answers are NO → Server Component (default)
```

## 3. Styling (Tailwind CSS)

- **Utility-First:** Use Tailwind utilities directly in JSX. Avoid custom CSS
  files unless necessary.
- **Responsive:** Mobile-first approach. Use `md:`, `lg:` prefixes for larger
  screens.
- **Dark Mode:** Use `dark:` prefix for all color utilities.
- **Magic Numbers:** Avoid arbitrary values (e.g., `w-[123px]`). Use Tailwind
  spacing scale (e.g., `w-32`).
- **Class Ordering:** Use `prettier-plugin-tailwindcss` for automatic sorting.

```typescript
// ✅ Good
<div className="flex flex-col md:flex-row gap-4 dark:bg-gray-800">

// ❌ Bad
<div className="flex flex-col md:flex-row gap-4 bg-[#1f2937]">
```

## 4. Accessibility (WCAG AA)

- **Semantic HTML:** Use `<button>`, `<a>`, `<nav>`, `<main>` appropriately.
- **Focus Management:** All interactive elements must be focusable. Visible
  focus rings required (`focus-visible`).
- **ARIA:** Use ARIA labels only when semantic HTML is insufficient.
- **Contrast:** Ensure text contrast meets 4.5:1 ratio.
- **Keyboard Nav:** Test all flows using only Tab/Enter/Space keys.

```typescript
// ✅ Good
<button className="focus:ring-2 focus:ring-blue-600">Click Me</button>

// ❌ Bad
<div onClick={handleClick}>Click Me</div>
```

### Browser Support

| Browser | Minimum Version |
| ------- | --------------- |
| Chrome  | Last 2 versions |
| Firefox | Last 2 versions |
| Safari  | Last 2 versions |
| Edge    | Last 2 versions |

### Mobile Drawers & Focus Management

- When a mobile drawer (e.g., left TOC, right nav index) opens, focus must be
  trapped inside the drawer so keyboard users cannot tab out.
- Use accessible dialog components from libraries like `@headlessui/react` or
  `radix-ui` that handle focus trapping automatically.
- Ensure the drawer can be closed via keyboard (Escape key) and that focus
  returns to the trigger button after closing.

## 5. Performance

- **Images:** Use `next/image` for all images. Specify `width` and `height`.
- **Fonts:** Use `next/font` for self-hosting. Avoid external CSS font loads.
- **Code Splitting:** Leverage Next.js automatic code splitting. Dynamic imports
  for heavy components (e.g., Mermaid).
- **Bundle Size:** Monitor bundle size. Avoid large dependencies.

```typescript
// ✅ Good (Dynamic Import for Heavy Lib)
const Mermaid = dynamic(() => import('@/components/MermaidDiagram'), {
  ssr: false,
});
```

### Mermaid Dynamic Import

- Because Mermaid is a heavy library, use `next/dynamic` to load it only on the
  client:

```typescript
import dynamic from 'next/dynamic';

const MermaidDiagram = dynamic(() => import('@/components/content/MermaidDiagram'), {
  ssr: false,
  loading: () => <div className="animate-pulse">Loading diagram...</div>,
});
```

- This prevents server‑side rendering and reduces initial bundle size.

### Performance Budget

- **Initial JavaScript bundle:** < 200 kB (gzipped) for the home page.
- Use `@next/bundle-analyzer` to visualize bundle size and identify large
  dependencies.
- If a new dependency pushes the budget, evaluate alternatives or dynamic
  import.
- Monitor using Lighthouse CI to ensure core web vitals stay green.

## 6. Testing

- **Unit Tests:** Write tests for utility functions and isolated components.
- **Testing Library:** Use `@testing-library/react` for component tests.
- **Accessibility Tests:** Include `jest-axe` for automated accessibility
  checks.
- **Coverage:** Aim for 80%+ coverage on critical paths (parsing, routing).

```typescript
// ✅ Good
it('renders heading correctly', () => {
  render(<Heading level={1}>Title</Heading>);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Title');
});
```

## 7. Git & Version Control

- **Commits:** Follow Conventional Commits (e.g.,
  `feat: add load balancer page`, `fix: resolve mobile nav bug`).
- **Branches:** Feature branches off `main` (e.g., `feat/content-setup`).
- **PRs:** Require review before merging. Link issues in PR description.
- **Main Branch:** Protected. Direct pushes disabled.

### Commit Message Examples

```bash
feat: add load-balancer component page
fix: resolve mobile drawer focus trap issue
docs: update CONTRIBUTING.md with setup steps
refactor: extract markdown parsing into separate function
test: add unit tests for frontmatter validation
chore: update dependencies to latest versions
```

## 8. Directory Organization

- **Imports:** Use absolute imports (`@/components/...`) instead of relative
  (`../../`).
- **Barrels:** Avoid barrel exports (`index.ts`) for components to prevent
  circular dependencies.
- **Types:** Keep global types in `src/types/`. Local types inside component
  files.

## 9. Content & Markdown

- **Frontmatter:** Validate frontmatter schema on build. Fail build if required
  fields missing.
- **Slugs:** Enforce kebab-case slugs. Validate against filename.
- **Links:** Use absolute paths for internal links (`/load-balancer`).

### Content Writing Guidelines

- Component pages should generally follow the recommended sections:
  - `## What Is It?`
  - `## How It Works`
  - `## Trade‑offs`
  - `## Scalability Considerations`
  - `## Failure Modes`
  - `## Related Components`
- This structure ensures consistency, but flexibility is allowed (e.g., a page
  might need extra sections).
- Before merging a new component page, run through the **Appendix D checklist**
  from the project specification.
- Use **Mermaid** diagrams for architecture visuals; avoid complex images that
  are hard to update.

### Content Validation (Pre‑build / CI)

- **Schema Validation:** Use a script (e.g., `validate-content.ts`) that reads
  all `.md` files in `content/` and:
  - Ensures each file has all required frontmatter fields.
  - Verifies that the `slug` matches the filename (e.g., `load-balancer.md` →
    slug `"load-balancer"`).
  - Checks that every internal link (e.g., `[Load Balancer](/load-balancer)`)
    points to an existing file.
  - Ensures no duplicate slugs.
  - Optionally, runs Mermaid syntax validator on code blocks with `mermaid`
    language.
- This script should run in CI (as part of `npm run build` or a separate step)
  and fail if any issues are found.

## 10. AI Assistant Guidelines

- **No Hallucinations:** Do not import libraries not listed in `package.json`.
- **Explain Changes:** When modifying code, briefly explain why.
- **Security:** Never commit API keys or secrets. Use environment variables.
- **Consistency:** Follow existing code style. Run linter before submitting.

## 11. Error Handling & Fallbacks

- **Markdown Parsing:** If a component file fails to parse (invalid frontmatter
  or corrupted YAML), the build should fail in CI. In development, log a clear
  error.
- **Missing Frontmatter Fields:** Validate required fields (`title`, `slug`,
  `group`, `description`) in a pre‑build script. If any are missing, exit with
  non‑zero code.
- **Mermaid Rendering Failures:** Catch diagram errors and display a fallback
  message (e.g., "Diagram failed to render") to avoid breaking the page.
- **Client‑side Errors:** Use React Error Boundaries to gracefully degrade when
  a client component crashes. Log errors to console (or a monitoring service)
  for debugging.
- **404 Pages:** Custom `not-found.tsx` for unknown routes; include a helpful
  message and link to home.

## 12. Security

- **No Secrets in Code:** Never commit API keys, tokens, or passwords. Use
  environment variables (`.env.local`), and add `.env.local` to `.gitignore`.
- **Sanitize Markdown:** Use `remark-rehype` with `rehype-sanitize` to strip out
  malicious HTML/JavaScript from markdown content.
- **CSP (Content Security Policy):** Configure a strict CSP header (via
  `next.config.js`) to prevent XSS.
- **Input Validation:** Any user input (e.g., search query) must be escaped
  before rendering.

### Environment Variables

- **File:** `.env.local` for local development (gitignored)
- **Prefix:** Use `NEXT_PUBLIC_` only for variables needed in browser
- **Validation:** Use `zod` or similar to validate env vars at startup
- **Example:**

```env
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- **Client‑Side Env Vars:** Environment variables that are exposed to the
  browser must be prefixed with `NEXT_PUBLIC_`. All other env vars are
  server‑only and will not be leaked.

## 13. Code Formatting & Linting

- **ESLint:** Use Next.js core web vitals configuration plus
  `eslint-plugin-jsx-a11y` for accessibility rules.
- **Prettier:** Enforce consistent formatting. Use `prettier-plugin-tailwindcss`
  to auto‑sort Tailwind classes.
- **Pre‑commit Hooks:** Install Husky and lint‑staged to run ESLint and Prettier
  on staged files before committing.
- **CI:** Run ESLint and Prettier checks in GitHub Actions; fail if any
  warnings/errors.

Example `.husky/pre-commit`:

```bash
npx lint-staged
```

Example lint-staged configuration in package.json:

```json
"lint-staged": {
  "*.{js,ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.md": ["prettier --write"]
}
```

## 14. Node.js Version

- **Required Version:** Node.js 18.17.0 or later (LTS)
- **Version Management:** Use `.nvmrc` file with version number
- **Enforcement:** Add `engines` field to `package.json`:

```json
"engines": {
  "node": ">=18.17.0"
}
```
