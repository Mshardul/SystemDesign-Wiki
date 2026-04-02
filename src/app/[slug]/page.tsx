import { notFound } from 'next/navigation';
import { getComponentBySlug, getComponentsByGroup, getHeadingsFromMarkdown } from '@/lib/markdown';
import { getBreadcrumbs, getPreviousComponent, getNextComponent } from '@/lib/components';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { TableOfContents } from '@/components/content/TableOfContents';
import { NavIndex } from '@/components/layout/NavIndex';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { PrevNextNavigation } from '@/components/navigation/PrevNextNavigation';
import { Meta } from '@/components/seo/Meta';
import type { ComponentFile, Heading, NavGroup, ComponentIndex } from '@/types';

interface ComponentPageProps {
  params: {
    slug: string;
  };
}

// Generate static paths for all component slugs at build time
export async function generateStaticParams() {
  try {
    const allComponents = await getComponentsByGroup();
    const slugs = allComponents.flatMap((group) => group.items.map((item) => item.slug));
    return slugs.map((slug) => ({ slug }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

// Generate metadata for SEO (Next.js native)
export async function generateMetadata({ params }: ComponentPageProps) {
  try {
    const component = await getComponentBySlug(params.slug);

    if (!component) {
      return {
        title: 'Not Found',
        description: 'Component not found',
        robots: 'noindex, nofollow',
      };
    }

    return {
      title: `${component.frontmatter.title} - System Design Wiki`,
      description: component.frontmatter.description,
      keywords: component.frontmatter.tags?.join(', '),
      alternates: {
        canonical: `/${component.frontmatter.slug}`,
      },
      openGraph: {
        title: component.frontmatter.title,
        description: component.frontmatter.description,
        type: 'article',
        authors: ['Shardul Lingwal'],
      },
    };
  } catch (error) {
    console.error('Failed to generate metadata:', error);
    return {
      title: 'System Design Wiki',
      description: 'Component documentation',
    };
  }
}

export default async function ComponentPage({ params }: ComponentPageProps) {
  const { slug } = params;

  let component: ComponentFile | null = null;

  try {
    component = await getComponentBySlug(slug);
  } catch (error) {
    console.error(`Failed to load component ${slug}:`, error);
    notFound();
  }

  if (!component) {
    notFound();
  }

  // Parse headings for Table of Contents
  const headings: Heading[] = getHeadingsFromMarkdown(component.content);

  // Build navigation structure
  const navGroups: NavGroup[] = await getComponentsByGroup();
  const allComponents: ComponentIndex[] = navGroups.flatMap((group) =>
    group.items.map((item) => ({
      slug: item.slug,
      title: item.title,
      group: group.name,
      description: '',
    }))
  );

  // Get breadcrumbs
  const breadcrumbs = getBreadcrumbs(slug, component.frontmatter.group);

  // Get previous/next components in same group
  const groupComponents = allComponents.filter((c) => c.group === component.frontmatter.group);
  const previousComponent = getPreviousComponent(slug, groupComponents);
  const nextComponent = getNextComponent(slug, groupComponents);

  // Generate structured data for SEO (JSON-LD)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: component.frontmatter.title,
    description: component.frontmatter.description,
    keywords: component.frontmatter.tags?.join(', '),
    articleSection: component.frontmatter.group,
    url: `${siteUrl}/${component.frontmatter.slug}`,
    author: {
      '@type': 'Person',
      name: 'Shardul Lingwal',
    },
    publisher: {
      '@type': 'Organization',
      name: 'System Design Wiki',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
  };

  return (
    <>
      {/* SEO: Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* SEO: Meta Tags (via Meta component for explicit control) */}
      <Meta
        title={`${component.frontmatter.title} - System Design Wiki`}
        description={component.frontmatter.description}
        keywords={component.frontmatter.tags}
        canonical={`/${component.frontmatter.slug}`}
        ogType="article"
        author="Shardul Lingwal"
      />

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen pt-16">
        {/* Left Sidebar: Table of Contents (Desktop) */}
        <aside
          className="hidden lg:block lg:w-64 lg:flex-shrink-0 border-r border-gray-200 dark:border-gray-700"
          aria-label="Table of contents"
        >
          <div className="sticky top-16 p-4 overflow-y-auto max-h-[calc(100vh-4rem)]">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              On This Page
            </h2>
            <TableOfContents headings={headings} />
          </div>
        </aside>

        {/* Main Content Area */}
        <div
          className="flex-1 min-w-0 px-4 py-8 lg:px-8"
          role="main"
          aria-label="Component content"
        >
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <Breadcrumbs items={breadcrumbs} />
          </nav>

          {/* Page Header */}
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {component.frontmatter.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {component.frontmatter.description}
            </p>
            {component.frontmatter.tags && (
              <div className="flex flex-wrap gap-2 mt-4" aria-label="Component tags">
                {component.frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Markdown Content with Mermaid Support */}
          <article className="max-w-none" aria-label="Article content">
            <MarkdownRenderer content={component.content} slug={slug} />
          </article>

          {/* Previous/Next Navigation */}
          <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <PrevNextNavigation previous={previousComponent} next={nextComponent} />
          </footer>
        </div>

        {/* Right Sidebar: Navigation Index (Desktop) */}
        <aside
          className="hidden lg:block lg:w-64 lg:flex-shrink-0 border-l border-gray-200 dark:border-gray-700"
          aria-label="Component navigation"
        >
          <div className="sticky top-16 p-4 overflow-y-auto max-h-[calc(100vh-4rem)]">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              All Components
            </h2>
            <NavIndex navGroups={navGroups} currentSlug={slug} />
          </div>
        </aside>
      </div>
    </>
  );
}
