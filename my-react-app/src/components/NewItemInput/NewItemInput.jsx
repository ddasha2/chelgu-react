import { useState } from 'react'
import { useItem } from '../../data/hooks/useItem'
import { CATEGORIES } from '../../data/entity/Items'
import { Form, Input, Select, TimeInput, Button } from './styles'


export const NewItemInput = () => {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [time, setTime] = useState('')
  const { addItem } = useItem()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return

    addItem.mutate({
      title: trimmed,
      category,
      time: Number(time) || 0,
    })

    setTitle('')
    setCategory(CATEGORIES[0])
    setTime('')
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Название рецепта"
      />
      <Select value={category} onChange={(event) => setCategory(event.target.value)}>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </Select>
      <TimeInput
        type="number"
        min="1"
        value={time}
        onChange={(event) => setTime(event.target.value)}
        placeholder="Мин"
      />
      <Button type="submit" disabled={addItem.isPending}>
        Добавить
      </Button>
    </Form>
  )
}