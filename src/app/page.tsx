import Link from 'next/link';
import { getComponentsByGroup } from '@/lib/markdown';
import { getGroupDescription, getGroupIcon } from '@/lib/components';
import type { NavGroup } from '@/types';
import { VALID_GROUPS } from '@/lib/constants';

// ============================================
// Page Metadata
// ============================================

export const metadata = {
  title: 'Home',
  description:
    'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
  keywords: [
    'system design',
    'interview prep',
    'software architecture',
    'distributed systems',
    'scalability',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'System Design Wiki',
    title: 'System Design Wiki',
    description:
      'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'System Design Wiki',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'System Design Wiki',
    description:
      'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: '/',
  },
};

// ============================================
// Home Page Component
// ============================================

export default async function HomePage() {
  const navGroups = await getComponentsByGroup();
  const totalComponents = navGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            System Design Wiki
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            A modular, open-source knowledge base for senior engineers preparing for system design
            interviews.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="#components"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Browse Components
            </Link>
            <Link
              href="https://github.com/Mshardul/SystemDesign-Wiki"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View System Design Wiki on GitHub"
              className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-lg transition-colors"
            >
              View on GitHub
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {VALID_GROUPS.map((group) => {
              const groupData = navGroups.find((g) => g.name === group);
              const count = groupData?.items.length || 0;

              return (
                <div key={group} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl mb-2">{getGroupIcon(group)}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{count}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {group.split(' & ')[0]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What Is This?</h2>
          <div className="max-w-none">
            <p className="text-gray-600 dark:text-gray-300">
              This platform provides in-depth, modular content on system design components. Each
              component is covered with architecture diagrams, trade-offs, failure modes, and
              scalability considerations.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mt-4">
              Designed for <strong>senior engineers</strong> (L5/L6 equivalent), this resource
              focuses on conceptual understanding rather than vendor-specific implementations.
            </p>
          </div>
        </section>

        {/* Component Groups */}
        <section id="components" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Component Library ({totalComponents} Total)
          </h2>

          <div className="space-y-8">
            {navGroups.map((group) => (
              <ComponentGroupSection key={group.name} group={group} />
            ))}
          </div>
        </section>

        {/* Getting Started */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Getting Started</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <GettingStartedCard
              number="1"
              title="Start with P0 Components"
              description="Begin with the core components marked as P0 priority. These are fundamental to most system designs."
            />
            <GettingStartedCard
              number="2"
              title="Follow Prerequisites"
              description="Each component lists prerequisites. Follow the suggested order for best understanding."
            />
            <GettingStartedCard
              number="3"
              title="Study Trade-offs"
              description="Focus on trade-offs and failure modes. These are key interview discussion points."
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Want to Contribute?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            This is an open-source project. We welcome contributions, whether it's new components,
            improvements to existing content, or bug fixes.
          </p>
          <Link
            href="https://github.com/Mshardul/SystemDesign-Wiki/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read the contributing guide on GitHub"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Read Contributing Guide
          </Link>
        </section>
      </div>
    </div>
  );
}

// ============================================
// Sub-Components
// ============================================

interface ComponentGroupSectionProps {
  group: NavGroup;
}

function ComponentGroupSection({ group }: ComponentGroupSectionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Group Header */}
      <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getGroupIcon(group.name)}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{group.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {getGroupDescription(group.name)}
            </p>
          </div>
          <span className="ml-auto text-sm font-medium text-gray-500 dark:text-gray-400">
            {group.items.length} components
          </span>
        </div>
      </div>

      {/* Component List */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {group.items.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}`}
            className="block px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{item.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">/{item.slug}</p>
              </div>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

interface GettingStartedCardProps {
  number: string;
  title: string;
  description: string;
}

function GettingStartedCard({ number, title, description }: GettingStartedCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
        <span className="text-blue-600 dark:text-blue-400 font-bold">{number}</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </div>
  );
}
