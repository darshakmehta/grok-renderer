import { useCallback, useEffect, useMemo, useState } from 'react';
import Renderer from './components/Renderer';
import DarkToggle from './components/DarkToggle';
import { parseCitations } from './utils/parseCitations';
import { AppState } from './utils/types';
import './styles/tailwind.css';

/**
 * App.tsx
 *
 * Main application component. Manages input state and triggers parsing/rendering.
 */

const DEFAULT_SAMPLE = `# Example Grok Response

// This is an example answer from Grok. It supports **bold**, _italic_, lists, and code.

// - Key point 1
// - Key point 2

// Here is a code sample:

// \`\`\`js
// function greet(name) {
//   return \`Hello, \${name}!\`;
// }
// \`\`\`

// And an inline citation: <citation citation_id="1"></citation>

// A table:

// | Name | Role |
// | --- | --- |
// | Alice | Researcher |
// | Bob | Engineer |

// > Quick tip: Grok often mixes wit with facts.

// Another citation example: <citation id="2" />`;

function App() {
  const [state, setState] = useState<AppState>({ input: DEFAULT_SAMPLE });
  const [processedText, setProcessedText] = useState<string>(DEFAULT_SAMPLE);
  const [citations, setCitations] = useState<number[]>([]);
  const [error, setError] = useState<string | undefined>(undefined);
  const [lastRenderedInput, setLastRenderedInput] = useState<string>('');

  useEffect(() => {
    // initialize processed area using default
    const { text, citations, error } = parseCitations(state.input);
    if (error) {
      setError(error);
    } else {
      setProcessedText(text);
      setCitations(citations);
      setError(undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRender = useCallback(() => {
    const { text, citations, error } = parseCitations(state.input);
    if (error) {
      setError(error);
      setProcessedText('');
      setCitations([]);
      return;
    }
    setProcessedText(text);
    setCitations(citations);
    setError(undefined);
    setLastRenderedInput(state.input);
    // Note: Rendering is handled by Renderer which uses react-markdown.
  }, [state.input]);

  const onInputChange = (value: string) => {
    setState((s) => ({ ...s, input: value }));
  };

  const canRender = useMemo(() => state.input.trim().length > 0, [state.input]);

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white'>
      <header className='bg-blue-800 text-white p-4 text-center font-bold text-xl'>
        Grok Response Renderer
      </header>

      <main className='flex flex-col items-center p-8'>
        <div className='w-full max-w-4xl'>
          <div className='flex items-center justify-between mb-4'>
            <div className='text-lg font-semibold'>Paste raw Grok output</div>
            <div className='flex items-center'>
              <span className='text-sm text-gray-600 dark:text-gray-300 mr-2'>
                Theme
              </span>
              <DarkToggle />
            </div>
          </div>

          <textarea
            aria-label='Grok raw output input'
            value={state.input}
            onChange={(e) => onInputChange(e.target.value)}
            className='w-full h-[400px] p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:border-gray-700'
            placeholder='Paste the Grok output (Markdown + XML-like tags) here...'
          />

          <div className='mt-4 flex items-center gap-4'>
            <button
              type='button'
              aria-label='Render response'
              onClick={handleRender}
              disabled={!canRender}
              className={`${
                canRender
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-300 cursor-not-allowed'
              } text-white px-6 py-2 rounded-md transition`}
            >
              Render Response
            </button>

            <div className='text-sm text-gray-500'>
              Last rendered:{' '}
              <span className='font-mono text-xs text-gray-700 dark:text-gray-300 break-all'>
                {lastRenderedInput
                  ? `${lastRenderedInput.slice(0, 50)}${
                      lastRenderedInput.length > 50 ? '...' : ''
                    }`
                  : '—'}
              </span>
            </div>
          </div>

          <div className='mt-6'>
            <Renderer
              processedText={processedText}
              citations={citations}
              error={error}
            />
          </div>
        </div>
      </main>

      <footer className='text-center text-sm text-gray-500 p-4'></footer>
    </div>
  );
}

export default App;
