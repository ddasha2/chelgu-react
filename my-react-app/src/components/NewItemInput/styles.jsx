import styled from 'styled-components'
import arrowIcon from '../../assets/icon/arrow_drop_down.svg'

export const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`

export const Input = styled.input`
  flex: 1 1 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
`

export const Select = styled.select`
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  appearance: none;
  background-image: url("${arrowIcon}");
  background-repeat: no-repeat;
  background-position: right 10px center;

`

export const TimeInput = styled.input`
  width: 90px;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    opacity: 1;
  }
`

export const Button = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background-color: #4caf50;
  color: #fff;
  cursor: pointer;
  font-size: 14px;
`
