import { parseCitations } from '../utils/parseCitations';

describe('parseCitations', () => {
  it('replaces citation tags and collects ids', () => {
    const raw =
      'Hello <citation citation_id="1"></citation> world <citation id=\'2\'/>!';
    const res = parseCitations(raw);
    expect(res.error).toBeUndefined();
    expect(res.citations).toEqual([1, 2]);
    expect(res.text).toContain('<sup');
    expect(res.text).toContain('[1]');
    expect(res.text).toContain('[2]');
  });

  it('returns error on mismatched tags', () => {
    const raw = 'Broken <citation citation_id="1">';
    const res = parseCitations(raw);
    expect(res.error).toBeDefined();
  });

  it('ignores tags without numeric id', () => {
    const raw = 'No id <citation></citation>';
    const res = parseCitations(raw);
    expect(res.error).toBeUndefined();
    expect(res.citations).toEqual([]);
    expect(res.text).toContain('No id ');
  });
});
