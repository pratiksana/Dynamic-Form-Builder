import React from 'react'
import DynamicForm from './components/DynamicForm'
import rawSchema from './example/assessmentSchema.json'
import { adaptAssessmentSchema } from './adapters/assessmentAdapter'

export default function App() {
  const schema = adaptAssessmentSchema(rawSchema)

  return (
    <div className="p-6">
      <DynamicForm
        schema={schema}
        onSubmit={(data) =>
          alert(JSON.stringify(data, null, 2))
        }
      />
    </div>
  )
}
