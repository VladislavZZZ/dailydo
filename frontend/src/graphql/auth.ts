import { gql, type TypedDocumentNode } from '@apollo/client'
import type { User } from '../types/user'

interface AuthPayload {
  token: string
  user: User
}

interface LoginInput {
  email: string
  password: string
}

interface RegisterInput extends LoginInput {
  username: string
}

export const ME_QUERY: TypedDocumentNode<{ me: User | null }> = gql`
    query Me {
        me {
            id
            email
            username
            createdAt
        }
    }
`

export const LOGIN_MUTATION: TypedDocumentNode<{ login: AuthPayload }, { input: LoginInput }> = gql`
    mutation Login($input: LoginInput!) {
        login(input: $input) {
            token
            user {
                id
                email
                username
                createdAt
            }
        }
    }
`

export const REGISTER_MUTATION: TypedDocumentNode<{ register: AuthPayload }, { input: RegisterInput }> = gql`
    mutation Register($input: RegisterInput!) {
        register(input: $input) { 
            token
            user {
                id
                email
                username
                createdAt
            }
        }
    }
`