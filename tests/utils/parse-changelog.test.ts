import { describe, expect, it } from 'vitest';
import { parseUnreleasedChangelog } from '../../scripts/parse-changelog.js';

describe('parseUnreleasedChangelog', () => {
  it('returns categorized top-level entries from only the unreleased section', () => {
    const markdown = [
      '# Changelog',
      '## [Unreleased]',
      '### Added',
      '- Added the project gallery.',
      '  Additional implementation details.',
      '### Fixed',
      '- Corrected tab navigation.',
      '## [5.36.0] - 2026-10-13',
      '### Added',
      '- This released entry must be excluded.',
    ].join('\n');

    expect(parseUnreleasedChangelog(markdown)).toEqual([
      { category: 'Added', summary: 'Added the project gallery.' },
      { category: 'Fixed', summary: 'Corrected tab navigation.' },
    ]);
  });

  it('falls back to the latest release when unreleased is empty', () => {
    const markdown = [
      '# Changelog',
      '## [Unreleased]',
      '### Added',
      '## [5.37.0] — 2026-12-21',
      '### Changed',
      '- Published the architecture refactor.',
      '## [5.36.0] — 2026-10-13',
      '### Added',
      '- Older release entry.',
    ].join('\n');

    expect(parseUnreleasedChangelog(markdown)).toEqual([
      { category: 'Changed', summary: 'Published the architecture refactor.' },
    ]);
  });

  it.each(['# Changelog', '## [Unreleased]\n- Uncategorised entry'])(
    'returns no entries when no categorized changelog content exists',
    (markdown) => {
      expect(parseUnreleasedChangelog(markdown)).toEqual([]);
    },
  );
});
