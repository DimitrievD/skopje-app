import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './MarkdownRenderer.css';

interface MarkdownRendererProps {
  children: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`markdown-content ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Customize heading rendering
          h1: ({ children }) => <h1 className="text-3xl font-bold mb-4 text-gray-900">{children}</h1>,
          h2: ({ children }) => <h2 className="text-2xl font-bold mb-3 text-gray-900 mt-6">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xl font-bold mb-2 text-gray-900 mt-5">{children}</h3>,
          h4: ({ children }) => <h4 className="text-lg font-semibold mb-2 text-gray-900 mt-4">{children}</h4>,
          h5: ({ children }) => <h5 className="text-base font-semibold mb-2 text-gray-900 mt-3">{children}</h5>,
          h6: ({ children }) => <h6 className="text-sm font-semibold mb-2 text-gray-900 mt-3">{children}</h6>,
          
          // Customize paragraph rendering
          p: ({ children }) => <p className="mb-4 text-gray-700 leading-relaxed">{children}</p>,
          
          // Customize list rendering
          ul: ({ children }) => <ul className="mb-4 pl-6 space-y-2">{children}</ul>,
          ol: ({ children }) => <ol className="mb-4 pl-6 space-y-2 list-decimal">{children}</ol>,
          li: ({ children }) => <li className="text-gray-700">{children}</li>,
          
          // Customize link rendering
          a: ({ href, children }) => (
            <a 
              href={href} 
              className="text-blue-600 hover:text-blue-800 underline"
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          ),
          
          // Customize image rendering
          img: ({ src, alt }) => (
            <img 
              src={src} 
              alt={alt} 
              className="max-w-full h-auto rounded-lg shadow-md my-4"
              loading="lazy"
            />
          ),
          
          // Customize blockquote rendering
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-gray-300 pl-6 my-4 italic text-gray-600">
              {children}
            </blockquote>
          ),
          
          // Customize code rendering
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            return match ? (
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            ) : (
              <code 
                className="bg-gray-100 text-red-600 px-2 py-1 rounded text-sm" 
                {...props}
              >
                {children}
              </code>
            );
          },
          
          // Customize table rendering
          table: ({ children }) => (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-300">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-gray-200">
              {children}
            </td>
          ),
          
          // Customize horizontal rule
          hr: () => <hr className="my-8 border-gray-300" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
