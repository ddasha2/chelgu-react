import { Card, Info, Title, Meta, Actions, IconButton } from './styles'
import starIcon from '../../assets/icon/star.svg'
import starShineIcon from '../../assets/icon/star_shine.svg'
import closeIcon from '../../assets/icon/close.svg'

export const Item = ({ item, onToggleFavorite, onRemove }) => {
  
  const handleRemoveClick = (event) => {
    event.stopPropagation()

    const isConfirmed = confirm(
      `Вы действительно хотите удалить рецепт "${item.title}"?`,
    )

    if (isConfirmed) {
      onRemove(item.id)
    }
  }

  return (
    <Card $isFavorite={item.isFavorite}>
      <Info>
        <Title>{item.title}</Title>
        <Meta>
          {item.category} · {item.time} мин
        </Meta>
      </Info>
      <Actions>
        <IconButton onClick={() => onToggleFavorite(item.id)}>
          <img src={item.isFavorite ? starShineIcon : starIcon}/>
        </IconButton>
        <IconButton onClick={handleRemoveClick} title="Удалить">
          <img src={closeIcon} />
        </IconButton>
      </Actions>
    </Card>
  )
}