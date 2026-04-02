import { cn } from '@/lib/utils';

// ============================================
// External Link Constants
// ============================================

const GITHUB_REPO = 'https://github.com/Mshardul/SystemDesign-Wiki';
const LICENSE_URL = `${GITHUB_REPO}/blob/main/LICENSE`;
const CONTRIBUTING_URL = `${GITHUB_REPO}/blob/main/CONTRIBUTING.md`;
const SPECIFICATION_URL = `${GITHUB_REPO}/blob/main/SPECIFICATION.md`;

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        'bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700',
        className
      )}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} System Design Wiki. MIT License.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Built with Next.js, TypeScript, and Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="View project on GitHub"
            >
              GitHub
            </a>
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              License
            </a>
            <a
              href={CONTRIBUTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Contributing
            </a>
            <a
              href={SPECIFICATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Specification
            </a>
          </div>
        </div>

        {/* Project Info */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
            <p>Project Lead: Shardul Lingwal</p>
            <p>For senior engineers preparing for system design interviews.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
