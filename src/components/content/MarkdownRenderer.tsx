'use client';

import { useRef, type ComponentPropsWithoutRef } from 'react';
import ReactMarkdown from 'react-markdown';
import type { ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkSlug from 'remark-slug';
import { cn } from '@/lib/utils';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownRendererProps {
  content: string;
  slug?: string;
  className?: string;
}

interface CodeBlockProps {
  language?: string;
  children: React.ReactNode;
}

interface LinkProps {
  href?: string;
  children: React.ReactNode;
}

type MarkdownCodeProps = ComponentPropsWithoutRef<'code'> &
  ExtraProps & {
    inline?: boolean;
  };

// Extract raw code from React children (preserves newlines)
function extractCode(children: React.ReactNode): string {
  if (typeof children === 'string') {
    return children;
  }
  if (Array.isArray(children)) {
    return children.map((child) => extractCode(child)).join('');
  }
  return String(children);
}

function CodeBlock({ language, children }: CodeBlockProps) {
  const isMermaid = language === 'mermaid' || language === 'mmd';
  const code = extractCode(children);

  if (isMermaid) {
    return <MermaidDiagram code={code.trim()} className="my-6" />;
  }

  return (
    <pre className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 overflow-x-auto my-6 border border-gray-200 dark:border-gray-700">
      <code className={cn('text-sm font-mono', language ? `language-${language}` : '')}>
        {children}
      </code>
    </pre>
  );
}

function InternalLink({ href, children }: LinkProps) {
  if (!href) {
    return <>{children}</>;
  }

  if (href.startsWith('http')) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline inline-flex items-center gap-1"
      >
        {children}
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </a>
    );
  }

  return (
    <a
      href={href}
      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline"
    >
      {children}
    </a>
  );
}

export function MarkdownRenderer({ content, slug, className }: MarkdownRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className={cn('markdown-content', className)} data-slug={slug}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSlug]}
        components={{
          h1: ({ children, ...props }) => (
            <h1
              {...props}
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-8 mb-4 scroll-mt-20"
            >
              {children}
            </h1>
          ),
          h2: ({ children, id, ...props }) => (
            <h2
              {...props}
              id={id}
              className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mt-8 mb-4 scroll-mt-20"
            >
              {children}
            </h2>
          ),
          h3: ({ children, id, ...props }) => (
            <h3
              {...props}
              id={id}
              className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mt-6 mb-3 scroll-mt-20"
            >
              {children}
            </h3>
          ),
          h4: ({ children, ...props }) => (
            <h4
              {...props}
              className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mt-4 mb-2"
            >
              {children}
            </h4>
          ),
          // Always <div role="paragraph">: GFM + remark can put fenced `code` (→ <pre>) inside a
          // paragraph node; real <p> cannot contain <pre>, and child's type is the `code` renderer,
          // not CodeBlock, so we can't reliably detect that case for <p> vs <div>.
          p: ({ children, ...props }) => (
            <div
              {...props}
              role="paragraph"
              className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"
            >
              {children}
            </div>
          ),
          ul: ({ children, ...props }) => (
            <ul
              {...props}
              className="list-disc list-inside space-y-2 my-4 text-gray-700 dark:text-gray-300"
            >
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol
              {...props}
              className="list-decimal list-inside space-y-2 my-4 text-gray-700 dark:text-gray-300"
            >
              {children}
            </ol>
          ),
          li: ({ children, ...props }) => (
            <li {...props} className="pl-2">
              {children}
            </li>
          ),
          code: ({ node, inline, className, children, ...props }: MarkdownCodeProps) => {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : undefined;

            if (!inline && node?.tagName === 'code') {
              return <CodeBlock language={language}>{children}</CodeBlock>;
            }

            return (
              <code
                {...props}
                className={cn(
                  'bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono',
                  'text-gray-900 dark:text-gray-100',
                  className
                )}
              >
                {children}
              </code>
            );
          },
          blockquote: ({ children, ...props }) => (
            <blockquote
              {...props}
              className="border-l-4 border-blue-600 dark:border-blue-400 pl-4 py-2 my-6 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg"
            >
              <div className="text-gray-700 dark:text-gray-300 italic">{children}</div>
            </blockquote>
          ),
          table: ({ children, ...props }) => (
            <div className="overflow-x-auto my-6">
              <table
                {...props}
                className="min-w-full border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
              >
                {children}
              </table>
            </div>
          ),
          thead: ({ children, ...props }) => (
            <thead {...props} className="bg-gray-50 dark:bg-gray-800">
              {children}
            </thead>
          ),
          tbody: ({ children, ...props }) => (
            <tbody
              {...props}
              className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700"
            >
              {children}
            </tbody>
          ),
          tr: ({ children, ...props }) => (
            <tr {...props} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              {children}
            </tr>
          ),
          th: ({ children, ...props }) => (
            <th
              {...props}
              className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white"
            >
              {children}
            </th>
          ),
          td: ({ children, ...props }) => (
            <td {...props} className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
              {children}
            </td>
          ),
          a: ({ href, children, ...props }) => (
            <InternalLink href={href} {...props}>
              {children}
            </InternalLink>
          ),
          hr: ({ ...props }) => (
            <hr {...props} className="my-8 border-gray-200 dark:border-gray-700" />
          ),
          img: ({ src, alt, ...props }) => (
            <figure className="my-6">
              {/* Markdown allows arbitrary URLs; next/image needs known dimensions/hosts. */}
              {/* eslint-disable-next-line @next/next/no-img-element -- user-provided markdown images */}
              <img
                src={src}
                alt={alt || 'Image'}
                {...props}
                className="max-w-full h-auto rounded-lg border border-gray-200 dark:border-gray-700"
              />
              {alt && (
                <figcaption className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
                  {alt}
                </figcaption>
              )}
            </figure>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
