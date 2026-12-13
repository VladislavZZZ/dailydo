import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client'
import { SetContextLink } from '@apollo/client/link/context'
import { useAuthStore } from '../store/authStore'

const httpLink = new HttpLink({ uri: '/graphql' })

const authLink = new SetContextLink((prevContext) => {
    const token = useAuthStore.getState().token
    return {
        headers: {
            ...prevContext.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    }
})

export const apolloClient  = new ApolloClient({
    link: ApolloLink.from([authLink, httpLink]),
    cache: new InMemoryCache(),
    devtools: { enabled: import.meta.env.DEV },
})