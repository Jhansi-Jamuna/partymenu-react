import Menu from './components/Menu/Menu'
import Ingredients from './components/Ingredients/Ingredients'
import DishDetail from './components/DishDetail/DishDetail'
import ThankYou from './components/ThankYou/ThankYou'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/ingredients/:dishId" element={<Ingredients />} />
          <Route path="/dish/:dishId" element={<DishDetail />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
