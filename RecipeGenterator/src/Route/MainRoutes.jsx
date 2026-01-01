import { Route, Routes } from 'react-router-dom'
import Recipes from '../Pages/Recipes'
import Home from '../Pages/Home'
import Recipe from '../Components/Recipe'
import Create from '../Pages/Create'
import Update from '../Pages/Update'
import About from '../Pages/About'
import Favourite from '../Pages/Favourite'
import PageNotFound from '../Pages/PageNotFound'

const MainRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/create-recipe" element={<Create />} />
        <Route path="/recipes/detail/:id" element={<Recipe/>} />
        <Route path="/recipes/update-recipe/:id" element={<Update />} />
        <Route path="/about" element={<About />} />
        <Route path="/favroite" element={<Favourite />} />
        <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default MainRoutes