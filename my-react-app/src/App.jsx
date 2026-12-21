import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Root } from './components/Root/Root'
import { NewItemInput } from './components/NewItemInput/NewItemInput'
import { List } from './components/List/List'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Root>
        <NewItemInput />
        <List />
      </Root>
    </QueryClientProvider>
  )
}