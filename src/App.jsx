import './App.css' 
import FurnitureCategories from './components/FurnitureCategories'
import Header from './components/Header'
import Hero from './components/Hero'
import Newsletter from './components/Newsletter'
import PopularFurniture from './components/PopularFurniture'

export default function App() {

  return (
    <main className="website">
      <Header />
      <Hero   />
      <PopularFurniture/>
      <FurnitureCategories/>
      <Newsletter/>
    </main>
  )
}
