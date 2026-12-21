function parseSection(markdown, start, headingLength) {
  const contentStart = start + headingLength;
  const nextRelease = markdown.indexOf('\n## [', contentStart);
  const section = markdown.slice(contentStart, nextRelease < 0 ? undefined : nextRelease);
  const entries = [];
  let category = '';

  for (const line of section.split(/\r?\n/)) {
    const categoryMatch = /^###\s+(.+?)\s*$/.exec(line);
    if (categoryMatch) {
      category = categoryMatch[1];
      continue;
    }

    const entryMatch = /^-\s+(.+?)\s*$/.exec(line);
    if (entryMatch && category) entries.push({ category, summary: entryMatch[1] });
  }

  return entries;
}

export function parseUnreleasedChangelog(markdown) {
  const unreleasedHeading = '## [Unreleased]';
  const unreleasedStart = markdown.indexOf(unreleasedHeading);
  if (unreleasedStart < 0) return [];

  const entries = parseSection(markdown, unreleasedStart, unreleasedHeading.length);
  if (entries.length > 0) return entries;

  const latestRelease = /^## \[[^\]]+\](?!(?:\n|\r\n)## \[Unreleased\])/m.exec(
    markdown.slice(unreleasedStart + unreleasedHeading.length),
  );
  if (!latestRelease || latestRelease.index == null) return [];

  const releaseStart = unreleasedStart + unreleasedHeading.length + latestRelease.index;
  return parseSection(markdown, releaseStart, latestRelease[0].length);
}
