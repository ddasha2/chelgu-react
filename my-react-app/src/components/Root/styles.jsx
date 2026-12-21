import styled from 'styled-components'

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f5f5;
`

export const Container = styled.div`
  padding: 25px 25px 50px;
  background-color: white;
  box-shadow: 0 0 14px 6px rgb(0 0 0 / 20%);
  width: 500px;
  position: relative;
  border-radius: 12px;
`

export const TopBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 8px;
  background: linear-gradient(90deg, #4caf50, #ff9800);
  border-radius: 12px 12px 0 0;
`

export const Title = styled.h1`
  margin: 0 0 16px;
  font-size: 500;

  img {
    width: 20px;
    height: 20px;
    margin-left: 5px;
  }
`