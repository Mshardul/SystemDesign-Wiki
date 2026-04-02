import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import {
  type ComponentGroup,
  DESCRIPTION_MAX_LENGTH,
  REQUIRED_FRONTMATTER_FIELDS,
  VALID_GROUPS,
} from '@/lib/constants';

// Configuration
const CONTENT_DIR = path.join(process.cwd(), 'content');

// Track errors and warnings
const errors: string[] = [];
const warnings: string[] = [];

/**
 * Read all markdown files from content directory
 * Excludes files starting with _ (draft/WIP files)
 */
function getContentFiles(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) {
    errors.push(`Content directory not found: ${CONTENT_DIR}`);
    return [];
  }

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => !file.startsWith('_')) // Skip draft files
    .map((file) => path.join(CONTENT_DIR, file));
}

/**
 * Validate frontmatter fields
 */
function validateFrontmatter(filePath: string, data: Record<string, unknown>): void {
  const fileName = path.basename(filePath);

  // Check required fields
  for (const field of REQUIRED_FRONTMATTER_FIELDS) {
    if (!data[field]) {
      errors.push(`${fileName}: Missing required frontmatter field "${field}"`);
    }
  }

  // Validate slug matches filename
  const slug = data.slug as string;
  const expectedSlug = path.basename(filePath, '.md');
  if (slug && slug !== expectedSlug) {
    errors.push(`${fileName}: Slug "${slug}" does not match filename "${expectedSlug}"`);
  }

  // Validate group is valid
  const group = data.group as string;
  if (group && !VALID_GROUPS.includes(group as ComponentGroup)) {
    errors.push(
      `${fileName}: Invalid group "${group}". Must be one of: ${VALID_GROUPS.join(', ')}`
    );
  }

  // Validate slug is kebab-case
  if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push(
      `${fileName}: Slug "${slug}" is not kebab-case (lowercase letters, numbers, hyphens only)`
    );
  }

  // Validate description length (SEO best practice)
  const description = data.description as string;
  if (description && description.length > DESCRIPTION_MAX_LENGTH) {
    warnings.push(
      `${fileName}: Description is ${description.length} chars (max ${DESCRIPTION_MAX_LENGTH} for SEO)`
    );
  }
}

/**
 * Validate internal links point to existing files
 */
function validateInternalLinks(filePath: string, content: string): void {
  const fileName = path.basename(filePath);

  // Regex to find markdown links: [text](/slug)
  const linkRegex = /\[([^\]]+)\]\(\/([^)]+)\)/g;
  const matches = [...content.matchAll(linkRegex)];

  // Get all valid slugs from content files
  const contentFiles = getContentFiles();
  const validSlugs = contentFiles.map((file) => path.basename(file, '.md'));

  for (const match of matches) {
    const linkText = match[1];
    const linkSlug = match[2];

    // Skip external links and anchors
    if (linkSlug.startsWith('http') || linkSlug.startsWith('#')) {
      continue;
    }

    // Check if linked file exists
    if (!validSlugs.includes(linkSlug)) {
      errors.push(
        `${fileName}: Internal link "[${linkText}](/${linkSlug})" points to non-existent file`
      );
    }
  }
}

/**
 * Validate prerequisites slugs exist
 */
function validatePrerequisites(filePath: string, data: Record<string, unknown>): void {
  const fileName = path.basename(filePath);
  const prerequisites = data.prerequisites as string[] | undefined;

  if (!prerequisites || prerequisites.length === 0) {
    return;
  }

  // Get all valid slugs from content files
  const contentFiles = getContentFiles();
  const validSlugs = contentFiles.map((file) => path.basename(file, '.md'));

  for (const prereq of prerequisites) {
    if (!validSlugs.includes(prereq)) {
      errors.push(`${fileName}: Prerequisite "${prereq}" does not match any existing content file`);
    }
  }
}

/**
 * Check for duplicate slugs
 */
function checkDuplicateSlugs(files: Array<{ file: string; slug: string }>): void {
  const slugMap = new Map<string, string[]>();

  for (const { file, slug } of files) {
    if (!slugMap.has(slug)) {
      slugMap.set(slug, []);
    }
    slugMap.get(slug)!.push(file);
  }

  for (const [slug, files] of slugMap.entries()) {
    if (files.length > 1) {
      errors.push(
        `Duplicate slug "${slug}" found in: ${files.map((f) => path.basename(f)).join(', ')}`
      );
    }
  }
}

/**
 * Validate Mermaid code blocks (basic syntax check)
 */
function validateMermaidBlocks(filePath: string, content: string): void {
  const fileName = path.basename(filePath);

  // Find all mermaid code blocks
  const mermaidRegex = /```mermaid\s*([\s\S]*?)```/g;
  const matches = [...content.matchAll(mermaidRegex)];

  for (const match of matches) {
    const mermaidCode = match[1].trim();

    // Basic validation: should have at least one diagram type
    const hasDiagramType =
      mermaidCode.includes('graph ') ||
      mermaidCode.includes('sequenceDiagram') ||
      mermaidCode.includes('classDiagram') ||
      mermaidCode.includes('stateDiagram') ||
      mermaidCode.includes('erDiagram') ||
      mermaidCode.includes('journey') ||
      mermaidCode.includes('gantt') ||
      mermaidCode.includes('pie') ||
      mermaidCode.includes('flowchart ');

    if (!hasDiagramType) {
      warnings.push(`${fileName}: Mermaid block may be invalid (no diagram type detected)`);
    }
  }
}

/**
 * Main validation function
 */
function validateContent(): void {
  console.log('🔍 Validating content files...\n');

  const files = getContentFiles();

  if (files.length === 0) {
    console.error('❌ No content files found in content/ directory');
    process.exit(1);
  }

  const fileData: Array<{ file: string; slug: string }> = [];

  // First pass: validate frontmatter and collect slugs
  for (const file of files) {
    try {
      const fileContent = fs.readFileSync(file, 'utf-8');
      const { data, content } = matter(fileContent);

      validateFrontmatter(file, data as Record<string, unknown>);
      validatePrerequisites(file, data as Record<string, unknown>);
      validateInternalLinks(file, content);
      validateMermaidBlocks(file, content);

      if (data.slug) {
        fileData.push({ file, slug: data.slug as string });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      errors.push(`${path.basename(file)}: Failed to parse - ${errorMessage}`);
    }
  }

  // Second pass: check for duplicate slugs
  checkDuplicateSlugs(fileData);

  // Report results
  console.log(`📁 Found ${files.length} content file(s)\n`);

  if (warnings.length > 0) {
    console.log('⚠️  Warnings:');
    warnings.forEach((warning) => console.log(`   - ${warning}`));
    console.log();
  }

  if (errors.length > 0) {
    console.error('❌ Errors:');
    errors.forEach((error) => console.error(`   - ${error}`));
    console.error();
    console.error(`💥 Validation failed with ${errors.length} error(s)`);
    process.exit(1);
  }

  console.log('✅ All content files passed validation!\n');
}

// Run validation
validateContent();
