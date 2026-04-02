'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { NavGroup } from '@/types';

interface NavIndexProps {
  navGroups: NavGroup[];
  currentSlug: string;
  className?: string;
}

export function NavIndex({ navGroups, currentSlug, className }: NavIndexProps) {
  // Initialize expanded state - expand group containing current page
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    navGroups.forEach((group) => {
      // Expand the group that contains current page
      const hasCurrent = group.items.some((item) => item.slug === currentSlug);
      initial[group.name] = hasCurrent;
    });
    return initial;
  });

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  };

  return (
    <nav aria-label="Component navigation" className={cn('space-y-4', className)}>
      {navGroups.map((group) => {
        const isExpanded = expandedGroups[group.name];

        return (
          <div key={group.name} className="space-y-2">
            {/* Group Header */}
            <button
              type="button"
              onClick={() => toggleGroup(group.name)}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2 rounded-lg',
                'text-left font-medium transition-colors',
                'hover:bg-gray-100 dark:hover:bg-gray-800',
                'text-gray-900 dark:text-white'
              )}
              aria-expanded={isExpanded}
              aria-controls={`group-${group.name}`}
              title={isExpanded ? 'Collapse section' : 'Expand section'}
            >
              <span className="text-sm">{group.name}</span>
              <svg
                className={cn('w-4 h-4 transition-transform', isExpanded ? 'rotate-180' : '')}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Group Items */}
            {isExpanded && (
              <ul
                id={`group-${group.name}`}
                className="space-y-1 ml-4 border-l border-gray-200 dark:border-gray-700 pl-4"
              >
                {group.items.map((item) => {
                  const isActive = item.slug === currentSlug;

                  return (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className={cn(
                          'block px-3 py-1.5 rounded text-sm transition-colors',
                          'hover:text-blue-600 dark:hover:text-blue-400',
                          isActive
                            ? 'text-blue-600 dark:text-blue-400 font-medium bg-blue-50 dark:bg-blue-900/20'
                            : 'text-gray-600 dark:text-gray-400'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}
