import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import CodeBlock from './CodeBlock';

type RendererProps = {
  processedText: string;
  citations: number[];
  error?: string;
};

// function formatToMarkdown(text: string): string {
//   let result = text;

//   // ### and #### Headings
//   result = result.replace(/(#{3,4})\s*([^#\n]+)/g, '\n$1 $2\n');

//   // Numbered list items
//   result = result.replace(/(\d+)\.\s\*\*([^*]+)\*\*/g, '\n$1. **$2**');

//   // --- TABLE HANDLING ---
//   // Find any continuous sequence of pipes that represents a table
//   result = result.replace(
//     /(\|.+?\|)(?=\s*\|)/g, // matches start of table
//     (match) => {
//       // Insert newline before every row start
//       return `\n${match.trim()}`;
//     }
//   );

//   // Ensure there's a newline before the table starts
//   result = result.replace(/([^\n])(\n\|)/g, '$1\n$2');

//   // Sentence splitting for readability
//   result = result.replace(/\. ([A-Z])/g, '.\n$1');

//   // Clean extra newlines
//   result = result.replace(/\n{3,}/g, '\n\n');

//   return result.trim();
// }

const Renderer: React.FC<RendererProps> = ({
  processedText,
  citations,
  error,
}) => {
  if (error) {
    return (
      <div className='bg-red-50 border border-red-200 p-4 rounded-md max-w-3xl mx-auto mt-4'>
        <strong className='text-red-700'>Error:</strong>
        <div className='text-sm text-red-700 mt-2'>{error}</div>
      </div>
    );
  }

  return (
    <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-3xl mx-auto mt-6'>
      <article className='prose dark:prose-invert max-w-none'>
        <ReactMarkdown
          children={processedText}
          remarkPlugins={[remarkGfm, remarkBreaks]}
          components={{
            // @ts-expect-error - react-markdown types are incomplete
            code({ inline, className, children }) {
              const match = /language-(\w+)/.exec(className || '');
              const language = match ? match[1] : 'text';
              const value = String(children).replace(/\n$/, '');
              if (inline) {
                return (
                  <code className='bg-gray-100 dark:bg-gray-700 rounded px-1 py-0.5 text-sm'>
                    {children}
                  </code>
                );
              }
              return <CodeBlock language={language} value={value} />;
            },
            a({ href, children }) {
              return (
                // external links open in new tab
                <a
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-blue-600 hover:underline'
                >
                  {children}
                </a>
              );
            },
            img({ src, alt }) {
              return (
                <img
                  src={src || undefined}
                  alt={alt || 'image'}
                  className='max-w-full h-auto rounded-md border'
                />
              );
            },
            table({ children }) {
              return (
                <div className='overflow-x-auto my-6 rounded-lg border dark:border-gray-700'>
                  <table className='min-w-full border-collapse text-sm'>
                    {children}
                  </table>
                </div>
              );
            },
            th({ children }) {
              return (
                <th className='px-4 py-3 border-b border-gray-200 dark:border-gray-700 text-left font-semibold bg-gray-50 dark:bg-gray-800'>
                  {children}
                </th>
              );
            },
            td({ children }) {
              return (
                <td className='px-4 py-3 border-b border-gray-200 dark:border-gray-700 align-top'>
                  {children}
                </td>
              );
            },
            p({ children }) {
              return (
                <p className='text-gray-800 dark:text-gray-200 leading-relaxed mb-4'>
                  {children}
                </p>
              );
            },
            blockquote({ children }) {
              return (
                <blockquote className='border-l-4 border-gray-300 pl-4 italic text-gray-700 dark:text-gray-300'>
                  {children}
                </blockquote>
              );
            },
            h1({ children }) {
              return (
                <h1 className='text-3xl font-bold mt-8 mb-4'>{children}</h1>
              );
            },
            h2({ children }) {
              return (
                <h2 className='text-2xl font-bold mt-6 mb-3'>{children}</h2>
              );
            },
            h3({ children }) {
              return (
                <h3 className='text-xl font-semibold mt-5 mb-3 text-gray-800 dark:text-gray-200'>
                  {children}
                </h3>
              );
            },
            ul({ children }) {
              return (
                <ul className='list-disc ml-6 space-y-2 my-4'>{children}</ul>
              );
            },
            ol({ children }) {
              return (
                <ol className='list-decimal ml-6 space-y-2 my-4'>{children}</ol>
              );
            },
          }}
        />
      </article>

      {citations.length > 0 && (
        <div className='mt-6 text-sm text-gray-600 dark:text-gray-300'>
          <div className='font-semibold mb-2'>Sources:</div>
          <ol className='list-decimal ml-6'>
            {citations.map((c) => (
              <li key={c} className='mb-1'>
                Placeholder source for [{c}] -{' '}
                <a className='text-blue-600 underline'>https://example.com</a>
              </li>
            ))}
          </ol>
          <div className='mt-2 text-xs text-gray-500'>
            {/* Note: In production, sources would be provided by Grok or a separate sources JSON. */}
            (Sources are placeholders — extend the app to accept a sources JSON
            or backend lookup.)
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(Renderer);
