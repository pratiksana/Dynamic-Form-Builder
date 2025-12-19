export type FieldType = 'text' | 'number' | 'select' | 'checkbox' | 'date'
export type ValidatorType = 'required' | 'min' | 'max' | 'pattern' | 'minLength'
export type Operator = 'equals' | 'notEquals' | '>' | '>=' | '<' | '<=' | 'in'

export interface Validator {
    type: ValidatorType
    value?: any
    message?: string
}

export interface Condition {
    fieldId: string
    operator?: Operator
    value: any
}

export interface FieldSchema {
    id: string
    label: string
    type: FieldType
    placeholder?: string
    options?: { label: string; value: string }[]
    required?: boolean
    defaultValue?: any
    validation?: Validator[]
    conditional?: Condition | Condition[]
}

export interface FormSchema {
    id?: string
    title?: string
    description?: string
    fields: FieldSchema[]
}

export interface DynamicFormProps {
    schema: FormSchema
    onSubmit?: (values: Record<string, any>) => void
}
