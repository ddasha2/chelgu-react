import styled from 'styled-components'

export const Wrapper = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

export const Card = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 8px;
  font-weight: 600;
  background: ${({ $isFavorite }) => ($isFavorite ? '#efffe2' : '#fff')};
`

export const Info = styled.div`
  font-weight: 400;
`

export const Title = styled.span`
  font-weight: 600;
`

export const Meta = styled.span`
  color: #888;
  font-size: 13px;
  margin-left: 8px;
  font-weight: 400;
`

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`

export const IconButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
    
  img {
    display: block;
    width: 20px;
    height: 20px;
  }
`