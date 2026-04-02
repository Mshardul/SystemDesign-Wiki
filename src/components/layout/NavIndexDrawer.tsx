'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { NavGroup } from '@/types';

interface NavIndexDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navGroups: NavGroup[];
}

export function NavIndexDrawer({ isOpen, onClose, navGroups }: NavIndexDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const pathname = usePathname();

  // Initialize expanded state - expand group containing current page
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    navGroups.forEach((group) => {
      const hasCurrent = group.items.some((item) => `/${item.slug}` === pathname);
      initial[group.name] = hasCurrent;
    });
    setExpandedGroups(initial);
  }, [navGroups, pathname]);

  // Trap focus inside drawer when open
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      drawerRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        // Restore focus on cleanup
        previousActiveElement.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        tabIndex={-1}
        className={cn(
          'fixed top-0 right-0 h-full w-80 max-w-[80vw] z-50 lg:hidden',
          'bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700',
          'transform transition-transform duration-300 ease-in-out',
          'overflow-y-auto',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Component navigation"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">All Components</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close navigation"
          >
            <svg
              className="w-5 h-5 text-gray-600 dark:text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="p-4" aria-label="Component navigation">
          {navGroups.map((group) => {
            const isExpanded = expandedGroups[group.name];

            return (
              <div key={group.name} className="space-y-2 mb-4">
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
                  aria-controls={`drawer-group-${group.name}`}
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
                    id={`drawer-group-${group.name}`}
                    className="space-y-1 ml-4 border-l border-gray-200 dark:border-gray-700 pl-4"
                  >
                    {group.items.map((item) => {
                      const isActive = `/${item.slug}` === pathname;

                      return (
                        <li key={item.slug}>
                          <Link
                            href={`/${item.slug}`}
                            onClick={onClose}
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
      </aside>
    </>
  );
}
