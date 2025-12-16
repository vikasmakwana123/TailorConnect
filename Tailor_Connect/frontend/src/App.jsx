import './App.css'
import Home from "./components/Home"
import Navbar from './components/Navbar'
import Fabrics from './components/Fabrics'
import Tailors from './components/Tailors'
import Products from './components/Products'
import Cart from './components/Cart'
import Chat from './components/Chat'
import Payment from './components/Payment'
import { Route, Routes } from 'react-router-dom'
import UserLogin from './components/UserLogin'
import UserSignup from './components/UserSignup'

function App() {
  return (
<div className='pt-[100px]'>
<Navbar/>
<Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/fabrics' element={<Fabrics/>} />
  <Route path='/tailors' element={<Tailors/>} />
  <Route path='/products' element={<Products/>} />
  <Route path='/cart' element={<Cart/>} />
  <Route path='/chat' element={<Chat/>} />
  <Route path='/payment' element={<Payment/>} />
  <Route path='/login' element={<UserLogin/>} />
  <Route path='/signup' element={<UserSignup/>} />
</Routes>

</div>
  )
}

export default App
