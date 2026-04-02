import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ComponentIndex } from '@/types';

interface PrevNextNavigationProps {
  previous: ComponentIndex | null;
  next: ComponentIndex | null;
  className?: string;
}

export function PrevNextNavigation({ previous, next, className }: PrevNextNavigationProps) {
  // Don't render if both are null (single component in group)
  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Component navigation"
      className={cn('flex flex-col sm:flex-row gap-4', className)}
    >
      {/* Previous Component */}
      <div
        className={cn(
          'flex-1 border border-gray-200 dark:border-gray-700 rounded-lg p-4 transition-colors',
          previous ? 'hover:bg-gray-50 dark:hover:bg-gray-800' : 'opacity-50 cursor-not-allowed'
        )}
      >
        {previous ? (
          <Link href={`/${previous.slug}`} className="block group">
            <div className="flex items-center gap-3">
              {/* Left Arrow Icon */}
              <svg
                className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300 transition-colors flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>

              {/* Content */}
              <div className="min-w-0">
                <span className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Previous
                </span>
                <span className="block text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {previous.title}
                </span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <svg
              className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <div className="min-w-0">
              <span className="block text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                Previous
              </span>
              <span className="block text-sm text-gray-400 dark:text-gray-500">
                First component
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Next Component */}
      <div
        className={cn(
          'flex-1 border border-gray-200 dark:border-gray-700 rounded-lg p-4 transition-colors',
          next ? 'hover:bg-gray-50 dark:hover:bg-gray-800' : 'opacity-50 cursor-not-allowed'
        )}
      >
        {next ? (
          <Link href={`/${next.slug}`} className="block group">
            <div className="flex items-center gap-3 justify-end text-right">
              {/* Content */}
              <div className="min-w-0">
                <span className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Next
                </span>
                <span className="block text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {next.title}
                </span>
              </div>

              {/* Right Arrow Icon */}
              <svg
                className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300 transition-colors flex-shrink-0"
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
        ) : (
          <div className="flex items-center gap-3 justify-end text-right">
            <div className="min-w-0">
              <span className="block text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                Next
              </span>
              <span className="block text-sm text-gray-400 dark:text-gray-500">Last component</span>
            </div>
            <svg
              className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </nav>
  );
}
