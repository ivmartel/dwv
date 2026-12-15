// Generate the changelog section of a release or pre-release (beta or
// release candidate) from the closed issues of its GitHub milestone
// (milestone title = release version, for ex '0.38.0' for '0.38.0',
// '0.38.0-beta.2' and '0.38.0-rc.1').
// Usage: node resources/scripts/changelog.js <version> [--update]
// Without --update, print the section. With --update, add it on top of
// CHANGELOG.md and remove any previous pre-release section: the changelog
// only keeps the latest pre-release, and a release replaces it.
// Set GITHUB_TOKEN to avoid the unauthenticated API rate limit.

import {readFileSync, writeFileSync} from 'node:fs';

const repo = 'ivmartel/dwv';
// issues with these labels are skipped
const ignoreLabels = ['duplicate', 'invalid', 'question', 'wontfix'];
// group title: labels; an issue goes in the first matching group,
// issues matching no group are skipped
const groups = {
  Breaking: ['breaking'],
  Added: ['enhancement'],
  Fixed: ['bug'],
  Dependencies: ['dependencies']
};

/**
 * Get a GitHub API list and its following pages.
 *
 * @param {string} url The request url.
 * @returns {Promise<object[]>} The list items.
 */
async function getAll(url) {
  const headers = {Accept: 'application/vnd.github+json'};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, {headers});
  if (!response.ok) {
    throw new Error(
      `GitHub request failed: ${response.status} ${await response.text()}`);
  }
  const items = await response.json();
  const next = /<([^>]+)>; rel="next"/.exec(
    response.headers.get('link') || '');
  return next ? items.concat(await getAll(next[1])) : items;
}

/**
 * Format a date as dd/mm/yyyy.
 *
 * @param {Date} date The date to format.
 * @returns {string} The formatted date.
 */
function formatDate(date) {
  const pad = (n) => n.toString().padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/` +
    `${date.getFullYear()}`;
}

const version = process.argv[2];
const update = process.argv[3] === '--update';
if (!/^\d+\.\d+\.\d+(-(beta|rc)\.\d+)?$/.test(version || '') ||
  (process.argv[3] && !update)) {
  console.error('Usage: node changelog.js <version, m.n.p[-(beta|rc).b]>' +
    ' [--update]');
  process.exit(1);
}
// the milestone of a pre-release is its release
const release = version.split('-')[0];
const tag = `v${version}`;

const changelogFile = 'CHANGELOG.md';
const changelogTitle = '# Changelog\n\n';
const separator = '\n\n---\n\n';
let changelog;
if (update) {
  changelog = readFileSync(changelogFile, 'utf8');
  if (!changelog.startsWith(changelogTitle)) {
    console.error(`Unexpected ${changelogFile} title`);
    process.exit(1);
  }
  if (changelog.includes(`## [${tag}]`)) {
    console.error(`${changelogFile} already contains '${tag}'`);
    process.exit(1);
  }
}

const apiUrl = `https://api.github.com/repos/${repo}`;
const milestones = await getAll(`${apiUrl}/milestones?state=all&per_page=100`);
const milestone = milestones.find((item) => item.title === release);
if (!milestone) {
  console.error(`No milestone with title: ${release}`);
  process.exit(1);
}

const issues = (await getAll(`${apiUrl}/issues?state=closed&per_page=100` +
  `&milestone=${milestone.number}`))
  .filter((issue) => typeof issue.pull_request === 'undefined')
  .map((issue) => ({
    ...issue,
    labelNames: issue.labels.map((label) => label.name)
  }))
  .filter((issue) => !issue.labelNames.some(
    (name) => ignoreLabels.includes(name)));

let text = `## [${tag}](https://github.com/${repo}/releases/tag/${tag})` +
  ` - ${formatDate(new Date())}\n`;
const done = new Set();
for (const [title, labels] of Object.entries(groups)) {
  const groupIssues = issues.filter((issue) => !done.has(issue.number) &&
    issue.labelNames.some((name) => labels.includes(name)));
  if (groupIssues.length === 0) {
    continue;
  }
  text += `\n### ${title}\n\n`;
  for (const issue of groupIssues) {
    done.add(issue.number);
    text += `- ${issue.title} [#${issue.number}](${issue.html_url})\n`;
  }
}

if (update) {
  // sections are separated by a '---' line, pre-release ones have a
  // '-beta.' or '-rc.' tag in their title
  const sections = changelog.slice(changelogTitle.length).trim()
    .split(separator)
    .filter((section) => !/^## \[v[^\]]*-(beta|rc)\./.test(section));
  sections.unshift(text.trim());
  writeFileSync(changelogFile,
    `${changelogTitle}${sections.join(separator)}\n`);
} else {
  process.stdout.write(text);
}
