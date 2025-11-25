import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Category from './pages/Category'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import useLocalStorage from './hooks/useLocalStorage'
import Footer from './components/footer'

export default function App() {
  const [cart, setCart] = useLocalStorage('cart', [])
  const [queryFromNav, setQueryFromNav] = useState('')

  const addToCart = (product) => setCart([...cart, product])
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index))
  const clearCart = () => setCart([])

  return (
    <div style={{ fontFamily:'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial', color:'#282c3f' }}>
      <Navbar cartCount={cart.length} onSearch={setQueryFromNav} />

      <Routes>
        <Route path="/" element={<Home onAdd={addToCart} externalQuery={queryFromNav} />} />
        <Route path="/category/:name" element={<Category onAdd={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetail onAdd={addToCart} />} />
        <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} onClear={clearCart} />} />
      </Routes>

      <Footer />

      
    </div>
  )
}
