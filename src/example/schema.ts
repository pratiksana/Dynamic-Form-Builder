import type { FormSchema } from '../schema/types'
export const exampleSchema: FormSchema = {
    id: 'example-1',
    title: 'Customer',
    fields: [
        { id: 'fullName', label: 'Full name', type: 'text', validator: [{ type: 'required' }] },
        { id: 'age', label: 'Age', type: 'number', validators: [{ type: 'required' }, { type: 'min', value: 0 }] },
        { id: 'hasPets', label: 'Do you have pets?', type: 'checkbox' },
        { id: 'petType', label: 'Type of pet', type: 'select', options: [{ label: 'Dog', value: 'dog' }, { label: 'Cat', value: 'cat' }, { label: 'Other', value: 'other' }], conditional: [{ field: 'hasPets', operator: '==', value: true }], validators: [{ type: 'required', message: 'Please select a pet type when you have pets' }] },
        { id: 'email', label: 'Email', type: 'text', validators: [{ type: 'pattern',   value: '^\\S+@\\S+\\.\\S+$', message: 'Enter a valid email' },{type:'required'}] },
        { id: 'preferredContactDate', label: 'Preferred contact date', type: 'date', conditional: [{ field: 'age', operator: '>=', value: 18 }] }
    ]
}
