import { bibtex } from '../data/bibtex';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const pubs = (await getCollection('publications')).filter((p) => p.data.type !== 'supplement').sort((a, b) => b.data.year - a.data.year);
  const entries = pubs.map(bibtex);
  return new Response(`% Publications of Murat Keçeli — generated from keceli.github.io\n\n${entries.join('\n\n')}\n`, {
    headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' },
  });
};
