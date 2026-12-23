import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const publicDir = new URL('../../public/', import.meta.url);
/** Where captioned images become screenshot cards, and the public folder those images live in. */
const sections = [
	{ content: new URL('../content/blog/', import.meta.url).href, assets: '/blog/' },
	{ content: new URL('../content/docs/', import.meta.url).href, assets: '/screenshots/' },
];
/** Docs also show screenshots straight from the apps' repositories. */
const remoteAssets = 'https://raw.githubusercontent.com/nonbili/';
const desktopClass = 'screenshot-card--desktop';
const richGalleryClass = 'screenshot-group';
/** Stands in for a docs card title until the card is built, so it isn't collected as a page heading. */
const cardTitleTag = 'screenshot-title';

/** @type {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['mdastPlugins']>[number]} */
export const screenshotDirectives = ({ fileURL }) => {
	if (!sections.some(({ content }) => fileURL?.href.startsWith(content))) return;
	const inDocs = fileURL?.href.startsWith(sections[1].content);

	return {
		name: 'screenshot-directives',
		containerDirective(node) {
			if (node.name !== 'screenshots') return;
			const className = [richGalleryClass];
			// `:::screenshots{.desktop}` gives each card the wide desktop layout.
			if (node.attributes?.class?.split(' ').includes('desktop')) className.push(desktopClass);
			return {
				...node,
				// Not Markdown headings in docs, or Starlight lists every card in "On this page".
				children: inDocs ? node.children.map((child) => child.type === 'heading'
					? { type: 'paragraph', children: child.children, data: { hName: cardTitleTag } }
					: child) : node.children,
				data: { hName: 'div', hProperties: { className } },
			};
		},
	};
};

/**
 * @param {string} tagName
 * @param {import('hast').Properties} properties
 * @param {import('hast').ElementContent[]} children
 * @returns {import('hast').Element}
 */
function element(tagName, properties, children = []) {
	return { type: 'element', tagName, properties, children };
}

/** @param {import('hast').ElementContent[]} nodes */
function content(nodes) {
	return nodes.filter((node) => node.type !== 'text' || node.value.trim() !== '');
}

/**
 * @param {import('hast').Element} block
 * @param {string} assets
 */
function screenshotImages(block, assets) {
	if (block.tagName !== 'p') return [];
	const children = content(block.children);
	const images = children.filter((node) => node.type === 'element').filter(
		({ tagName, properties: { src, title } }) =>
			tagName === 'img' &&
			typeof src === 'string' && (src.startsWith(assets) || src.startsWith(remoteAssets)) &&
			typeof title === 'string' && title.trim() !== '',
	);
	return images.length === children.length ? images : [];
}

/**
 * @param {string} src
 * @param {string} assets
 */
async function localSize(src, assets) {
	const asset = new URL(src.slice(1), publicDir);
	if (!asset.href.startsWith(new URL(assets.slice(1), publicDir).href)) {
		throw new Error(`Invalid screenshot path: ${src}`);
	}
	const { autoOrient } = await sharp(fileURLToPath(asset)).metadata();
	return { width: autoOrient.width, height: autoOrient.height };
}

/**
 * @param {import('hast').Element} image
 * @param {string} assets
 * @param {import('hast').ElementContent[]} heading
 * @param {boolean} desktop
 */
async function screenshotCard(image, assets, heading = [], desktop = false) {
	const { src, alt, title } = image.properties;
	const size = String(src).startsWith(remoteAssets) ? {} : await localSize(String(src), assets);
	const className = ['screenshot-card'];
	if (desktop) className.push(desktopClass);
	return element('figure', { className }, [
		...heading,
		element(heading.length ? 'p' : 'figcaption', { className: ['screenshot-card__body'] }, [
			{ type: 'text', value: String(title) },
		]),
		element('div', { className: ['screenshot-frame'] }, [
			element('img', {
				src, alt, ...size, loading: 'lazy',
			}),
		]),
	]);
}

/**
 * @param {import('hast').Element} block
 * @param {URL} fileURL
 * @param {string} assets
 */
function titledCards(block, fileURL, assets) {
	const children = content(block.children);
	const cards = [];
	while (children.length) {
		const title = children.shift();
		// The label between the title and the image is optional.
		const next = children.shift();
		const hasLabel = next?.type === 'element' && next.tagName === 'p' && !screenshotImages(next, assets).length;
		const imageBlock = hasLabel ? children.shift() : next;
		const images = imageBlock?.type === 'element' ? screenshotImages(imageBlock, assets) : [];
		if (title?.type !== 'element' || !['h2', cardTitleTag].includes(title.tagName) || images.length !== 1) {
			throw new Error(`Each screenshots card needs an H2, an optional label, and a captioned image in ${fileURL.pathname}`);
		}
		// Raw tags also keep Starlight from adding an anchor link to a docs card title.
		const heading = title.tagName === cardTitleTag ? [
			{ type: 'raw', value: '<h2 class="screenshot-card__title">' },
			...title.children,
			{ type: 'raw', value: '</h2>' },
		] : [element('h2', { className: ['screenshot-card__title'] }, title.children)];
		if (hasLabel) heading.unshift(element('div', { className: ['screenshot-card__eyebrow'] }, next.children));
		cards.push({ image: images[0], heading });
	}
	const classes = block.properties.className;
	const desktop = Array.isArray(classes) && classes.includes(desktopClass);
	return cards.map(({ image, heading }) => screenshotCard(image, assets, heading, desktop));
}

/** @type {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins']>[number]} */
export const screenshots = ({ fileURL }) => {
	const section = sections.find(({ content }) => fileURL?.href.startsWith(content));
	if (!fileURL || !section) return;
	const { assets } = section;

	return {
		name: 'screenshots',
		async before(root, context) {
			await Promise.all(root.children.map(async (block) => {
				if (block.type !== 'element') return;
				const classes = block.properties.className;
				const cards = await Promise.all(
					Array.isArray(classes) && classes.includes(richGalleryClass)
						? titledCards(block, fileURL, assets)
						: screenshotImages(block, assets).map((image) => screenshotCard(image, assets)),
				);
				if (!cards.length) return;

				const className = ['screenshot-gallery'];
				if (cards.length === 1) className.push('screenshot-gallery--single');
				context.replaceNode(block, element('div', { className }, cards));
			}));
		},
	};
};
