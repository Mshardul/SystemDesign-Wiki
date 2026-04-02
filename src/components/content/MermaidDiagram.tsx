'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { Mermaid } from 'mermaid';
import { cn } from '@/lib/utils';

interface MermaidDiagramProps {
  code: string;
  className?: string;
}

// Module-level flag to track Mermaid initialization
let mermaidInstance: Mermaid | null = null;

// Counter for generating unique IDs (assigned once per component mount)
let diagramCounter = 0;

export function MermaidDiagram({ code, className }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const diagramIdRef = useRef<string | null>(null);
  if (diagramIdRef.current === null) {
    diagramIdRef.current = `mermaid-${++diagramCounter}`;
  }
  const diagramId = diagramIdRef.current;

  const [isRendered, setIsRendered] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Track dark mode for theme switching
  useLayoutEffect(() => {
    const checkDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };

    checkDarkMode();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkDarkMode();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // Render Mermaid diagram
  useLayoutEffect(() => {
    let mounted = true;
    const hostForCleanup = containerRef.current;

    const renderDiagram = async () => {
      if (!containerRef.current || !code) return;

      try {
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;

        // Initialize once per module load
        if (!mermaidInstance) {
          mermaid.initialize({
            startOnLoad: false,
            theme: isDarkMode ? 'dark' : 'default',
            securityLevel: 'antiscript',
            themeVariables: {
              primaryColor: isDarkMode ? '#3B82F6' : '#2563EB',
              primaryTextColor: isDarkMode ? '#F9FAFB' : '#FFFFFF',
              primaryBorderColor: isDarkMode ? '#60A5FA' : '#1D4ED8',
              lineColor: isDarkMode ? '#9CA3AF' : '#6B7280',
              secondaryColor: isDarkMode ? '#374151' : '#F9FAFB',
              tertiaryColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            },
          });
          mermaidInstance = mermaid;
        }

        // Render the diagram with CSS-safe ID
        const { svg } = await mermaidInstance.render(diagramId, code);

        if (mounted && containerRef.current) {
          containerRef.current.innerHTML = svg;
          setIsRendered(true);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          console.error('Mermaid render error:', err);
          setError(err instanceof Error ? err.message : 'Failed to render diagram');
        }
      }
    };

    renderDiagram();
    return () => {
      mounted = false;
      if (hostForCleanup) {
        hostForCleanup.innerHTML = '';
      }
    };
  }, [code, isDarkMode, diagramId]);

  const shellClass = cn(
    'mermaid',
    'bg-gray-50 dark:bg-gray-800',
    'rounded-lg border border-gray-200 dark:border-gray-700',
    'p-6 my-6 overflow-x-auto',
    'flex justify-center items-center',
    'min-h-[200px]',
    'relative',
    className
  );

  return (
    <div className={shellClass} aria-label="Architecture diagram" data-mermaid="true">
      {/* Host node must stay empty in React — innerHTML is owned by Mermaid */}
      <div
        ref={containerRef}
        className={cn('flex justify-center items-center w-full', error && 'hidden')}
      />
      {!isRendered && !error && (
        <div className="pointer-events-none absolute inset-0 flex justify-center items-center">
          <span className="text-gray-500 dark:text-gray-400 text-sm">Loading diagram...</span>
        </div>
      )}
      {error && (
        <div className="w-full text-left" role="alert" aria-live="polite">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-200 text-sm font-medium">
              Failed to render diagram
            </p>
            <details className="mt-2">
              <summary className="text-xs text-red-600 dark:text-red-400 cursor-pointer hover:underline">
                Show error details
              </summary>
              <pre className="mt-2 text-xs text-red-600 dark:text-red-400 overflow-x-auto whitespace-pre-wrap">
                {error}
              </pre>
            </details>
            <details>
              <summary className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer hover:underline mt-2">
                Show source code
              </summary>
              <pre className="mt-2 text-xs text-gray-700 dark:text-gray-300 overflow-x-auto whitespace-pre-wrap bg-gray-100 dark:bg-gray-900 p-2 rounded">
                {code}
              </pre>
            </details>
          </div>
        </div>
      )}
    </div>
  );
}

MermaidDiagram.displayName = 'MermaidDiagram';
