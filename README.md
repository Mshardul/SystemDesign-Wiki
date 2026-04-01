# System Design Interview Prep – Content Platform

## 📌 Project Specification Document

**Version:** 1.0 (MVP)  
**Last Updated:** March 28, 2026  
**Status:** Ready for Development  

---

## 🎯 Executive Summary

This project is a **self-contained, open-source content platform** for preparing for system design interviews. It focuses on building a reusable library of **generic system design components** (e.g., Load Balancer, Cache, Message Queue) that can be referenced in full system design case studies.

The platform is designed for **senior engineers** seeking in-depth conceptual understanding. Content is stored as **Markdown files** with rich formatting, diagrams (Mermaid), and cross-linking between pages. A **dynamic web application** renders the content with mobile-first design, keyboard accessibility, and intuitive navigation.

---

## 🏗️ Project Vision

### Core Principles


| Principle               | Description                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| **Modularity**          | Each component lives in its own file, making it easy to update and reuse.                     |
| **Depth Over Breadth**  | Content targets senior engineers with trade-offs, failure modes, and scalability discussions. |
| **Accessibility First** | Keyboard navigation and WCAG AA compliance from day one.                                      |
| **Mobile-First**        | Fully responsive design supporting byte-sized learning on any device.                         |
| **Open Source**         | MIT licensed, community contributions welcomed via GitHub.                                    |


### What This Is NOT

- ❌ A vendor-specific tool documentation site (tools come in Phase 2)
- ❌ A quiz or flashcard app (practice elements come later)
- ❌ A video course (text + diagrams focused)
- ❌ A closed/proprietary resource (fully open source)

---

## 🧱 Content Architecture

### Component Groups

All components are organized into 5 logical groups:


| Group                        | Description                                              | MVP Count |
| ---------------------------- | -------------------------------------------------------- | --------- |
| **Traffic & Edge**           | Handles incoming requests, routing, and edge caching.    | 5         |
| **Compute & Orchestration**  | Manages application execution and scaling.               | 4         |
| **Data Storage & Caching**   | Persistent and ephemeral data layers.                    | 6         |
| **Messaging & Coordination** | Asynchronous communication and distributed coordination. | 4         |
| **Observability**            | Monitoring, logging, and deployment strategies.          | 3         |


### MVP Component List (20 Total)

#### Traffic & Edge (5)


| Slug            | Title         | Priority |
| --------------- | ------------- | -------- |
| `load-balancer` | Load Balancer | P0       |
| `dns`           | DNS           | P0       |
| `cdn`           | CDN           | P0       |
| `api-gateway`   | API Gateway   | P1       |
| `rate-limiter`  | Rate Limiter  | P1       |


#### Compute & Orchestration (4)


| Slug                  | Title                | Priority |
| --------------------- | -------------------- | -------- |
| `application-server`  | Application Server   | P0       |
| `orchestrator`        | Orchestrator         | P1       |
| `function-serverless` | Serverless Functions | P1       |
| `auto-scaler`         | Auto Scaler          | P1       |


#### Data Storage & Caching (6)


| Slug                  | Title               | Priority |
| --------------------- | ------------------- | -------- |
| `relational-database` | Relational Database | P0       |
| `nosql-database`      | NoSQL Database      | P0       |
| `cache`               | Cache               | P0       |
| `object-storage`      | Object Storage      | P1       |
| `key-value-store`     | Key-Value Store     | P1       |
| `search-engine`       | Search Engine       | P1       |


#### Messaging & Coordination (4)


| Slug                | Title             | Priority |
| ------------------- | ----------------- | -------- |
| `message-queue`     | Message Queue     | P0       |
| `stream-processor`  | Stream Processor  | P1       |
| `consensus-service` | Consensus Service | P1       |
| `pub-sub-system`    | Pub-Sub System    | P1       |


#### Observability (3)


| Slug                  | Title                 | Priority |
| --------------------- | --------------------- | -------- |
| `monitoring-alerting` | Monitoring & Alerting | P0       |
| `distributed-tracing` | Distributed Tracing   | P1       |
| `deployment-strategy` | Deployment Strategy   | P1       |


**Note:** P0 = Must have for initial launch, P1 = Should have within MVP month

---

## 📝 Content Format Specification

### File Structure

```
project/
├── README.md
├── CONTRIBUTING.md
├── LICENSE (MIT)
├── content/                 # All markdown component files
│   ├── load-balancer.md
│   ├── dns.md
│   ├── cache.md
│   └── ...
├── assets/                  # Images, diagrams (non-Mermaid)
│   └── images/
├── src/                     # Next.js application code
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── styles/
├── tests/                   # Unit tests
├── .github/                 # GitHub templates & workflows
│   ├── workflows/
│   └── ISSUE_TEMPLATE/
└── package.json
```

### Markdown Frontmatter

Every component file **must** include YAML frontmatter:

```yaml
---
title: "Load Balancer"
slug: "load-balancer"
group: "Traffic & Edge"
description: "Distributes incoming traffic across multiple servers to improve reliability and performance."
prerequisites: []
tags: ["networking", "scalability", "availability"]
tools: []
---
```


| Field           | Type   | Required | Description                                          |
| --------------- | ------ | -------- | ---------------------------------------------------- |
| `title`         | String | Yes      | Display title of the page.                           |
| `slug`          | String | Yes      | Unique identifier (kebab-case). Must match filename. |
| `group`         | String | Yes      | One of the 5 predefined groups.                      |
| `description`   | String | Yes      | 1-2 sentence summary for listing pages.              |
| `prerequisites` | Array  | No       | List of component slugs to read first. (Logic TBD)   |
| `tags`          | Array  | No       | Keywords for future search/filtering.                |
| `tools`         | Array  | No       | Related vendor-specific tools (Phase 2).             |


### Content Guidelines

#### Recommended Sections (Flexible)

While there's no mandatory structure, the following sections are recommended for comprehensive coverage:

```markdown
## What Is It?

Brief definition and purpose.

## How It Works

Architecture explanation with diagrams.

## Trade-offs

Pros, cons, and when to use (or not use).

## Scalability Considerations

How it handles load, bottlenecks, limits.

## Failure Modes

What can go wrong and mitigation strategies.

## Related Components

Links to prerequisites and related concepts.
```

#### Content Depth

- **Target Audience:** Senior engineers (L5/L6 equivalent)
- **Word Count:** No limit – depth over brevity
- **Technical Level:** Assume distributed systems fundamentals known
- **Focus:** Trade-offs, failure modes, real-world patterns

#### Examples & Visuals


| Type              | Requirement                            | Format              |
| ----------------- | -------------------------------------- | ------------------- |
| **Diagrams**      | Required for architecture explanations | Mermaid code blocks |
| **Charts**        | Encouraged for comparisons             | Mermaid or images   |
| **Code Examples** | Not required (conceptual focus)        | N/A                 |
| **Tables**        | Encouraged for trade-offs              | Markdown tables     |


### Mermaid Diagrams

All diagrams use Mermaid syntax. Examples:

#### Flow Diagram

```mermaid
graph TD
    A[Client] --> B[Load Balancer]
    B --> C[Server 1]
    B --> D[Server 2]
    B --> E[Server 3]
```



#### Sequence Diagram

```mermaid
sequenceDiagram
    participant C as Client
    participant LB as Load Balancer
    participant S as Server
    
    C->>LB: Request
    LB->>S: Forward Request
    S-->>LB: Response
    LB-->>C: Return Response
```



#### Decision Tree

```mermaid
graph LR
    A[High Read Traffic?] -->|Yes| B[Add Cache]
    A -->|No| C[Direct DB]
    B --> D[Cache Hit?]
    D -->|Yes| E[Return Cached]
    D -->|No| F[Query DB]
```



**Diagram Requirements:**

- ✅ Light theme support
- ✅ Dark theme adaptive (auto-switch)
- ✅ Clickable/zoomable on mobile
- ✅ Accessible alt text for screen readers (Phase 2)

### Linking Convention

- Use **absolute paths** with slug: `[Load Balancer](/load-balancer)`
- All component pages live in `/content/`
- Frontend resolves `/slug` to `content/slug.md`
- Cross-group linking is encouraged

**Example:**

```markdown
For more on traffic distribution, see [Load Balancer](/load-balancer) 
and [DNS](/dns).
```

---

## 🎨 Design System

### Visual Theme: Minimal Technical

**Rationale:** Professional, accessible, content-focused, proven pattern for technical documentation.

### Color Palette


| Usage              | Light Mode           | Dark Mode            |
| ------------------ | -------------------- | -------------------- |
| **Primary**        | `#2563EB` (Blue 600) | `#3B82F6` (Blue 500) |
| **Background**     | `#FFFFFF`            | `#1F2937` (Gray 800) |
| **Surface**        | `#F9FAFB` (Gray 50)  | `#374151` (Gray 700) |
| **Text Primary**   | `#111827` (Gray 900) | `#F9FAFB` (Gray 50)  |
| **Text Secondary** | `#6B7280` (Gray 500) | `#9CA3AF` (Gray 400) |
| **Border**         | `#E5E7EB` (Gray 200) | `#4B5563` (Gray 600) |
| **Focus Ring**     | `#2563EB` (Blue 600) | `#60A5FA` (Blue 400) |


### Typography


| Element  | Font                 | Size      | Weight |
| -------- | -------------------- | --------- | ------ |
| **Body** | Inter (or system-ui) | 16px base | 400    |
| **H1**   | Inter                | 2.5rem    | 700    |
| **H2**   | Inter                | 2rem      | 600    |
| **H3**   | Inter                | 1.5rem    | 600    |
| **Code** | Fira Code            | 0.875rem  | 400    |


**Font Loading:**

- Self-host fonts for performance
- Use `font-display: swap` for perceived speed
- Fallback to system fonts if unavailable

### Spacing Scale

Based on 4px grid:


| Token | Value | Usage              |
| ----- | ----- | ------------------ |
| `xs`  | 4px   | Tight spacing      |
| `sm`  | 8px   | Component internal |
| `md`  | 16px  | Standard gap       |
| `lg`  | 24px  | Section spacing    |
| `xl`  | 32px  | Major sections     |
| `2xl` | 48px  | Page margins       |


### Focus Indicators

**Specification:**

- 2px solid ring
- Primary color (blue)
- 2px offset from element
- Applied on `:focus-visible`

**Tailwind Implementation:**

```css
focus:ring-2 focus:ring-blue-600 focus:ring-offset-2
```

**Keyboard Navigation:**

- All interactive elements must be focusable
- Visible focus indicator on all focusable elements
- Logical tab order (left-to-right, top-to-bottom)
- Skip link to main content

### Accessibility Standards


| Standard                | Requirement                               | Status  |
| ----------------------- | ----------------------------------------- | ------- |
| **Keyboard Navigation** | All features accessible via keyboard      | ✅ MVP   |
| **Focus Indicators**    | Visible focus on all interactive elements | ✅ MVP   |
| **Color Contrast**      | WCAG AA (4.5:1 normal, 3:1 large)         | ✅ MVP   |
| **Screen Reader**       | Basic semantic HTML                       | Phase 2 |
| **ARIA Labels**         | Full ARIA support                         | Phase 2 |


---

## 📱 Responsive Design

### Breakpoints


| Name  | Width  | Target        |
| ----- | ------ | ------------- |
| `sm`  | 640px  | Large phones  |
| `md`  | 768px  | Tablets       |
| `lg`  | 1024px | Small laptops |
| `xl`  | 1280px | Desktops      |
| `2xl` | 1536px | Large screens |


### Layout Behavior


| Element             | Desktop (≥1024px)   | Tablet (768-1023px) | Mobile (<768px) |
| ------------------- | ------------------- | ------------------- | --------------- |
| **Left TOC**        | Fixed sidebar       | Collapsible drawer  | Hidden (drawer) |
| **Main Content**    | Centered, max-width | Full width          | Full width      |
| **Right Nav Index** | Fixed sidebar       | Collapsible drawer  | Bottom sheet    |
| **Header**          | Full width          | Full width          | Full width      |


### Mobile-Specific Considerations


| Feature           | Implementation                               |
| ----------------- | -------------------------------------------- |
| **TOC Access**    | Hamburger menu → slide-out drawer            |
| **Nav Index**     | Bottom sheet or floating action button       |
| **Touch Targets** | Minimum 44x44px for all interactive elements |
| **Text Size**     | Minimum 16px, no zoom required               |
| **Diagrams**      | Horizontal scroll or zoom capability         |
| **Code Blocks**   | Horizontal scroll with indicator             |


---

## 🛠️ Technology Stack

### Core Framework


| Layer         | Technology                                  | Version          | Rationale                                                  |
| ------------- | ------------------------------------------- | ---------------- | ---------------------------------------------------------- |
| **Framework** | Next.js                                     | 14+ (App Router) | React experience, Vercel optimization, SSR/SSG flexibility |
| **Language**  | TypeScript                                  | 5+               | Type safety, better DX, catch errors early                 |
| **Styling**   | Tailwind CSS                                | 3+               | Mobile-first, utility-based, fast development              |
| **Markdown**  | `gray-matter` + `remark` + `react-markdown` | Latest           | Frontmatter parsing, AST processing, React rendering       |
| **Diagrams**  | Mermaid.js                                  | 10+              | Native markdown diagram support, themeable                 |
| **Testing**   | Jest + React Testing Library                | Latest           | Unit testing, component testing                            |
| **Hosting**   | Vercel                                      | N/A              | Zero-config Next.js, preview deployments, edge network     |


### Package Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "gray-matter": "^4.0.3",
    "remark": "^15.0.0",
    "remark-html": "^16.0.0",
    "react-markdown": "^9.0.0",
    "remark-gfm": "^4.0.0",
    "mermaid": "^10.0.0",
    "tailwindcss": "^3.4.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "jest": "^29.0.0",
    "@testing-library/react": "^14.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

---

## 🧩 Application Architecture

### Page Structure

```
src/app/
├── layout.tsx           # Root layout (header, footer, providers)
├── page.tsx             # Home page (component listing by group)
├── [group]/             # Group listing pages
│   └── page.tsx
├── [slug]/              # Individual component pages
│   └── page.tsx
└── api/                 # API routes (if needed)
    └── components/
        └── route.ts
```

### Component Hierarchy

```
src/components/
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Sidebar.tsx          # Left TOC
│   └── NavIndex.tsx         # Right nav index
├── content/
│   ├── MarkdownRenderer.tsx
│   ├── MermaidDiagram.tsx
│   └── TableOfContents.tsx  # Auto-generated from headings
├── navigation/
│   ├── ComponentCard.tsx
│   ├── GroupList.tsx
│   └── Breadcrumbs.tsx
└── ui/
    ├── Button.tsx
    ├── Link.tsx
    └── MobileDrawer.tsx
```

### Data Flow

```
Build Time:
1. Read all .md files from /content
2. Parse frontmatter with gray-matter
3. Generate component index (JSON)
4. Create static paths for SSG
5. Build HTML for each component page

Runtime (Client):
1. User navigates to /load-balancer
2. Next.js serves pre-built HTML
3. React hydrates for interactivity
4. Mermaid diagrams render on mount
5. TOC generated from parsed headings
```

### Left TOC (Table of Contents)

**Behavior:**

- Auto-generated from markdown headings (H2, H3)
- Fixed position on desktop
- Collapsible drawer on mobile
- Active section highlighting based on scroll position
- Smooth scroll to section on click

**Implementation:**

```typescript
// Parse headings during markdown processing
interface Heading {
  id: string;
  text: string;
  level: number; // 2 or 3
}

// Generate anchor links
<h2 id="how-it-works">How It Works</h2>
```

### Right Nav Index

**Behavior:**

- Shows ALL components, organized by group
- Collapsible groups
- Current component highlighted
- Fixed position on desktop
- Drawer/bottom sheet on mobile

**Structure:**

```
Navigation
├── Traffic & Edge
│   ├── Load Balancer
│   ├── DNS
│   ├── CDN
│   ├── API Gateway
│   └── Rate Limiter
├── Compute & Orchestration
│   ├── Application Server
│   └── ...
...
```

---

## 🧪 Testing Strategy

### Unit Tests (MVP)


| Component             | Test Coverage                              |
| --------------------- | ------------------------------------------ |
| Markdown parsing      | Frontmatter extraction, content rendering  |
| Mermaid component     | Diagram rendering, error handling          |
| TOC generation        | Heading extraction, anchor linking         |
| Navigation components | Link correctness, active state             |
| Responsive behavior   | Breakpoint rendering (via component tests) |


### Test Example

```typescript
// __tests__/parseFrontmatter.test.ts
import { parseFrontmatter } from '@/lib/markdown';

describe('parseFrontmatter', () => {
  it('extracts title, slug, group, description', () => {
    const md = `---
title: "Load Balancer"
slug: "load-balancer"
group: "Traffic & Edge"
description: "Distributes traffic."
---
Content here`;
    
    const result = parseFrontmatter(md);
    expect(result.title).toBe('Load Balancer');
    expect(result.slug).toBe('load-balancer');
  });
});
```

### CI/CD Pipeline

**GitHub Actions Workflows:**

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run build

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
```

---

## 📅 Development Timeline (1 Month MVP)

### Week 1: Foundation


| Day | Task                                            |
| --- | ----------------------------------------------- |
| 1-2 | Project setup (Next.js, TypeScript, Tailwind)   |
| 3-4 | Markdown parsing pipeline (gray-matter, remark) |
| 5   | Basic page template with frontmatter rendering  |
| 6-7 | Mermaid diagram integration                     |


### Week 2: Core Features


| Day   | Task                                               |
| ----- | -------------------------------------------------- |
| 8-9   | Left TOC (auto-generated from headings)            |
| 10-11 | Right Nav Index (all components by group)          |
| 12    | Mobile responsive layouts (drawers, bottom sheets) |
| 13-14 | Keyboard navigation & focus management             |


### Week 3: Content & Polish


| Day   | Task                                    |
| ----- | --------------------------------------- |
| 15-17 | Write first 10 component pages (P0)     |
| 18-19 | Write remaining 10 component pages (P1) |
| 20    | Dark mode implementation                |
| 21    | Accessibility audit (WCAG AA)           |


### Week 4: Testing & Launch


| Day   | Task                             |
| ----- | -------------------------------- |
| 22-23 | Unit tests for core components   |
| 24    | CI/CD pipeline setup             |
| 25    | CONTRIBUTING.md, issue templates |
| 26-27 | Bug fixes, polish                |
| 28    | Deploy to Vercel, soft launch    |


---

## 📂 Open Source Setup

### License: MIT

```
MIT License

Copyright (c) 2026 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Contribution Guidelines

**CONTRIBUTING.md should include:**

- How to set up development environment
- How to add new component pages
- Content guidelines and review process
- Code style guidelines
- PR template reference

### GitHub Templates

```
.github/
├── workflows/
│   └── ci.yml
├── ISSUE_TEMPLATE/
│   ├── bug_report.md
│   └── content_request.md
└── PULL_REQUEST_TEMPLATE.md
```

---

## 🚀 Future Phases

### Phase 2 (Post-MVP)


| Feature                 | Description                                         |
| ----------------------- | --------------------------------------------------- |
| **Search**              | Client-side search with Fuse.js or similar          |
| **Tool Pages**          | Vendor-specific implementations (Redis, Kafka, K8s) |
| **User Accounts**       | Progress tracking, bookmarks                        |
| **Screen Reader**       | Full ARIA support, semantic enhancements            |
| **Theme Options**       | User-selectable themes and fonts                    |
| **Byte-Sized Learning** | Summarized key takeaways (Logic TBD)                |


### Phase 3 (Case Studies)


| Feature                | Description                                             |
| ---------------------- | ------------------------------------------------------- |
| **Case Study Pages**   | Full system design problems (URL Shortener, Chat, etc.) |
| **Component Linking**  | Deep integration with component library                 |
| **Difficulty Ratings** | Easy/Medium/Hard classifications                        |


### Phase 4 (Advanced)


| Feature                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| **AI Interviewer**     | Mock interviews using content knowledge base      |
| **Progress Tracking**  | Learning paths based on prerequisites (Logic TBD) |
| **Community Features** | Discussions, annotations, contributions           |


---

## 📎 Appendices

### Appendix A: Component Frontmatter Template

```yaml
---
title: "Component Name"
slug: "component-slug"
group: "Group Name"
description: "One or two sentence description of this component."
prerequisites:
  - related-component-1
  - related-component-2
tags:
  - tag1
  - tag2
  - tag3
tools:
  - tool-1
  - tool-2
---

## What Is It?

Content here...

## How It Works

Content here...

## Trade-offs

Content here...

## Scalability Considerations

Content here...

## Failure Modes

Content here...

## Related Components

- [Related Component](/related-component)
```

### Appendix B: Mermaid Theme Configuration

```javascript
// mermaid config for light/dark mode
const mermaidConfig = {
  startOnLoad: false,
  theme: 'default',
  themeVariables: {
    // Light mode
    primaryColor: '#2563EB',
    primaryTextColor: '#FFFFFF',
    primaryBorderColor: '#1D4ED8',
    // Dark mode overrides applied via CSS
  },
};
```

### Appendix C: Tailwind Config Snippet

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3B82F6',
          600: '#2563EB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
```

### Appendix D: Component Writing Checklist

Before publishing a component page:

- Frontmatter complete (title, slug, group, description)
- At least one Mermaid diagram
- Trade-offs section included
- Failure modes discussed
- Related components linked
- Mobile layout tested
- Keyboard navigation tested
- Dark mode tested
- Links validated (no 404s)
- Spelling and grammar checked

---

## 📞 Contact & Governance

**Project Lead:** Shardul Lingwal  
**Repository:** [GitHub URL - TBD]  
**Deployment:** [Vercel URL - TBD]  
**License:** MIT  

**Decision Making:**

- Content decisions: Project lead + community discussion
- Technical decisions: Project lead (with community input)
- Design decisions: Project lead (accessibility non-negotiable)

---

*This document is a living specification. Updates will be made as the project evolves.*