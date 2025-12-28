import { useState } from 'react'
import type { Pet } from '../types/pet'
import { PetStats } from './PetStats'
import { PetNotes } from './PetNotes'

type Props = {
  pet: Pet
}

export function PetCard({ pet }: Props) {
  // State (useState) — вимога завдання
  const [fed, setFed] = useState(false)
  const [walks, setWalks] = useState(0)
  const [showDetails, setShowDetails] = useState(true)
  const [savedNotes, setSavedNotes] = useState<string[]>([])

  const speciesLabel =
    pet.species === 'Dog'
      ? 'Собака'
      : pet.species === 'Cat'
      ? 'Кіт'
      : pet.species === 'Hamster'
      ? 'Хом’як'
      : pet.species === 'Parrot'
      ? 'Папуга'
      : 'Інше'

  return (
    <div className="page">
      <div className="card">
        <div className="top">
          <img className="photo" src={pet.photoUrl} alt={pet.name} />

          <div className="info">
            <h1 className="title">{pet.name}</h1>
            <p className="subtitle">
              {speciesLabel} • {pet.breed}
            </p>

            <div className="actions">
              <button className="btn primary" onClick={() => setFed(true)} type="button">
                Нагодувати
              </button>
              <button className="btn" onClick={() => setFed(false)} type="button">
                Зробити голодним
              </button>
              <button className="btn" onClick={() => setWalks((w) => w + 1)} type="button">
                + Прогулянка
              </button>
              <button className="btn ghost" onClick={() => setWalks(0)} type="button">
                Скинути прогулянки
              </button>
            </div>

            <button
              className="linkBtn"
              onClick={() => setShowDetails((v) => !v)}
              type="button"
            >
              {showDetails ? 'Приховати деталі' : 'Показати деталі'}
            </button>

            {showDetails ? (
              <PetStats
                breed={pet.breed}
                ageYears={pet.ageYears}
                favoriteFood={pet.favoriteFood}
                fed={fed}
                walks={walks}
              />
            ) : null}
          </div>
        </div>

        <div className="divider" />

        <PetNotes
          onSave={(t) => {
            if (!t) return
            setSavedNotes((prev) => [t, ...prev])
          }}
        />

        {savedNotes.length > 0 ? (
          <div className="saved">
            <h2 className="sectionTitle">Збережені нотатки</h2>
            <ul className="savedList">
              {savedNotes.map((n, i) => (
                <li key={i} className="savedItem">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  )
}
