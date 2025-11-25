import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const nav = {
  position:'sticky', top:0, zIndex:10,
  background:'#fff', borderBottom:'1px solid #eee',
  display:'flex', alignItems:'center', gap:16, padding:'10px 16px',
  justifyContent:'space-around'
}
const brand = { textDecoration:'none', color:'#ff3f6c', fontWeight:800, fontSize:22 }
const menu = { display:'flex', alignItems:'center', gap:16 }
const link = ({isActive}) => ({ textDecoration:'none', color:isActive?'#ff3f6c':'#282c3f', fontWeight:isActive?700:600 })
const right = { marginLeft:'auto', display:'flex', alignItems:'center', gap:16 }
const input = { height:36, border:'1px solid #ddd', borderRadius:6, padding:'0 12px', width:360 }

export default function Navbar({ cartCount, onSearch }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    onSearch?.(q)
    navigate('/')
  }

  return (
    <nav style={nav}>
      <Link to="/" style={brand}>myntra clone</Link>
      <div style={menu}>
        <NavLink to="/category/men" style={link}>MEN</NavLink>
        <NavLink to="/category/women" style={link}>WOMEN</NavLink>
        <NavLink to="/category/jewelery" style={link}>JEWELERY</NavLink>
        <NavLink to="/category/electronics" style={link}>ELECTRONICS</NavLink>
      </div>

      <form onSubmit={submit} style={{ marginLeft:16, flex:1, display:'flex' }}>
        <input
          placeholder="Search for products, brands and more"
          value={q}
          onChange={e=>setQ(e.target.value)}
          style={input}
        />
      </form>

      <div style={right}>
        <NavLink to="/cart" style={({isActive}) => ({ textDecoration:'none', color:isActive?'#ff3f6c':'#282c3f', fontWeight:700 })}>
          Cart ({cartCount})
        </NavLink>
      </div>
    </nav>
  )
}
