import type { CollectionEntry } from 'astro:content';

const TREE_PREFIX = 'learn/swedish/';
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

type DocsEntry = Pick<CollectionEntry<'docs'>, 'id' | 'data'>;
type MetaLocale = 'en' | 'de' | 'sv';

export function groupImportantRules(
	entries: DocsEntry[],
	locale: MetaLocale,
	unlevelled: string,
) {
	const byId = new Map(entries.map(({ id, data }) => [id, data]));
	const rules = entries
		.filter(({ id, data }) => id.startsWith(TREE_PREFIX) && data.tags?.includes('important'))
		.map(({ id, data }) => {
			const localized = locale === 'en' ? undefined : byId.get(`${locale}/${id}`);
			const { title, description } = localized ?? data;

			return {
				href: `../${id.slice(TREE_PREFIX.length)}/`,
				title,
				description,
				lang: localized ? locale : 'en',
				level: LEVEL_ORDER.find((level) => data.levels?.includes(level)) ?? unlevelled,
			};
		})
		.sort((a, b) => a.title.localeCompare(b.title, locale));

	return [...LEVEL_ORDER, unlevelled]
		.map((level) => ({ level, rules: rules.filter((rule) => rule.level === level) }))
		.filter((group) => group.rules.length > 0);
}
