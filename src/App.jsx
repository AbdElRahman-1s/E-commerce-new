import TopHeader from './components/header/TopHeader'
import BottomHeader from './components/header/BottomHeader'
import Home from './pages/Home/Home'
import { Route,Routes } from 'react-router-dom'
import ProductDetails from './pages/productDetails/ProductDetails'

function App() {
 

  return (
    <>
      <header>
        <TopHeader />
        <BottomHeader />
      </header>
    <Routes>

      <Route path='/' element={<Home />}></Route>
      <Route path='/products/:id' element={<ProductDetails />}></Route>

    </Routes>
      
    </>
  )
}

export default App
