import Pages from './pages/index'
import './components/ui/styles/global.scss'
import { ApolloClient, ApolloProvider, InMemoryCache, gql } from '@apollo/client'


const client  = new ApolloClient({
  uri: import.meta.env.API_URI,
  cache: new InMemoryCache(),
  connectToDevTools: true
})

function App() {

  return (
    <ApolloProvider client={client}>
      <Pages />
    </ApolloProvider>
  )
}

export default App
