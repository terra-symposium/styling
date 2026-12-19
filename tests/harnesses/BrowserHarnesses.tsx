import React from 'react';
import { useForm } from 'react-hook-form';
import { Form } from '../../src/components/ui/form.js';
import { Checkbox } from '../../src/components/ui/checkbox.js';
import { Calendar } from '../../src/components/ui/calendar.js';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrev } from '../../src/components/ui/carousel.js';
import { Empty } from '../../src/components/ui/empty.js';
import { FormSelect, FormSelectOpts } from '../../src/components/ui/form-select.js';
import { PasswordInput } from '../../src/components/ui/password-input.js';
import { Combobox } from '../../src/components/ui/combobox.js';
import { RadioGroup, RadioGroupItem } from '../../src/components/ui/radio-group.js';
import { DataTableContent } from '../../src/components/data-table.js';
import { ConfiguredDataTable } from '../../src/components/configured-data-table.js';

function Output({ name, value }: { name: string; value: string }) {
	return <output data-testid={name}>{value}</output>;
}

export function CheckboxHarness() {
	const form = useForm({ defaultValues: { terms: undefined as boolean | undefined } });
	const [callback, setCallback] = React.useState('none');
	const value = form.watch('terms');
	return (
		<Form {...form}>
			<Checkbox name='terms' defaultChecked aria-label='Accept the terms' onCheckedChange={() => setCallback(`${form.getValues('terms')}:${String(form.formState.isDirty)}`)} />
			<Output name='form-value' value={String(value)} />
			<Output name='form-dirty' value={String(form.formState.isDirty)} />
			<Output name='form-touched' value={String(form.formState.touchedFields.terms ?? false)} />
			<Output name='callback' value={callback} />
		</Form>
	);
}

export function CalendarHarness() {
	const today = new Date();
	return <Calendar autoFocus mode='single' selected={today} onSelect={() => undefined} month={today} today={today} />;
}

export function CarouselHarness() {
	const [mounted, setMounted] = React.useState(true);
	const [api, setApi] = React.useState<CarouselApi>(undefined);
	const [selected, setSelected] = React.useState(0);
	const [removedSelect, setRemovedSelect] = React.useState(0);
	const [removedReInit, setRemovedReInit] = React.useState(0);
	const onApi = React.useCallback(
		(next: CarouselApi) => {
			if (!next || next === api) return;
			const originalOff = next.off.bind(next);
			next.off = ((event: Parameters<CarouselApi['off']>[0], listener: Parameters<CarouselApi['off']>[1]) => {
				if (event === 'select') setRemovedSelect(n => n + 1);
				if (event === 'reInit') setRemovedReInit(n => n + 1);
				return originalOff(event, listener);
			}) as CarouselApi['off'];
			next.on('select', () => setSelected(next.selectedScrollSnap()));
			setApi(next);
		},
		[api],
	);
	return (
		<>
			{mounted && (
				<div style={{ padding: '32px 64px 0' }}>
					<Carousel setApi={onApi} opts={{ align: 'start' }} aria-label='Story carousel' style={{ width: 600, maxWidth: '100%' }}>
						<CarouselContent>
							{[0, 1, 2].map(n => (
								<CarouselItem key={n}>Slide {n + 1}</CarouselItem>
							))}
						</CarouselContent>
						<CarouselPrev />
						<CarouselNext />
					</Carousel>
				</div>
			)}
			<Output name='selected-slide' value={String(selected)} />
			<Output name='removed-select-listeners' value={String(removedSelect)} />
			<Output name='removed-reinit-listeners' value={String(removedReInit)} />
			<button onClick={() => setMounted(false)}>Unmount carousel</button>
		</>
	);
}

export function EmptyHarness() {
	const [uploads, setUploads] = React.useState<string[]>([]);
	const [disabled, setDisabled] = React.useState(false);
	return (
		<>
			<Empty title='Drop or select files' uploadLabel='Select files' onUpload={file => setUploads(current => [...current, file.name])} uploadDisabled={disabled}>
				<span data-testid='drop-child'>Child</span>
			</Empty>
			<Output name='uploads' value={uploads.join(',')} />
			<button onClick={() => setDisabled(v => !v)}>Toggle upload disabled</button>
		</>
	);
}

export function DataTableHarness() {
	const [rows, setRows] = React.useState([{ id: 'ada', name: 'Ada' }, { id: 'grace', name: 'Grace' }]);
	const [lastDrop, setLastDrop] = React.useState('none');
	return (
		<>
			<DataTableContent
				rows={rows}
				rowKey='id'
				rowProps={row => ({ 'data-testid': `row-${row.id}` })}
				onReorder={(draggedKey, targetKey, position) => {
					setLastDrop(`${draggedKey}:${targetKey}:${position}`);
					setRows(current => {
						const next = [...current];
						const from = next.findIndex(row => row.id === draggedKey);
						if (from < 0) return current;
						const [dragged] = next.splice(from, 1);
						const target = next.findIndex(row => row.id === targetKey);
						if (target < 0) return current;
						next.splice(target + (position === 'after' ? 1 : 0), 0, dragged);
						return next;
					});
				}}
				columns={[
					{ key: 'name', label: 'Name' },
					{ key: 'handle', label: 'Reorder', render: row => <button draggable aria-label={`Drag ${row.name}`}>Move</button> },
				]}
			/>
			<Output name='row-order' value={rows.map(row => row.id).join(',')} />
			<Output name='last-drop' value={lastDrop} />
		</>
	);
}

export function FormSelectHarness() {
	const form = useForm({ defaultValues: { delivery: 'email' } });
	const [callback, setCallback] = React.useState('none');
	const value = form.watch('delivery');
	return (
		<Form {...form}>
			<FormSelect
				name='delivery'
				aria-label='Delivery method'
				options={[
					{ value: 'email', label: 'Email' },
					{ value: 'post', label: 'Post' },
					{ value: 'unavailable', label: 'Unavailable', disabled: true },
					{ value: '', label: 'No preference' },
				]}
				onValueChange={next => setCallback(`${form.getValues('delivery')}:${next}`)}
			/>
			<FormSelect aria-label='Composed option list' placeholder='Choose option'>
				<FormSelectOpts
					options={[
						{ value: 'one', label: 'One' },
						{ value: 'two', label: 'Two' },
						{ value: 'three', label: 'Three' },
					]}
				/>
			</FormSelect>
			<Output name='form-value' value={value} />
			<Output name='form-dirty' value={String(form.formState.isDirty)} />
			<Output name='form-touched' value={String(form.formState.touchedFields.delivery ?? false)} />
			<Output name='callback' value={callback} />
		</Form>
	);
}

export function PasswordHarness() {
	return <PasswordInput aria-label='Account password' autoComplete='current-password' defaultValue='test-secret' />;
}

export function ComboboxHarness() {
	const [options, setOptions] = React.useState([
		{ value: 'au', label: 'Australia' },
		{ value: 'nz', label: 'New Zealand' },
	]);
	const [value, setValue] = React.useState<string | null>('au');
	const [search, setSearch] = React.useState('');
	return (
		<>
			<Combobox
				aria-label='Country'
				opts={options}
				value={value ?? undefined}
				onValueChange={setValue}
				search={search}
				onSearchChange={setSearch}
				placeholder='Select country...'
				label={{ value: 'country', plural: 'countries' }}
				emptyMessage='No countries found'
				renderOption={option => <span data-testid={`option-${option.value}`}>{option.value === 'nz' ? 'New Zealand region' : option.label}</span>}
			/>
			<Output name='selected' value={value ?? 'none'} />
			<Output name='search' value={search} />
			<button onClick={() => setOptions(current => current.filter(option => option.value !== value))}>Remove selected option</button>
			<Combobox aria-label='Unobserved country' opts={options} defaultValue='au' placeholder='Select country...' label={{ value: 'country', plural: 'countries' }} />
		</>
	);
}

export function RadioHarness() {
	const form = useForm({ defaultValues: { delivery: 'email' } });
	const [callback, setCallback] = React.useState('none');
	const value = form.watch('delivery');
	return (
		<Form {...form}>
			<RadioGroup name='delivery' defaultValue='email' aria-label='Delivery method' onValueChange={next => setCallback(`${form.getValues('delivery')}:${next}`)}>
				<RadioGroupItem value='email' aria-label='Email' />
				<RadioGroupItem value='post' aria-label='Post' />
			</RadioGroup>
			<Output name='form-value' value={value} />
			<Output name='form-dirty' value={String(form.formState.isDirty)} />
			<Output name='form-touched' value={String(form.formState.touchedFields.delivery ?? false)} />
			<Output name='callback' value={callback} />
		</Form>
	);
}

export function ConfiguredTableHarness() {
  const [saved, setSaved] = React.useState('none');
  const [fail, setFail] = React.useState(false);
  const [conflict, setConflict] = React.useState(false);
  return <>
    <ConfiguredDataTable
      title='Test records'
      rows={Array.from({ length: 12 }, (_, index) => ({ id: `r${index + 1}`, name: `Record ${index + 1}`, amount: index + 1 }))}
      rowKey={row => row.id}
      columns={[
        { key: 'name', label: 'Name', kind: 'text', editable: true, validate: value => value.trim() ? undefined : 'Name required' },
        { key: 'amount', label: 'Amount', kind: 'number', editable: true },
      ]}
      create={() => ({ id: crypto.randomUUID(), name: '', amount: 0 })}
      canRemove={() => true}
      save={async ({ rows, removedIds }) => {
        if (fail) return { table: 'Save failed' };
        if (conflict) return { table: 'This change conflicts with a newer update.', fields: { r11: { name: 'This record changed elsewhere.' } } };
        setSaved(`${rows.length}:${removedIds.join(',')}:${rows.find(row => row.id === 'r11')?.name}`);
        return { rows };
      }}
      rowActions={() => <button type='button'>Inspect</button>}
    />
    <button onClick={() => setFail(value => !value)}>Toggle failure</button>
    <button onClick={() => setConflict(value => !value)}>Toggle conflict</button>
    <Output name='saved' value={saved} />
  </>;
}

export function ServerTableHarness() {
  const rows = React.useMemo(() => Array.from({ length: 12 }, (_, index) => ({ id: `s${index + 1}`, name: `Server ${index + 1}`, value: index + 1 })), []);
  const [page, setPage] = React.useState(0);
  const [saved, setSaved] = React.useState('none');
  return <>
    <ConfiguredDataTable
      title='Server records'
      rows={rows.slice(0, 10)}
      rowKey={row => row.id}
      columns={[
        { key: 'name', label: 'Name', kind: 'text', editable: row => row.id !== 's1' },
        { key: 'value', label: 'Value', kind: 'number' },
      ]}
      canRemove={row => row.id !== 's1'}
      serverPagination={{ total: rows.length, page, rows: rows.slice(page * 10, page * 10 + 10), onPageChange: setPage }}
      save={async ({ rows: draft }) => { setSaved(draft.find(row => row.id === 's11')?.name ?? 'missing'); return { rows: draft }; }}
    />
    <Output name='server-saved' value={saved} />
  </>;
}
