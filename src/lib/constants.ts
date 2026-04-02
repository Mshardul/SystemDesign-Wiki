/**
 * Project-wide constants.
 * Per CODING_STANDARDS.md §8: Keep global constants in src/lib/
 */

// ============================================
// Component Groups
// ============================================

export const VALID_GROUPS = [
  'Traffic & Edge',
  'Compute & Orchestration',
  'Data Storage & Caching',
  'Messaging & Coordination',
  'Observability',
] as const;

export type ComponentGroup = (typeof VALID_GROUPS)[number];

// ============================================
// Frontmatter Validation
// ============================================

export const REQUIRED_FRONTMATTER_FIELDS = ['title', 'slug', 'group', 'description'] as const;

export const DESCRIPTION_MAX_LENGTH = 160; // SEO best practice

// ============================================
// Content Directory
// ============================================

export const CONTENT_DIR = 'content';

// ============================================
// Navigation
// ============================================

export const NAVIGATION = {
  home: '/',
  groups: '/[group]',
  component: '/[slug]',
} as const;

// ============================================
// Build Configuration
// ============================================

export const BUILD_CONFIG = {
  nodeMinVersion: '18.17.0',
  nextMinVersion: '14.0.0',
} as const;
