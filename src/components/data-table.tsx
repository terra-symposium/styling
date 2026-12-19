/**
 * src/components/data-table.tsx
 * Data-driven table rendering for searchable and editable entity directories.
 * https://ui.shadcn.com/docs/components/table
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from '../lib/cn.js';

// COMPONENTS
import { Button } from './ui/button.js';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card.js';
import { Empty } from './ui/empty.js';
import { Fragment, useState } from 'react';
import { MappedFormFields } from './forms.js';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table.js';

// TYPES
import type { ComponentProps, DragEvent as ReactDragEvent, JSX, Key, ReactNode } from 'react';
import type { MappedFormField } from './forms.js';
import type { TableSize } from './ui/table.js';

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

// TABLE CONTRACTS
/**
 * Defines a data-driven table column backed by a row property or custom content.
 */
export type DataTableColumn<Row extends object> = {
	key: string;
	label: ReactNode;
	align?: 'left' | 'center' | 'right';
	width?: 'compact' | 'icon' | 'actions' | 'wide' | 'wide-wrapped' | 'wider-wrapped' | 'numeric' | 'select';
	rowHeader?: boolean;
	verticalAlign?: 'top' | 'middle';
	height?: 'auto';
	textSize?: 'sm';
	fontWeight?: 'semibold';
	render?: (row: Row, index: number) => ReactNode;
	field?: (row: Row, index: number) => MappedFormField | undefined;
};

/**
 * Models a table cell's static content or mapped control and its presentation.
 */
export type DataTableCell = {
	key: string;
	content?: ReactNode;
	field?: MappedFormField;
	align?: 'left' | 'center' | 'right';
	width?: 'compact' | 'icon' | 'actions' | 'wide' | 'wide-wrapped' | 'wider-wrapped' | 'numeric' | 'select';
	rowHeader?: boolean;
	verticalAlign?: 'top' | 'middle';
	height?: 'auto';
	textSize?: 'sm';
	fontWeight?: 'semibold';
};

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

// ALIGNMENT AND WIDTH
const ALIGN_CLASS = { left: '', center: 'text-center', right: 'text-right' };
const WIDTH_CLASS = {
	compact: 'w-px whitespace-nowrap',
	icon: 'w-12 whitespace-nowrap',
	actions: 'w-32 whitespace-nowrap',
	wide: 'min-w-56',
	'wide-wrapped': 'min-w-56 whitespace-normal',
	'wider-wrapped': 'min-w-72 whitespace-normal',
	numeric: 'w-20 min-w-20 max-w-20 whitespace-nowrap',
	select: 'w-52 min-w-52 max-w-52 whitespace-nowrap',
};

/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

// CELL PRESENTATION CLASSES
// @terra-test-source styling.components.data-table.cell-classes
// hygiene-ignore single-use -- Keep cellContentClass as a named declaration so its authored TSDoc stays attached. TSDoc: Builds the presentation classes shared by data-table cells.
/**
 * Builds the presentation classes shared by data-table cells.
 *
 * @param cell Cell-level alignment, height, text-size, and weight settings.
 * @param emphasize Whether this cell should be emphasized.
 *
 * @return The combined class string, or an empty string when no setting adds a class.
 */
// @terra-test-source styling.components.data-table.cell-classes
function cellContentClass(cell: Pick<DataTableCell, 'verticalAlign' | 'height' | 'textSize' | 'fontWeight'>, emphasize: boolean): string | undefined {
	return cn(cell.verticalAlign === 'top' && 'align-top', cell.height === 'auto' && 'h-auto', cell.textSize === 'sm' && 'text-sm', (cell.fontWeight === 'semibold' || emphasize) && 'font-semibold');
}

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// TABLE ROWS
// @terra-test-source styling.components.data-table.row
/**
 * Renders one row from cell definitions using the shared table primitives.
 *
 * @param cells - Cell definitions rendered from left to right.
 * @param rowClassName - Optional classes applied to the table row.
 * @param rowProps - Optional native table-row properties excluding content and styling.
 * @param emphasizeFirstCol - Whether the first cell receives the stronger text weight.
 *
 * @return A shared table row containing the defined cells.
 */
// @terra-test-source styling.components.data-table.row
export function DataTableRow({
	cells,
	rowClassName,
	rowProps,
	emphasizeFirstColumn: emphasizeFirstCol = false,
	size = 'default',
	controlVariant = 'primary-ghost',
}: {
	cells: readonly DataTableCell[];
	rowClassName?: string;
	rowProps?: Omit<ComponentProps<typeof TableRow>, 'children' | 'className' | 'key'>;
	emphasizeFirstColumn?: boolean;
	size?: TableSize;
	controlVariant?: 'primary' | 'primary-ghost';
}): JSX.Element {
	/**
	 * Renders one cell using its alignment, width, mapped field, and emphasis settings.
	 *
	 * @param t - Cell content and presentation settings for this row.
	 * @param i - Zero-based cell position, used to emphasize the first column.
	 *
	 * @return A row header or data cell containing the mapped control or content.
	 */
	// @terra-test-source styling.components.data-table.cell
	function renderCell(t: DataTableCell, i: number): JSX.Element {
		const className = cn(ALIGN_CLASS[t.align ?? 'left'], t.width && WIDTH_CLASS[t.width], cellContentClass(t, emphasizeFirstCol && i === 0));
		const plainText = typeof t.content === 'string' || typeof t.content === 'number';
		const content = t.field ? (
			<MappedFormFields data={[t.field]} layout='stacked' labelClassName='sr-only' fieldClassName='p-0' />
		) : plainText ? (
			<span className='block min-w-0 truncate' title={String(t.content)}>
				{t.content}
			</span>
		) : (
			t.content
		);
		return t.rowHeader ? (
			<TableHead key={t.key} scope='row' style={size === 'xs' ? { padding: 0 } : undefined} className={className}>
				{content}
			</TableHead>
		) : (
			<TableCell key={t.key} style={size === 'xs' ? { padding: 0 } : undefined} className={className}>
				{content}
			</TableCell>
		);
	}
	return (
		<TableRow {...rowProps} className={rowClassName}>
			{cells.map((cell, index) => {
				const field =
					cell.field && (cell.field.type === 'input' || cell.field.type === 'select')
						? {
								...cell.field,
								variant: controlVariant,
								size: 'sm' as const,
								controlClassName: cn(cell.field.controlClassName, 'w-full min-w-0 max-w-full truncate px-0 py-0'),
							}
						: cell.field;
				return renderCell({ ...cell, field }, index);
			})}
		</TableRow>
	);
}

// TABLE CONTENT
// @terra-test-source styling.components.data-table.content
/**
 * Renders rows and column definitions through the shared table primitives.
 *
 * @param rows - Ordered row records rendered beneath the column headers.
 * @param cols - Column labels, optional field accessors, and cell presentation settings.
 * @param rowKey - Stable row-key property or callback; defaults to the row index.
 * @param rowClassName - Optional callback that adds styling to each data row.
 * @param rowProps - Optional callback that supplies native table-row properties.
 * @param renderRow - Optional renderer that replaces the default cell-based row.
 * @param detail - Optional content rendered in a second row beneath each record.
 * @param variant - Selects standard table behavior or the editor empty-state layout.
 * @param tableLayout - Chooses automatic or fixed table column sizing.
 * @param tableWidth - Optional minimum width preset for horizontally scrollable tables.
 * @param size - Cell padding preset for the rendered table.
 * @param controlVariant - Visual variant applied to mapped input and select fields.
 * @param emptyState - Empty-state title and optional description shown when there are no rows.
 * @param emphasizeFirstCol - Gives the first table cell stronger text weight.
 * @param pendingRowKey - Row key whose presentation should indicate pending work.
 * @param onReorder - Enables shared drag previews and reports the final row insertion position.
 *
 * @return Table content or the configured editor empty state, with overflow framing in editor mode.
 */
// @terra-test-source styling.components.data-table.content
export function DataTableContent<Row extends object>({
	rows,
	columns: cols,
	rowKey,
	rowClassName,
	rowProps,
	renderRow,
	detail,
	variant = 'default',
	tableLayout = 'auto',
	tableWidth,
	size = 'default',
	controlVariant,
	emptyState,
	emphasizeFirstColumn: emphasizeFirstCol = false,
	pendingRowKey,
	onReorder,
}: {
	rows: readonly Row[];
	columns: readonly DataTableColumn<Row>[];
	rowKey?: string | ((row: Row, index: number) => Key);
	rowClassName?: (row: Row, index: number) => string | undefined;
	rowProps?: (row: Row, index: number) => Omit<ComponentProps<typeof TableRow>, 'children' | 'className' | 'key'>;
	renderRow?: (row: Row, index: number) => ReactNode;
	detail?: (row: Row, index: number) => ReactNode;
	variant?: 'default' | 'editor';
	tableLayout?: 'auto' | 'fixed';
	tableWidth?: 'medium' | 'wide' | 'wider';
	size?: TableSize;
	controlVariant?: 'primary' | 'primary-ghost';
	emptyState?: { title: string; description?: string };
	emphasizeFirstColumn?: boolean;
	pendingRowKey?: Key | null;
	onReorder?: (draggedKey: Key, targetKey: Key, position: 'before' | 'after') => void;
}): JSX.Element {
	const [activeDragKey, setActiveDragKey] = useState<Key | null>(null);
	const [activeDropTarget, setActiveDropTarget] = useState<{
		key: Key;
		position: 'before' | 'after';
	} | null>(null);

	function getRowKey(row: Row, index: number): Key {
		const id = typeof rowKey === 'function' ? rowKey(row, index) : rowKey ? row[rowKey as keyof Row] : index;
		return typeof id === 'string' || typeof id === 'number' ? id : index;
	}

	function getDropPosition(clientY: number, bounds: DOMRect): 'before' | 'after' {
		return clientY < bounds.top + bounds.height / 2 ? 'before' : 'after';
	}

	/**
	 * Renders one heading cell using its label, alignment, and width configuration.
	 *
	 * @param d - Column definition whose label and layout are displayed.
	 * @param i - Zero-based heading position, used when the column key is empty.
	 *
	 * @return A table heading cell for the column.
	 */
	// @terra-test-source styling.components.data-table.column-header
	function renderColHeader(d: DataTableColumn<Row>, i: number): JSX.Element {
		return (
			<TableHead key={d.key || i} style={size === 'xs' ? { height: 'auto', padding: 0 } : undefined} className={cn(ALIGN_CLASS[d.align ?? 'left'], d.width && WIDTH_CLASS[d.width])}>
				{d.label}
			</TableHead>
		);
	}

	/**
	 * Builds the cells, optional detail row, and row presentation for one record.
	 *
	 * @param t - Data record rendered by this table row.
	 * @param i - Zero-based record position passed to row callbacks and fallback keys.
	 *
	 * @return A keyed fragment containing the record row and any detail row.
	 */
	// @terra-test-source styling.components.data-table.table-row
	function renderTableRow(t: Row, i: number): JSX.Element {
		const key = getRowKey(t, i);
		const rowDetail = detail?.(t, i);
		const rowCells: DataTableCell[] = [];
		for (const dataTableColDefinition of cols) {
			const rowVal = t[dataTableColDefinition.key as keyof Row];
			const field = dataTableColDefinition.field?.(t, i);
			const sizedField =
				field && controlVariant && (field.type === 'input' || field.type === 'select')
					? {
							...field,
							variant: controlVariant,
							size: 'sm' as const,
							controlClassName: cn(field.controlClassName, 'w-full min-w-0 max-w-full truncate px-0 py-0'),
						}
					: field;
			rowCells.push({
				...dataTableColDefinition,
				field: sizedField,
				content: field ? undefined : dataTableColDefinition.render ? dataTableColDefinition.render(t, i) : rowVal === null || rowVal === undefined ? '—' : String(rowVal),
			});
		}
		const customRowProps = rowProps?.(t, i);
		const sharedDragProps = onReorder
			? {
					onDragStartCapture: (event: ReactDragEvent<HTMLTableRowElement>) => {
						if (!(event.target instanceof Element) || !event.target.closest('[draggable="true"]')) return;
						setActiveDragKey(key);
						setActiveDropTarget(null);
					},
					onDragOver: (event: ReactDragEvent<HTMLTableRowElement>) => {
						if (activeDragKey === null) return;
						if (activeDragKey === key) {
							setActiveDropTarget(null);
							return;
						}
						event.preventDefault();
						setActiveDropTarget({
							key,
							position: getDropPosition(event.clientY, event.currentTarget.getBoundingClientRect()),
						});
					},
					onDrop: (event: ReactDragEvent<HTMLTableRowElement>) => {
						if (activeDragKey === null || activeDragKey === key) return;
						event.preventDefault();
						onReorder(activeDragKey, key, getDropPosition(event.clientY, event.currentTarget.getBoundingClientRect()));
						setActiveDragKey(null);
						setActiveDropTarget(null);
					},
					onDragEndCapture: () => {
						setActiveDragKey(null);
						setActiveDropTarget(null);
					},
				}
			: {};
		return (
			<Fragment key={key}>
				{renderRow ? (
					renderRow(t, i)
				) : (
					<DataTableRow
						rowProps={{ ...customRowProps, ...sharedDragProps }}
						size={size}
						controlVariant={controlVariant}
						rowClassName={cn(
							pendingRowKey !== undefined && pendingRowKey === key && 'opacity-60',
							activeDragKey === key && 'opacity-40',
							activeDropTarget?.key === key && activeDropTarget.position === 'before' && 'data-table-drop-before',
							activeDropTarget?.key === key && activeDropTarget.position === 'after' && 'data-table-drop-after',
							rowClassName?.(t, i),
						)}
						emphasizeFirstColumn={emphasizeFirstCol}
						cells={rowCells}
					/>
				)}
				{rowDetail != null && (
					<TableRow>
						<TableCell colSpan={cols.length}>{rowDetail}</TableCell>
					</TableRow>
				)}
			</Fragment>
		);
	}

	const tableContent =
		variant === 'editor' && rows.length === 0 && emptyState ? (
			<Empty title={emptyState.title} description={emptyState.description} variant='padded' />
		) : (
			<Table
				size={size}
				className={cn(tableLayout === 'fixed' && 'table-fixed', tableWidth === 'medium' && 'min-w-[680px]', tableWidth === 'wide' && 'min-w-[52rem]', tableWidth === 'wider' && 'min-w-[78rem]')}
			>
				<TableHeader>
					<TableRow>{cols.map(renderColHeader)}</TableRow>
				</TableHeader>
				<TableBody>
					{rows.map(renderTableRow)}
					{variant !== 'editor' && rows.length === 0 && emptyState && (
						<TableRow>
							<TableCell colSpan={cols.length} className='p-0'>
								<Empty title={emptyState.title} description={emptyState.description} variant='padded' />
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		);
	return variant === 'editor' ? <div className='border-gray-6 overflow-x-auto border-t'>{tableContent}</div> : tableContent;
}

/**
 * The public data table uses the same unwrapped table renderer.
 * @docsId data-table
 * @docsUseWhen Give columns meaningful labels and a stable row key.
 * @docsDont Avoid a table with bespoke sorting and selection state; use DataTable for its shared styling and behavior.
 */
export { DataTableContent as DataTable };

// @terra-test-source styling.components.data-table.card
/** Renders a data table inside the shared directory card composition.
 *
 * @param props Card metadata and either table data or custom table content.
 * @return A card containing its directory header, toolbar, table, and actions.
 */
export function DataTableCard<Row extends object = Record<string, unknown>>({
	title,
	description,
	header,
	action,
	toolbar,
	toolbarData,
	pagination,
	add,
	save,
	saving = false,
	footer,
	rows,
	columns,
	rowKey,
	rowClassName,
	rowProps,
	renderRow,
	detail,
	variant,
	tableLayout,
	tableWidth,
	size,
	controlVariant,
	emptyState,
	emphasizeFirstColumn,
	pendingRowKey,
	onReorder,
	children,
}: {
	title: ReactNode;
	description: ReactNode;
	header?: ReactNode;
	action?: ReactNode;
	toolbar?: ReactNode;
	toolbarData?: readonly MappedFormField[];
	pagination?: ReactNode;
	add?: ReactNode;
	save?: () => void | Promise<void>;
	saving?: boolean;
	footer?: ReactNode;
	rows?: readonly Row[];
	columns?: readonly DataTableColumn<Row>[];
	rowKey?: string | ((row: Row, index: number) => Key);
	rowClassName?: (row: Row, index: number) => string | undefined;
	rowProps?: (row: Row, index: number) => Omit<ComponentProps<typeof TableRow>, 'children' | 'className' | 'key'>;
	renderRow?: (row: Row, index: number) => ReactNode;
	detail?: (row: Row, index: number) => ReactNode;
	variant?: 'default' | 'editor';
	tableLayout?: 'auto' | 'fixed';
	tableWidth?: 'medium' | 'wide' | 'wider';
	size?: TableSize;
	controlVariant?: 'primary' | 'primary-ghost';
	emptyState?: { title: string; description?: string };
	emphasizeFirstColumn?: boolean;
	pendingRowKey?: Key | null;
	onReorder?: (draggedKey: Key, targetKey: Key, position: 'before' | 'after') => void;
	children?: ReactNode;
}): JSX.Element {
	const tableContent =
		rows && columns ? (
			<DataTableContent
				rows={rows}
				columns={columns}
				rowKey={rowKey}
				rowClassName={rowClassName}
				rowProps={rowProps}
				renderRow={renderRow}
				detail={detail}
				variant={variant}
				tableLayout={tableLayout}
				tableWidth={tableWidth}
				size={size ?? 'xs'}
				controlVariant={controlVariant ?? 'primary-ghost'}
				emptyState={emptyState}
				emphasizeFirstColumn={emphasizeFirstColumn}
				pendingRowKey={pendingRowKey}
				onReorder={onReorder}
			/>
		) : (
			children
		);

	return (
		<Card variant='gray-tonal' size='sm'>
			<CardHeader topRight={action}>
				<CardTitle>{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			{header && <div className='px-3 pb-3'>{header}</div>}
			{(toolbar || toolbarData?.length) && (
				<div className='px-3 pb-3'>
					{toolbar}
					{toolbarData && <MappedFormFields data={toolbarData} layout='inline' variant={controlVariant ?? 'primary-ghost'} size='sm' className={toolbar ? 'mt-3' : undefined} />}
				</div>
			)}
			<CardContent className='pt-0'>
				<div data-slot='data-table' className='border-gray-6 border-t'>
					{tableContent}
				</div>
			</CardContent>
			{Boolean(pagination || add || save || footer) && (
				<CardFooter className='flex-wrap justify-between gap-3'>
					<div className='flex items-center gap-2'>{pagination}</div>
					<div className='flex flex-wrap items-center justify-end gap-3'>
						{add}
						{footer}
						{save && (
							<Button variant='primary' size='sm' loading={saving} onClick={save}>
								Save
							</Button>
						)}
					</div>
				</CardFooter>
			)}
		</Card>
	);
}
