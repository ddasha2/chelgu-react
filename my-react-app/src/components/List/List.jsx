import { useItem } from '../../data/hooks/useItem'
import { Loader } from '../common/Loader'
import { Item } from './Item'
import { EmptyState } from '../EmptyState/EmptyState'
import { Wrapper } from './styles'

export const List = () => {
  const { items, isLoading, toggleFavorite, removeItem } = useItem()

  if (isLoading) return <Loader />
  if (!items?.length) return <EmptyState />

  return (
    <Wrapper>
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          onToggleFavorite={toggleFavorite.mutate}
          onRemove={removeItem.mutate}
        />
      ))}
    </Wrapper>
  )
}