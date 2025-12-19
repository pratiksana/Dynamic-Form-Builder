import type { FieldSchema, Condition } from '../schema/types'

export function evaluateCondition(cond: Condition, values: Record<string, any>) {
    const left = values[cond.fieldId]
    const right = cond.value
    switch (cond.operator ?? 'equals') {
        case 'equals':
            return left === right
        case 'notEquals':
            return left !== right
        case '>':
            return Number(left) > Number(right)
        case '>=':
            return Number(left) >= Number(right)
        case '<':
            return Number(left) < Number(right)
        case '<=':
            return Number(left) <= Number(right)
        case 'in':
            return Array.isArray(right) ? right.includes(left) : false
        default:
            return false
    }
}

export function isFieldVisible(field: FieldSchema, values: Record<string, any>) {
    if (!field.conditional) return true
    const conditions = Array.isArray(field.conditional)
        ? field.conditional
        : [field.conditional]
    return conditions.every((c) => evaluateCondition(c, values))
}

export function runValidators(field: FieldSchema, value: any) {
    if (field.required && (value === '' || value === false || value == null)) {
        return `${field.label} is required`
    }

    if (!field.validation) return null

    for (const v of field.validation) {
        switch (v.type) {
            case 'required':
                if (value === '' || value == null) return v.message
                break
            case 'min':
                if (Number(value) < v.value) return v.message
                break
            case 'max':
                if (Number(value) > v.value) return v.message
                break
            case 'minLength':
                if (String(value).length < v.value) return v.message
                break
            case 'pattern':
                if (!new RegExp(v.value).test(String(value))) return v.message
                break
        }
    }
    return null
}
