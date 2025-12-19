import React, { useMemo, useState } from 'react'
import type { DynamicFormProps } from '../schema/types'
import FieldRenderer from './FieldRenderer'
import { isFieldVisible, runValidators } from '../utils/validators'

export default function DynamicForm({ schema, onSubmit }: DynamicFormProps) {
    const initial: Record<string, any> = {}
    schema.fields.forEach((f) => {
        if (f.defaultValue !== undefined) initial[f.id] = f.defaultValue
        else if (f.type === 'checkbox') initial[f.id] = false
        else initial[f.id] = ''
    })
    const [values, setValues] = useState<Record<string, any>>(initial)
    const [errors, setErrors] = useState<Record<string, string | null>>({})

    const visibleFields = useMemo(
        () => schema.fields.filter((f) => isFieldVisible(f, values)),
        [schema.fields, values]
    )

    function handleChange(id: string, value: any) {
        setValues((prev) => {
            const next = { ...prev, [id]: value }
            schema.fields.forEach((f) => {
                if (!isFieldVisible(f, next)) {
                    next[f.id] = f.type === 'checkbox' ? false : ''
                }
            })
            return next
        })
        const field = schema.fields.find((f) => f.id === id)!
        setErrors((e) => ({ ...e, [id]: runValidators(field, value) }))
    }

    function validateAll() {
        const nextErrors: Record<string, string | null> = {}
        let valid = true
        visibleFields.forEach((f) => {
            const err = runValidators(f, values[f.id])
            nextErrors[f.id] = err
            if (err) valid = false
        })
        setErrors(nextErrors)
        return valid
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!validateAll()) return
        const payload: Record<string, any> = {}
        visibleFields.forEach((f) => {
            payload[f.id] = values[f.id]
        })
        onSubmit?.(payload)
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-xl">
            {schema.title && <h2 className="text-xl font-bold mb-4">{schema.title}</h2>}
            {schema.description && (
                <p style={{ marginBottom: 16, textAlign: 'center', color: '#6b7280' }}>
                    {schema.description}
                </p>
            )}

            {schema.fields.map((field) => {
                if (!isFieldVisible(field, values)) return null
                return (
                    <FieldRenderer
                        key={field.id}
                        field={field}
                        value={values[field.id]}
                        onChange={(v) => handleChange(field.id, v)}
                        error={errors[field.id]}
                    />
                )
            })}

            <div className="flex gap-2">
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                    Submit
                </button>
                <button
                    type="button"
                    className="px-4 py-2 border rounded"
                    onClick={() => {
                        const reset: Record<string, any> = {}
                        schema.fields.forEach((f) => {
                            reset[f.id] = f.defaultValue ?? (f.type === 'checkbox' ? false : '')
                        })
                        setValues(reset)
                        setErrors({})
                    }}
                >
                    Reset
                </button>
            </div>
        </form>
    )
}
