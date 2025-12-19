import React from 'react'
import type { FieldSchema } from '../schema/types'
export default function FieldRenderer({ field, value, onChange, error }: { field: FieldSchema; value: any; onChange: (v: any) => void; error?: string | null }) {
    const common = {
        id: field.id,
        name: field.id,
        placeholder: field.placeholder ?? '',
        value: value === undefined || value === null ? '' : value,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            if (field.type === 'checkbox') {
                const target = e.target as HTMLInputElement
                onChange(target.checked)
            } else if (field.type === 'number') {
                const v = (e.target as HTMLInputElement).value
                onChange(v === '' ? '' : Number(v))
            } else {
                onChange((e.target as HTMLInputElement).value)
            }
        },
        className: 'border rounded px-2 py-1 w-full',
    }
    return (

        <div className="mb-4">
            <label htmlFor={field.id} className="block mb-1 font-medium">
                {field.label}
            </label>
            {field.type === 'text' && <input type="text" {...common} />}
            {field.type === 'number' && <input type="number" {...(common as any)} />}
            {field.type === 'date' && <input type="date" {...(common as any)} />}
            {field.type === 'select' && (
                <select {...(common as any)}>
                    <option value="">-- select --</option>
                    {field.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
            )}
            {field.type === 'checkbox' && (
                <input id={field.id} name={field.id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
            )}
            {error && <div className="text-sm text-red-600 mt-1">{error}</div>}
        </div>
    )
}
