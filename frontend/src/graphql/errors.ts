import { CombinedGraphQLErrors } from '@apollo/client'

export interface FormErrors {
  fields: Record<string, string>
  form: string | null
}

export const NO_ERRORS: FormErrors = { fields: {}, form: null }

export function parseFormErrors(error: unknown): FormErrors {
  if (!CombinedGraphQLErrors.is(error)) {
    return { fields: {}, form: 'Network error. Please try again.' }
  }

  const fields: Record<string, string> = {}
  let form: string | null = null

  for (const err of error.errors) {
    const field = err.extensions?.field
    if (typeof field === 'string') {
      fields[field] = err.message
    } else {
      form ??= err.message
    }
  }
  return { fields, form }
}