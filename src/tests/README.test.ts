
import { readFileSync } from 'fs';

describe('README.md', () => {
  const readme = readFileSync('./README.md', 'utf-8');

  it('should contain the correct title', () => {
    expect(readme).toContain('# Firebase Studio');
  });

  it('should contain the correct description', () => {
    expect(readme).toContain('This is a NextJS starter in Firebase Studio.');
  });

  it('should contain the correct getting started instruction', () => {
    expect(readme).toContain('To get started, take a look at src/app/page.tsx.');
  });
});
