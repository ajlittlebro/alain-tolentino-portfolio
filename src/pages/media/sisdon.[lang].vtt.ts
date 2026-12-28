/** Captions of the SISDON recording, built from the same texts as the transcript on the page. */
import type { APIRoute } from 'astro';
import { getDict, type Lang } from '../../i18n';

export const getStaticPaths = () => (['de', 'en'] as const).map((lang) => ({ params: { lang } }));

const time = (s: number) => new Date(s * 1000).toISOString().slice(11, 23);

export const GET: APIRoute = ({ params }) => {
  const { cues } = getDict(params.lang as Lang).projects.archive.find((a) => a.video)!.video!;
  const body = cues.map((c) => `${time(c.from)} --> ${time(c.to)}\n${c.text}`).join('\n\n');
  return new Response(`WEBVTT\n\n${body}\n`, { headers: { 'Content-Type': 'text/vtt; charset=utf-8' } });
};
