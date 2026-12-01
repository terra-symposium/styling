/**
 * Interactive button and card variant matrix for the Styling documentation.
 */

import * as React from 'react';
import { Button, ButtonLink, Card, ToggleGroup, ToggleGroupItem } from '../components/ui/index.js';
import type { ButtonVariant, CardVariant } from '../components/ui/types.js';
const P_2_FONT_SEMIBOLD_CAPITALIZE_CLASS = 'p-2 font-semibold capitalize';

type VariantBackground = 'transparent' | 'black' | 'white' | 'pattern';
const BACKGROUND_OPTIONS: readonly { value: VariantBackground; label: string }[] = [
	{ value: 'transparent', label: 'Transparent' },
	{ value: 'black', label: 'Black' },
	{ value: 'white', label: 'White' },
	{ value: 'pattern', label: 'Pattern' },
];
const PATTERN_BACKGROUND_IMG = 'linear-gradient(45deg, #d6d3d1 25%, transparent 25%, transparent 75%, #d6d3d1 75%), linear-gradient(45deg, #d6d3d1 25%, #fff 25%, #fff 75%, #d6d3d1 75%)';

/**
 * Reads one authored Markdown matrix so the document remains the source of the rendered examples.
 *
 * @param markdown Markdown body containing a heading and its table.
 * @param heading Heading that identifies the matrix.
 *
 * @return Treatment names and color rows from the authored table.
 */
function readMatrix(
	markdown: string,
	heading: string,
): {
	treatments: string[];
	rows: {
		color: string;
		variants: string[];
	}[];
} {
	const lines = markdown.split(/\r?\n/);
	const headingIndex = lines.findIndex(line => line.trim() === `## ${heading}`);
	if (headingIndex < 0) throw new Error(`Missing "${heading}" matrix in the variants document.`);
	const tableLines: string[] = [];
	for (const line of lines.slice(headingIndex + 1)) {
		if (line.trim().startsWith('|')) {
			tableLines.push(line);
		} else if (tableLines.length > 0) {
			break;
		}
	}
	const cells = tableLines.map(line =>
		line
			.trim()
			.replace(/^\|/, '')
			.replace(/\|$/, '')
			.split('|')
			.map(cell => cell.trim()),
	);
	const header = cells[0];
	if (!header || cells.length < 3 || !cells[1]?.every(cell => /^:?-{3,}:?$/.test(cell))) {
		throw new Error(`The "${heading}" matrix must be a Markdown table with a header and separator.`);
	}
	const treatments = header.slice(1);
	const rows = cells.slice(2).map(row => {
		if (row.length !== header.length) throw new Error(`Every row in the "${heading}" matrix must match its header.`);
		return { color: row[0] ?? '', variants: row.slice(1) };
	});
	return { treatments, rows };
}

/**
 * Renders the first authored Markdown paragraph with its inline matrix term.
 *
 * @param markdown Markdown body containing the introductory paragraph.
 *
 * @return The intro paragraph from the variants document.
 */
function renderIntroduction(markdown: string): React.JSX.Element {
	const parts = (markdown.trim().split(/\n\s*\n/)[0] ?? '').split('`matrix`');
	return (
		<p>
			{parts.map((part, i) => (
				<React.Fragment key={`${i}-${part}`}>
					{part}
					{i < parts.length - 1 && <code>matrix</code>}
				</React.Fragment>
			))}
		</p>
	);
}

/**
 * Renders the button and card variant matrices with a selectable backdrop.
 *
 * @return Interactive variant tables and their background selector.
 */
export function VariantBackgroundDemo({ markdown }: { markdown: string }): React.JSX.Element {
	const [background, setBackground] = React.useState<VariantBackground>('pattern');
	const buttonMatrix = React.useMemo(() => readMatrix(markdown, 'Button actions'), [markdown]);
	const cardMatrix = React.useMemo(() => readMatrix(markdown, 'Card surfaces'), [markdown]);
	const surfaceStyle: React.CSSProperties = {
		backgroundColor: background === 'black' ? '#000' : background === 'white' ? '#fff' : 'transparent',
		backgroundImage: background === 'pattern' ? PATTERN_BACKGROUND_IMG : 'none',
		backgroundPosition: background === 'pattern' ? '0 0, 8px 8px' : undefined,
		backgroundSize: background === 'pattern' ? '16px 16px' : undefined,
	};
	const foregroundClass = background === 'black' ? 'text-white' : 'text-primary-12';

	return (
		<div className='space-y-5'>
			{renderIntroduction(markdown)}
			<div className='flex flex-wrap items-center gap-3'>
				<span id='variant-preview-background-label' className='text-sm font-medium text-primary-12'>
					Preview background
				</span>
				<ToggleGroup
					type='single'
					value={background}
					onValueChange={value => {
						if (BACKGROUND_OPTIONS.some(option => option.value === value)) setBackground(value as VariantBackground);
					}}
					variant='outline'
					size='sm'
					aria-labelledby='variant-preview-background-label'
				>
					{BACKGROUND_OPTIONS.map(option => (
						<ToggleGroupItem key={option.value} value={option.value} aria-label={`${option.label} preview background`}>
							{option.label}
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</div>

			<section id='button-actions' className={`overflow-x-auto ${foregroundClass}`}>
				<h2 className='mb-4 text-xl font-semibold'>Button actions</h2>
				<table className='w-full min-w-[920px] border-collapse text-left text-sm' style={surfaceStyle}>
					<thead>
						<tr className='border-b border-primary-6'>
							{['Color', ...buttonMatrix.treatments].map(label => (
								<th key={label} scope='col' className={P_2_FONT_SEMIBOLD_CAPITALIZE_CLASS}>
									{label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{buttonMatrix.rows.map(({ color, variants }) => (
							<tr key={color} className='border-b border-primary-6 last:border-0'>
								<th scope='row' className={P_2_FONT_SEMIBOLD_CAPITALIZE_CLASS}>
									{color}
								</th>
								{variants.map(variantName => {
									const variant = variantName as ButtonVariant;
									return (
										<td key={variantName} className='p-2'>
											{variantName.endsWith('-underline') ? (
												<ButtonLink href='#card-surfaces' size='sm' className='text-xs' variant={variant}>
													{variant}
												</ButtonLink>
											) : (
												<Button size='sm' className='text-xs' variant={variant}>
													{variant}
												</Button>
											)}
										</td>
									);
								})}
							</tr>
						))}
					</tbody>
				</table>
			</section>

			<section id='card-surfaces' className={`overflow-x-auto ${foregroundClass}`}>
				<h2 className='mb-4 text-xl font-semibold'>Card surfaces</h2>
				<table className='w-full min-w-[920px] border-collapse text-left text-sm' style={surfaceStyle}>
					<thead>
						<tr className='border-b border-primary-6'>
							{['Color', ...cardMatrix.treatments].map(label => (
								<th key={label} scope='col' className={P_2_FONT_SEMIBOLD_CAPITALIZE_CLASS}>
									{label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{cardMatrix.rows.map(({ color, variants }) => (
							<tr key={color} className='border-b border-primary-6 last:border-0'>
								<th scope='row' className={P_2_FONT_SEMIBOLD_CAPITALIZE_CLASS}>
									{color}
								</th>
								{variants.map(variantName => (
									<td key={variantName || `${color}-underline`} className='p-2'>
										{variantName ? (
											<Card size='sm' variant={variantName as CardVariant} className='inline-flex p-2 text-xs'>
												{variantName}
											</Card>
										) : null}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</section>
		</div>
	);
}
