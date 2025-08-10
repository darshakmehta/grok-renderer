import React, { useState, useCallback } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow as prismTheme } from 'react-syntax-highlighter/dist/esm/styles/prism';

type CodeBlockProps = {
  language?: string;
  value: string;
};

const CodeBlock: React.FC<CodeBlockProps> = ({ language = 'text', value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }, [value]);

  return (
    <div className='relative my-4'>
      <button
        aria-label='Copy code'
        className='code-copy-btn absolute top-2 right-2 bg-gray-700 text-white px-2 py-1 rounded text-xs hover:bg-gray-600'
        onClick={handleCopy}
        type='button'
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <div className='rounded-md overflow-auto'>
        <SyntaxHighlighter
          language={language}
          style={prismTheme}
          showLineNumbers={false}
          wrapLongLines
          customStyle={{
            margin: 0,
            padding: '1rem',
            borderRadius: 8,
            fontSize: 14,
            background: undefined, // theme provides background
          }}
        >
          {value}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default React.memo(CodeBlock);
