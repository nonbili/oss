/**
 * Generates the 1200x630 share images in `public/og/`.
 * Run `node scripts/og-images.mjs` after adding a product or changing a logo, and commit the result.
 * The cards only show names, so the same image works for every locale.
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const cards = [
	{ file: 'default', name: 'Nonbili OSS', logo: 'src/assets/nonbili.png' },
	{ file: 'noutube', name: 'NouTube', logo: 'public/app-logos/noutube.png' },
	{ file: 'nora', name: 'Nora', logo: 'public/app-logos/nora.png' },
	{ file: 'nori', name: 'Nori', logo: 'public/app-logos/nori.png' },
	{ file: 'tmiix', name: 'Tmiix', logo: 'public/app-logos/tmiix.png' },
	{ file: 'meron', name: 'Meron', logo: 'public/app-logos/meron.png' },
	{ file: 'jamu', name: 'Jamu', logo: 'public/app-logos/jamu.png' },
];

const size = 200;
const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="44"/></svg>`);

for (const { file, name, logo } of cards) {
	const icon = await sharp(root + logo)
		.resize(size, size)
		.composite([{ input: mask, blend: 'dest-in' }])
		.png()
		.toBuffer();
	const card = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
		<rect width="1200" height="630" fill="#11161d"/>
		<rect y="618" width="1200" height="12" fill="#1f8fdc"/>
		<g font-family="Helvetica, Arial, sans-serif">
			<text x="96" y="430" font-size="104" font-weight="700" fill="#ffffff">${name}</text>
			<text x="100" y="510" font-size="36" fill="#bcc5d0">oss.nonbili.jp</text>
		</g>
	</svg>`);
	await sharp(card)
		.composite([{ input: icon, left: 96, top: 96 }])
		.png({ palette: true })
		.toFile(`${root}public/og/${file}.png`);
}
