'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { Heading } from '@/types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  headings: Heading[];
  currentSlug?: string;
}

export function Sidebar({ isOpen, onClose, headings, currentSlug: _currentSlug }: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Trap focus inside sidebar when open
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      sidebarRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    } else {
      previousActiveElement.current?.focus();
    }
  }, [isOpen, onClose]);

  // Prevent body scroll when sidebar is open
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
      if (isOpen && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Smooth scroll to section
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
      onClose();
    }
  };

  if (headings.length === 0) {
    return null;
  }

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

      {/* Sidebar Drawer */}
      <aside
        ref={sidebarRef}
        tabIndex={-1}
        className={cn(
          'fixed top-0 left-0 h-full w-80 max-w-[80vw] z-50 lg:hidden',
          'bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700',
          'transform transition-transform duration-300 ease-in-out',
          'overflow-y-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Table of contents navigation"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">On This Page</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close table of contents"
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

        {/* Table of Contents */}
        <nav className="p-4" aria-label="Table of contents">
          <ul className="space-y-2 list-none p-0 m-0">
            {headings.map((heading) => {
              const isH3 = heading.level === 3;

              return (
                <li key={heading.id} className={cn('transition-colors', isH3 ? 'ml-4' : '')}>
                  <a
                    href={`#${heading.id}`}
                    onClick={(e) => handleScrollTo(e, heading.id)}
                    className={cn(
                      'block text-sm py-2 px-3 rounded-lg',
                      'hover:bg-gray-100 dark:hover:bg-gray-800',
                      'hover:text-blue-600 dark:hover:text-blue-400',
                      isH3 ? 'text-gray-600 dark:text-gray-400' : 'text-gray-900 dark:text-white'
                    )}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
