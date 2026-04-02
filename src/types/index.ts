/**
 * Global TypeScript type definitions for the project.
 * Per CODING_STANDARDS.md §8: Keep global types in src/types/
 */

// ============================================
// Frontmatter Types
// ============================================

export interface ComponentFrontmatter {
  title: string;
  slug: string;
  group: ComponentGroup;
  description: string;
  prerequisites?: string[];
  tags?: string[];
  tools?: string[];
}

export type ComponentGroup =
  | 'Traffic & Edge'
  | 'Compute & Orchestration'
  | 'Data Storage & Caching'
  | 'Messaging & Coordination'
  | 'Observability';

// ============================================
// Component Content Types
// ============================================

export interface ComponentFile {
  frontmatter: ComponentFrontmatter;
  content: string;
  filePath: string;
}

export interface ComponentIndex {
  slug: string;
  title: string;
  group: ComponentGroup;
  description: string;
}

// ============================================
// Navigation Types
// ============================================

export interface NavItem {
  slug: string;
  title: string;
  isActive?: boolean;
}

export interface NavGroup {
  name: ComponentGroup;
  items: NavItem[];
  isExpanded?: boolean;
}

// ============================================
// Table of Contents Types
// ============================================

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface TableOfContents {
  headings: Heading[];
}

// ============================================
// Mermaid Diagram Types
// ============================================

export interface MermaidDiagramProps {
  code: string;
  className?: string;
}

export interface MermaidConfig {
  startOnLoad: boolean;
  theme: 'default' | 'dark' | 'forest' | 'neutral';
  themeVariables?: {
    primaryColor?: string;
    primaryTextColor?: string;
    primaryBorderColor?: string;
  };
}

// ============================================
// Component Props Types
// ============================================

export interface ButtonProps {
  label: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface CardProps {
  title: string;
  description: string;
  href: string;
  group?: ComponentGroup;
  className?: string;
}

export interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  isActive?: boolean;
}

// ============================================
// Layout Types
// ============================================

export interface LayoutProps {
  children: React.ReactNode;
}

export interface HeaderProps {
  onMenuToggle?: () => void;
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navGroups: NavGroup[];
}

export interface FooterProps {
  className?: string;
}

// ============================================
// Utility Types
// ============================================

export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
  }[Keys];

// ============================================
// Environment Variables Types
// ============================================

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_SITE_URL: string;
      NEXT_PUBLIC_SITE_NAME: string;
      NEXT_PUBLIC_CONTENT_DIR: string;
    }
  }
}

export {};
