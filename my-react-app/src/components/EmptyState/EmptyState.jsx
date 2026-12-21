import { Wrapper, Icon, Title, Subtitle } from './styles'
import dinnerIcon from '../../assets/icon/dinner.svg'

export const EmptyState = () => {
  return (
    <Wrapper>
      <Icon>
        <img src={dinnerIcon} />
      </Icon>
      <Title>Пока нет рецептов</Title>
      <Subtitle>Добавьте первый рецепт с помощью формы выше</Subtitle>
    </Wrapper>
  )
}