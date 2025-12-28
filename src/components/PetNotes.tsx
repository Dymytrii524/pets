import { useState } from 'react'

type Props = {
  onSave: (text: string) => void
}

export function PetNotes({ onSave }: Props) {
  const [text, setText] = useState('')

  return (
    <div className="notes">
      <label className="label">Нотатка про улюбленця</label>
      <textarea
        className="textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Наприклад: сьогодні грався 20 хвилин, любить нову іграшку..."
        rows={4}
      />
      <button
        className="btn"
        onClick={() => {
          onSave(text.trim())
          setText('')
        }}
        type="button"
      >
        Зберегти нотатку
      </button>
    </div>
  )
}
