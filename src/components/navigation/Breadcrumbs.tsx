import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/lib/components';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center space-x-2 text-sm', className)}>
      <ol className="flex items-center space-x-2 list-none p-0 m-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center">
              {/* Separator (not shown for first item) */}
              {index > 0 && (
                <svg
                  className="w-4 h-4 text-gray-400 dark:text-gray-500 mx-2"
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
              )}

              {/* Breadcrumb Item */}
              {isLast ? (
                // Current page (not clickable)
                <span className="text-gray-500 dark:text-gray-400 font-medium" aria-current="page">
                  {item.label}
                </span>
              ) : (
                // Link to other pages
                <Link
                  href={item.href}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
