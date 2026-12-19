/**
 * docs/styling/1-styling/2-components/_demos/mapped-form.tsx
 * Shows schema validation and action feedback with shared mapped fields.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from 'react';
import { MappedForm } from '../../../../../src/components/mapped-form.js';
import type { MappedFormSchema } from '../../../../../src/components/mapped-form.js';

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

type DemoInput = { name: string };
const schema: MappedFormSchema<DemoInput> = {
	safeParseAsync: async value => {
		const name = value && typeof value === 'object' && 'name' in value ? value.name : undefined;
		return typeof name === 'string' && name.trim()
			? { success: true, data: { name } }
			: {
					success: false,
					error: {
						issues: [{ path: ['name'], message: 'Enter a name.', code: 'custom' }],
					},
				};
	},
};

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders a small mapped action form example.
 *
 * @return A schema-validated form with a shared field and submit button.
 */
export default function Demo(): React.JSX.Element {
	return (
		<MappedForm
			schema={schema}
			action={async ({ name }) => ({ ok: true, message: `Saved ${name}.` })}
			data={[
				{
					type: 'input',
					name: 'name',
					label: 'Name',
					defaultValue: 'Styling',
					required: true,
				},
			]}
			submit={{ label: 'Save' }}
		/>
	);
}

export const exampleCode =
	"import { MappedForm } from '@terra-symposium/styling/ui';\n\n<MappedForm schema={schema} action={saveRecord} data={[{ type: 'input', name: 'name', label: 'Name' }]} submit={{ label: 'Save' }} />";
