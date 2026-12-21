import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { loadItems, saveItems } from '../../services/LocalStorage'
import { INITIAL_ITEMS } from '../entity/Items'

const QUERY_KEY = ['items']

async function fetchItems() {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const stored = loadItems()
  if (stored) return stored

  saveItems(INITIAL_ITEMS)
  return INITIAL_ITEMS
}

export function useItem() {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchItems,
  })

  const addItem = useMutation({
    mutationFn: async ({ title, category, time }) => {
      const newItem = {
        id: crypto.randomUUID(),
        title,
        category,
        time: Number(time) || 0,
        isFavorite: false,
      }
      const items = [...(queryClient.getQueryData(QUERY_KEY) ?? []), newItem]
      saveItems(items)
      return items
    },
    onSuccess: (items) => {
        queryClient.setQueryData(QUERY_KEY, items)
    },
  })

  const removeItem = useMutation({
    mutationFn: async (id) => {
      const items = (queryClient.getQueryData(QUERY_KEY) ?? []).filter(
        (item) => item.id !== id,
      )
      saveItems(items)
      return items
    },
    onSuccess: (items) => {
      queryClient.setQueryData(QUERY_KEY, items)
    },
  })

  const toggleFavorite = useMutation({
    mutationFn: async (id) => {
      const items = (queryClient.getQueryData(QUERY_KEY) ?? []).map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
      )
      saveItems(items)
      return items
    },
    onSuccess: (items) => {
      queryClient.setQueryData(QUERY_KEY, items)
    },
  })

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    addItem,
    removeItem,
    toggleFavorite,
  }
}