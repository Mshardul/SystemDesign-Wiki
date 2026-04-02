'use client';

import { useLayoutEffect, useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Heading } from '@/types';

interface TableOfContentsProps {
  headings: Heading[];
  className?: string;
  contentRef?: React.RefObject<HTMLElement>;
}

export function TableOfContents({
  headings,
  className,
  contentRef: _contentRef,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  // Handle initial hash on mount (for direct links like /page#section)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash.replace('#', '');
    if (hash && headings.some((h) => h.id === hash)) {
      setActiveId(hash);
      const element = document.getElementById(hash);
      if (element) {
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [headings]);

  // Track which heading is currently in viewport
  useLayoutEffect(() => {
    if (headings.length === 0) return;

    // Wait for DOM to be fully rendered
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-10% 0% -70% 0%', // Trigger when heading is in top 10% of viewport
          threshold: [0, 0.1, 0.5, 1], // Multiple thresholds for precision
        }
      );

      // Observe all heading elements
      headings.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) {
          observer.observe(element);
        }
      });

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timeout);
  }, [headings]);

  // Handle smooth scroll on click
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Update URL hash without jumping
      window.history.pushState(null, '', `#${id}`);
    }
  };

  // Don't render if no headings
  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Table of contents" className={cn('space-y-2', className)}>
      <ul className="space-y-2 list-none p-0 m-0">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          const isH3 = heading.level === 3;

          return (
            <li
              key={heading.id}
              className={cn(
                'transition-colors',
                isH3 ? 'ml-4' : '' // Indent H3 items
              )}
            >
              <Link
                href={`#${heading.id}`}
                onClick={(e) => handleScrollTo(e, heading.id)}
                className={cn(
                  'block text-sm py-1 border-l-2 transition-all',
                  'hover:text-blue-600 dark:hover:text-blue-400',
                  isH3 ? 'text-gray-600 dark:text-gray-400' : 'text-gray-900 dark:text-white',
                  isActive
                    ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-medium'
                    : 'border-transparent'
                )}
                aria-current={isActive ? 'location' : undefined}
              >
                {heading.text}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
