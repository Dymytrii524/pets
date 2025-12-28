import './App.css'
import { pet } from './data/pet'
import { PetCard } from './components/PetCard'

export default function App() {
  return <PetCard pet={pet} />
}
