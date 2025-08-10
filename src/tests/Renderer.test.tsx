import { render, screen } from '@testing-library/react';
import Renderer from '../components/Renderer';

test('renders heading and citation sources', () => {
  const md = '# Heading\n\nThis is test <citation citation_id="5"></citation>';
  render(<Renderer processedText={md} citations={[5]} />);
  expect(screen.getByText('Heading')).toBeInTheDocument();
  expect(screen.getByText('Sources:')).toBeInTheDocument();
  expect(screen.getByText(/Placeholder source for \[5\]/)).toBeInTheDocument();
});
