import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const [guides, subs, configs, trouble, wiki, recommend] = await Promise.all([
    getCollection('guides', ({ data }) => !data.draft),
    getCollection('subscription', ({ data }) => !data.draft),
    getCollection('config', ({ data }) => !data.draft),
    getCollection('troubleshooting', ({ data }) => !data.draft),
    getCollection('wiki', ({ data }) => !data.draft),
    getCollection('recommend', ({ data }) => !data.draft),
  ]);

  const items = [
    ...guides.map((e) => ({ ...e.data, link: `/guide/${e.id}/` })),
    ...subs.map((e) => ({ ...e.data, link: `/subscription/${e.id}/` })),
    ...configs.map((e) => ({ ...e.data, link: `/config/${e.id}/` })),
    ...trouble.map((e) => ({ ...e.data, link: `/troubleshooting/${e.id}/` })),
    ...wiki.map((e) => ({ ...e.data, link: `/wiki/${e.id}/` })),
    ...recommend.map((e) => ({ ...e.data, link: `/recommend/${e.id}/` })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.name} — 最新教程与知识更新`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    items: items.map((item) => ({
      title: item.title,
      pubDate: item.pubDate,
      description: item.description,
      link: item.link,
    })),
    customData: '<language>zh-cn</language>',
  });
}
