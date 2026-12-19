import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ConfiguredDataTable } from '../../src/components/configured-data-table.tsx';

type Row = { id: string; name: string; amount: number; date: string; status: string };
const rows: Row[] = [{ id: 'a', name: 'First', amount: 1200, date: '2026-12-17', status: 'active' }];

test('configured table renders typed readonly values and inactive save', () => {
	const markup = renderToStaticMarkup(
		<ConfiguredDataTable
			title='Records'
			rows={rows}
			rowKey={row => row.id}
			columns={[
				{ key: 'name', label: 'Name', kind: 'text' },
				{ key: 'amount', label: 'Amount', kind: 'number' },
				{ key: 'date', label: 'Date', kind: 'date' },
				{ key: 'status', label: 'Status', kind: 'select', options: [{ value: 'active', label: 'Active' }] },
			]}
			save={async () => ({ rows })}
		/>,
	);
	assert.match(markup, /text-primary-11[^\"]*" title="First">First<\/span>/);
	assert.match(markup, /font-mono[^\"]*" title="1,200">1,200<\/span>/);
	assert.match(markup, /text-primary-11[^\"]*font-mono/);
	assert.match(markup, /Active/);
	assert.match(markup, /disabled[^>]*>Save<\/button>/);
});

test('configured table supplies a shared empty state', () => {
	const markup = renderToStaticMarkup(
		<ConfiguredDataTable title='Records' rows={[]} rowKey={(row: Row) => row.id} columns={[{ key: 'name', label: 'Name', kind: 'text' }]} />,
	);
	assert.match(markup, /No records yet/);
});
