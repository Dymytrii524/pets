type Props = {
  breed: string
  ageYears: number
  favoriteFood: string
  fed: boolean
  walks: number
}

export function PetStats({ breed, ageYears, favoriteFood, fed, walks }: Props) {
  return (
    <ul className="stats">
      <li>
        <span className="k">Порода:</span> {breed}
      </li>
      <li>
        <span className="k">Вік:</span> {ageYears} роки(ів)
      </li>
      <li>
        <span className="k">Улюблена їжа:</span> {favoriteFood}
      </li>
      <li>
        <span className="k">Стан:</span> {fed ? 'Нагодовано ✅' : 'Голодний(а) ❗'}
      </li>
      <li>
        <span className="k">Прогулянки сьогодні:</span> {walks}
      </li>
    </ul>
  )
}
