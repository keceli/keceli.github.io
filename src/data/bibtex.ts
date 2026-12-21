import type { CollectionEntry } from 'astro:content';

export function bibtex(pub: CollectionEntry<'publications'>) {
  const d = pub.data;
  const key = pub.slug.replace(/[^a-z0-9]/gi, '_');
  const [type, venue] = ({
    chapter: ['incollection', 'booktitle'],
    conference: ['inproceedings', 'booktitle'],
    report: ['techreport', 'institution'],
    preprint: ['misc', 'howpublished'],
  } as Record<string, string[]>)[d.type] ?? ['article', 'journal'];
  const fields: Record<string, string> = {
    title: '{' + d.title + '}',
    author: d.authors.join(' and '),
    [venue]: d.venue,
    year: String(d.year),
  };
  if (d.doi) fields.doi = d.doi;
  if (d.arxiv) {
    fields.eprint = d.arxiv;
    fields.archivePrefix = 'arXiv';
  }
  if (d.keywords.length) fields.keywords = d.keywords.join(', ');
  const body = Object.entries(fields).map(([k, v]) =>
    '  ' + k + ' = {' + (k === 'doi' ? v : v.replace(/[&%#_]/g, '\\$&')) + '}'
  );
  return '@' + type + '{' + key + ',\n' + body.join(',\n') + '\n}';
}
