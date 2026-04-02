/**
 * Component registry and helper functions.
 * Per CODING_STANDARDS.md §8: Keep component utilities in src/lib/
 */

import type { ComponentIndex, ComponentGroup, NavGroup } from '@/types';
import { VALID_GROUPS } from './constants';

// ============================================
// Component Navigation Helpers
// ============================================

/**
 * Get the navigation path for a component group
 */
export function getGroupPath(group: ComponentGroup): string {
  // Convert group name to URL-safe slug
  const slug = group.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-');
  return `/${slug}`;
}

/**
 * Get the navigation path for a component
 */
export function getComponentPath(slug: string): string {
  return `/${slug}`;
}

/**
 * Get the previous component in the same group
 */
export function getPreviousComponent(
  currentSlug: string,
  components: ComponentIndex[]
): ComponentIndex | null {
  const currentIndex = components.findIndex((c) => c.slug === currentSlug);

  if (currentIndex <= 0) {
    return null;
  }

  return components[currentIndex - 1] || null;
}

/**
 * Get the next component in the same group
 */
export function getNextComponent(
  currentSlug: string,
  components: ComponentIndex[]
): ComponentIndex | null {
  const currentIndex = components.findIndex((c) => c.slug === currentSlug);

  if (currentIndex === -1 || currentIndex >= components.length - 1) {
    return null;
  }

  return components[currentIndex + 1] || null;
}

/**
 * Get all components in a specific group
 */
export function getComponentsByGroup(
  components: ComponentIndex[],
  group: ComponentGroup
): ComponentIndex[] {
  return components.filter((c) => c.group === group);
}

/**
 * Get component by slug
 */
export function getComponentBySlug(
  slug: string,
  components: ComponentIndex[]
): ComponentIndex | null {
  return components.find((c) => c.slug === slug) || null;
}

// ============================================
// Navigation Structure Helpers
// ============================================

/**
 * Build navigation groups for sidebar
 */
export function buildNavGroups(components: ComponentIndex[]): NavGroup[] {
  return VALID_GROUPS.map((groupName) => ({
    name: groupName,
    items: components
      .filter((c) => c.group === groupName)
      .map((c) => ({
        slug: c.slug,
        title: c.title,
      })),
    isExpanded: false,
  }));
}

/**
 * Find the active group based on current component
 */
export function getActiveGroup(
  currentSlug: string,
  components: ComponentIndex[]
): ComponentGroup | null {
  const component = getComponentBySlug(currentSlug, components);
  return component ? component.group : null;
}

/**
 * Check if a navigation item is active
 */
export function isNavItemActive(itemSlug: string, currentSlug: string): boolean {
  return itemSlug === currentSlug;
}

// ============================================
// Breadcrumb Helpers
// ============================================

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent?: boolean;
}

/**
 * Generate breadcrumbs for a component page
 */
export function getBreadcrumbs(
  componentSlug: string,
  componentGroup: ComponentGroup
): BreadcrumbItem[] {
  return [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: componentGroup,
      href: getGroupPath(componentGroup),
    },
    {
      label: componentSlug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' '),
      href: getComponentPath(componentSlug),
      isCurrent: true,
    },
  ];
}

/**
 * Generate breadcrumbs for a group page
 */
export function getGroupBreadcrumbs(group: ComponentGroup): BreadcrumbItem[] {
  return [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: group,
      href: getGroupPath(group),
      isCurrent: true,
    },
  ];
}

// ============================================
// Component Metadata Helpers
// ============================================

/**
 * Get related components based on tags
 */
export function getRelatedComponents(
  currentSlug: string,
  currentTags: string[],
  components: ComponentIndex[],
  limit: number = 3
): ComponentIndex[] {
  return components
    .filter((c) => c.slug !== currentSlug)
    .filter((c) => c.tags?.some((tag) => currentTags.includes(tag)))
    .slice(0, limit);
}

/**
 * Get prerequisite components
 */
export function getPrerequisiteComponents(
  prerequisites: string[],
  components: ComponentIndex[]
): ComponentIndex[] {
  return components.filter((c) => prerequisites.includes(c.slug));
}

// ============================================
// Search Helpers (Phase 2)
// ============================================

/**
 * Search components by title, description, or tags
 * Basic implementation - Phase 2 will add Fuse.js
 */
export function searchComponents(query: string, components: ComponentIndex[]): ComponentIndex[] {
  const normalizedQuery = query.toLowerCase().trim();

  if (!normalizedQuery) {
    return [];
  }

  return components.filter(
    (c) =>
      c.title.toLowerCase().includes(normalizedQuery) ||
      c.description.toLowerCase().includes(normalizedQuery) ||
      c.tags?.some((tag) => tag.toLowerCase().includes(normalizedQuery))
  );
}

/**
 * Get search suggestions (popular/recent components)
 */
export function getSearchSuggestions(
  components: ComponentIndex[],
  limit: number = 5
): ComponentIndex[] {
  // For MVP, return first N components
  // Phase 2: Implement based on analytics/popularity
  return components.slice(0, limit);
}

// ============================================
// Group Metadata Helpers
// ============================================

/**
 * Get group description for listing pages
 */
export function getGroupDescription(group: ComponentGroup): string {
  const descriptions: Record<ComponentGroup, string> = {
    'Traffic & Edge': 'Handles incoming requests, routing, and edge caching.',
    'Compute & Orchestration': 'Manages application execution and scaling.',
    'Data Storage & Caching': 'Persistent and ephemeral data layers.',
    'Messaging & Coordination': 'Asynchronous communication and distributed coordination.',
    Observability: 'Monitoring, logging, and deployment strategies.',
  };

  return descriptions[group] || '';
}

/**
 * Get group icon/emoji for visual identification
 */
export function getGroupIcon(group: ComponentGroup): string {
  const icons: Record<ComponentGroup, string> = {
    'Traffic & Edge': '🌐',
    'Compute & Orchestration': '⚙️',
    'Data Storage & Caching': '💾',
    'Messaging & Coordination': '📨',
    Observability: '📊',
  };

  return icons[group] || '📄';
}

// ============================================
// Pagination Helpers
// ============================================

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
  previousPath: string | null;
  nextPath: string | null;
}

/**
 * Calculate pagination for group listing pages
 */
export function getPaginationInfo(
  currentPage: number,
  totalPages: number,
  basePath: string
): PaginationInfo {
  return {
    currentPage,
    totalPages,
    hasPrevious: currentPage > 1,
    hasNext: currentPage < totalPages,
    previousPath: currentPage > 1 ? `${basePath}?page=${currentPage - 1}` : null,
    nextPath: currentPage < totalPages ? `${basePath}?page=${currentPage + 1}` : null,
  };
}
