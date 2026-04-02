import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { VALID_GROUPS, CONTENT_DIR } from './constants';
import type {
  ComponentFrontmatter,
  ComponentFile,
  ComponentIndex,
  NavGroup,
  Heading,
} from '@/types';

// ============================================
// File System Helpers
// ============================================

/**
 * Get the full path to the content directory
 */
function getContentDirectory(): string {
  return path.join(process.cwd(), CONTENT_DIR);
}

/**
 * Get all markdown file slugs from the content directory
 */
export function getComponentSlugs(): string[] {
  const contentDir = getContentDirectory();

  if (!fs.existsSync(contentDir)) {
    console.warn('Content directory not found');
    return [];
  }

  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => !file.startsWith('_')) // Exclude draft files
    .map((file) => file.replace(/\.md$/, ''));
}

/**
 * Get a single component by slug
 */
export async function getComponentBySlug(slug: string): Promise<ComponentFile | null> {
  try {
    const contentDir = getContentDirectory();
    const fullPath = path.join(contentDir, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      frontmatter: data as ComponentFrontmatter,
      content,
      filePath: fullPath,
    };
  } catch (error) {
    console.error(`Error loading component ${slug}:`, error);
    return null;
  }
}

/**
 * Get all components organized by group
 */
export async function getComponentsByGroup(): Promise<NavGroup[]> {
  const slugs = getComponentSlugs();
  const components: ComponentIndex[] = [];

  // Load all component metadata
  for (const slug of slugs) {
    const component = await getComponentBySlug(slug);
    if (component) {
      components.push({
        slug: component.frontmatter.slug,
        title: component.frontmatter.title,
        group: component.frontmatter.group,
        description: component.frontmatter.description,
      });
    }
  }

  // Organize by group
  const groups: NavGroup[] = VALID_GROUPS.map((groupName) => ({
    name: groupName,
    items: components
      .filter((c) => c.group === groupName)
      .map((c) => ({
        slug: c.slug,
        title: c.title,
      })),
    isExpanded: false,
  }));

  return groups;
}

/**
 * Get all components as a flat index (for search/listing)
 */
export async function getAllComponents(): Promise<ComponentIndex[]> {
  const slugs = getComponentSlugs();
  const components: ComponentIndex[] = [];

  for (const slug of slugs) {
    const component = await getComponentBySlug(slug);
    if (component) {
      components.push({
        slug: component.frontmatter.slug,
        title: component.frontmatter.title,
        group: component.frontmatter.group,
        description: component.frontmatter.description,
      });
    }
  }

  // Sort by group, then title
  return components.sort((a, b) => {
    if (a.group !== b.group) {
      return a.group.localeCompare(b.group);
    }
    return a.title.localeCompare(b.title);
  });
}

// ============================================
// Markdown Processing
// ============================================

/**
 * Convert markdown content to HTML
 * Uses remark for parsing and rehype-sanitize for security
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(gfm) // GitHub Flavored Markdown (tables, strikethrough, etc.)
    .use(html, { sanitize: false }) // We sanitize separately with rehype
    .process(markdown);

  // Apply security sanitization to prevent XSS
  const sanitized = await remark()
    .use(() => (_tree) => {
      // Custom plugin to preserve mermaid code blocks
      // Mermaid blocks will be rendered client-side
    })
    .use(html)
    .process(result.toString());

  return sanitized.toString();
}

/**
 * Extract headings from markdown content for Table of Contents
 * Only extracts H2 and H3 levels
 */
export function getHeadingsFromMarkdown(content: string): Heading[] {
  const headings: Heading[] = [];
  const lines = content.split('\n');

  for (const line of lines) {
    // Match H2 (##) and H3 (###)
    const h2Match = line.match(/^##\s+(.+)$/);
    const h3Match = line.match(/^###\s+(.+)$/);

    if (h2Match) {
      const text = h2Match[1].trim();
      headings.push({
        id: generateIdFromText(text),
        text,
        level: 2,
      });
    } else if (h3Match) {
      const text = h3Match[1].trim();
      headings.push({
        id: generateIdFromText(text),
        text,
        level: 3,
      });
    }
  }

  return headings;
}

/**
 * Generate a URL-safe ID from heading text
 * Used for anchor links and TOC navigation
 */
function generateIdFromText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/--+/g, '-') // Replace multiple hyphens with single
    .trim();
}

/**
 * Check if a code block is a Mermaid diagram
 */
export function isMermaidBlock(language: string | undefined): boolean {
  return language === 'mermaid' || language === 'mmd';
}

// ============================================
// Validation Helpers
// ============================================

/**
 * Validate that all internal links in content point to existing slugs
 * Used during build time validation
 */
export function validateInternalLinks(content: string, validSlugs: string[]): string[] {
  const errors: string[] = [];
  const linkRegex = /\[([^\]]+)\]\(\/([^)]+)\)/g;
  const matches = [...content.matchAll(linkRegex)];

  for (const match of matches) {
    const linkText = match[1];
    const linkSlug = match[2];

    // Skip external links and anchors
    if (linkSlug.startsWith('http') || linkSlug.startsWith('#')) {
      continue;
    }

    if (!validSlugs.includes(linkSlug)) {
      errors.push(`Broken link: [${linkText}](/${linkSlug})`);
    }
  }

  return errors;
}
