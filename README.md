# System Design Wiki

> A modular, open-source knowledge base for senior engineers preparing for
> system design interviews.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CI](https://github.com/your-username/system-design-wiki/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/system-design-wiki/actions/workflows/ci.yml)

## 🎯 About

This platform provides in-depth, modular content on system design components
(e.g., Load Balancers, Caches, Message Queues). Designed for **senior
engineers**, it focuses on trade-offs, failure modes, and scalability rather
than just definitions.

- 📚 **20+ Core Components** (MVP)
- ♿ **Accessible** (WCAG AA compliant)
- 📱 **Mobile-First** (Responsive design)
- 🤝 **Open Source** (Community contributions welcome)

### Core Principles

| Principle               | Description                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| **Modularity**          | Each component lives in its own file, making it easy to update and reuse.                     |
| **Depth Over Breadth**  | Content targets senior engineers with trade-offs, failure modes, and scalability discussions. |
| **Accessibility First** | Keyboard navigation and WCAG AA compliance from day one.                                      |
| **Mobile-First**        | Fully responsive design supporting byte-sized learning on any device.                         |
| **Open Source**         | MIT licensed, community contributions welcomed via GitHub.                                    |

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/system-design-wiki.git
cd system-design-wiki
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

## 📂 Project Structure

```
├── .github/                 # CI/CD workflows, issue templates
├── .husky/                  # Pre-commit hooks
├── content/                 # Markdown component files
├── scripts/                 # Validation scripts
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/          # React components
│   ├── lib/                 # Utilities (markdown parsing, etc.)
│   └── types/               # TypeScript definitions
├── tests/                   # Unit tests
└── public/                  # Static assets
```

## 📚 Documentation

| Document                                      | Description                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------ |
| **[Specification](./SPECIFICATION.md)**       | Detailed technical blueprint, design system, architecture, and component list. |
| **[Coding Standards](./CODING_STANDARDS.md)** | TypeScript, accessibility, security, and code quality guidelines.              |
| **[Contributing](./CONTRIBUTING.md)**         | How to add components, submit PRs, and report issues.                          |

## 🧱 Content Architecture

Components are organized into 5 logical groups:

| Group                        | Description                                              | Count |
| ---------------------------- | -------------------------------------------------------- | ----- |
| **Traffic & Edge**           | Handles incoming requests, routing, and edge caching.    | 5     |
| **Compute & Orchestration**  | Manages application execution and scaling.               | 4     |
| **Data Storage & Caching**   | Persistent and ephemeral data layers.                    | 6     |
| **Messaging & Coordination** | Asynchronous communication and distributed coordination. | 4     |
| **Observability**            | Monitoring, logging, and deployment strategies.          | 3     |

_See [SPECIFICATION.md](./SPECIFICATION.md) for the full component list and
priorities._

## 🛠️ Technology Stack

| Layer         | Technology                   | Purpose                      |
| ------------- | ---------------------------- | ---------------------------- |
| **Framework** | Next.js 14+ (App Router)     | React framework with SSR/SSG |
| **Language**  | TypeScript 5+                | Type safety and better DX    |
| **Styling**   | Tailwind CSS 3+              | Mobile-first utility classes |
| **Content**   | Markdown + Mermaid           | Rich text and diagrams       |
| **Testing**   | Jest + React Testing Library | Unit and component tests     |
| **Hosting**   | Vercel                       | Zero-config deployment       |

## 🗺️ Roadmap

| Phase       | Focus                                        | Status         |
| ----------- | -------------------------------------------- | -------------- |
| **MVP**     | 20 Core Components, Basic Nav, Accessibility | 🟢 In Progress |
| **Phase 2** | Search, Tool Pages, User Accounts            | ⚪ Planned     |
| **Phase 3** | Case Studies (URL Shortener, Chat, etc.)     | ⚪ Planned     |
| **Phase 4** | AI Interviewer, Progress Tracking            | ⚪ Future      |

## 🤝 Contributing

We welcome contributions! Please read our
[Contributing Guide](./CONTRIBUTING.md) to get started.

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

### Content Contributions

When adding new components:

- Follow the [Coding Standards](./CODING_STANDARDS.md)
- Include Mermaid diagrams for architecture
- Cover trade-offs and failure modes
- Run `npm run validate-content` before submitting

## 📄 License

Distributed under the MIT License. See [LICENSE](./LICENSE) for more
information.

## 📞 Contact

- **Project Lead:** Shardul Lingwal
- **Repository:** [GitHub URL]
- **Deployment:** [Vercel URL]

---

_Built with Next.js, TypeScript, and Tailwind CSS._
