import type { FormSchema, FieldSchema, Validator, Condition } from '../schema/types'

export function adaptAssessmentSchema(input: any): FormSchema {
    return {
        id: input.id,
        title: input.title,
        description: input.description,
        fields: input.fields.map(adaptField)
    }
}

function adaptField(f: any): FieldSchema {
    return {
        id: f.id,
        label: f.label,
        type: f.type,
        placeholder: f.placeholder,
        options: f.options,
        required: f.required,
        defaultValue: f.defaultValue,
        validation: adaptValidators(f.validation),
        conditional: adaptConditional(f.conditional)
    }
}

function adaptValidators(list?: any[]): Validator[] | undefined {
    if (!list) return undefined
    return list.map((v) => ({
        type: v.type,
        value: v.value,
        message: v.message
    }))
}

function adaptConditional(c?: any): Condition | Condition[] | undefined {
    if (!c) return undefined
    if (Array.isArray(c)) {
        return c.map(normalizeCondition)
    }
    return normalizeCondition(c)
}

function normalizeCondition(c: any): Condition {
    return {
        fieldId: c.fieldId,
        operator: c.operator,
        value: c.value
    }
}
