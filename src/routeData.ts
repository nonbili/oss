import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { otherProducts, products, type ProductKey } from './lib/site';

const names: Record<string, string> = Object.fromEntries([
	...Object.entries(products).map(([key, { name }]) => [key, name]),
	...otherProducts.map(({ key, name }) => [key, name]),
]);

/** Adds the product name to page titles ("Install | Nora | Nonbili OSS") and a share image to every page. */
export const onRequest = defineRouteMiddleware((context) => {
	const { entry, head, locale, siteTitle } = context.locals.starlightRoute;
	const segments = context.url.pathname.split('/').filter(Boolean);
	if (locale && segments[0] === locale) segments.shift();
	const [section, slug = ''] = segments;

	let product: string | undefined;
	if (section in products) product = section;
	else if (section === 'others') product = slug;
	else if (section === 'blog') product = Object.keys(products).find((key) => slug.startsWith(`${key}-`));
	const name = product ? names[product] : undefined;

	const { title } = entry.data;
	if (section in products && name && !title.includes(products[section as ProductKey].name)) {
		for (const tag of head) {
			if (tag.tag === 'title') tag.content = `${title} | ${name} | ${siteTitle}`;
			else if (tag.attrs?.property === 'og:title') tag.attrs.content = `${title} | ${name}`;
		}
	}

	// Pages that set their own <title> in frontmatter use it for shared links too.
	const custom = entry.data.head.find((tag) => tag.tag === 'title')?.content;
	const ogTitle = head.find((tag) => tag.attrs?.property === 'og:title');
	if (custom && ogTitle?.attrs) ogTitle.attrs.content = custom.replace(` | ${siteTitle}`, '');

	const image = new URL(`/og/${name ? product : 'default'}.png`, context.site).href;
	const meta = (property: string, content: string) =>
		head.push({ tag: 'meta', attrs: { property, content } });
	meta('og:image', image);
	meta('og:image:width', '1200');
	meta('og:image:height', '630');
	meta('og:image:alt', name ?? siteTitle);
});
