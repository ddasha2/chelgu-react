import styled from 'styled-components'

const Wrapper = styled.div`
  padding: 24px 0 24px 10px;
  color: #888;
  font-size: 14px;
`

export const Loader = () => {
    return <Wrapper>Загрузка…</Wrapper>
}