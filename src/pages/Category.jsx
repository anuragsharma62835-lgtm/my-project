import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Category({ onAdd }) {
  const { name } = useParams()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    axios.get(`https://fakestoreapi.com/products/category/${name}`)
      .then(res => setList(res.data))
      .finally(()=>setLoading(false))
  }, [name])

  return (
    <div style={{ maxWidth:1200, margin:'24px auto', padding:'0 16px' }}>
      <h2 style={{ margin:'8px 0 16px 0' }}>{name.toUpperCase()}</h2>
      {loading ? 'Loading…' : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16 }}>
          {list.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
        </div>
      )}
    </div>
  )
}
