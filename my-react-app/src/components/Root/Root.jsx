import { Wrapper, Container, TopBar, Title } from './styles'
import restaurantIcon from '../../assets/icon/restaurant.svg'

export const Root = ({children}) => {
  return (
    <Wrapper>
      <Container>
        <TopBar />
        <Title>
          Каталог рецептов
          <img src={restaurantIcon} />
        </Title>
        {children}
      </Container>
    </Wrapper>
  )
}