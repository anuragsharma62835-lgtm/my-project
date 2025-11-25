import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Home({ onAdd, externalQuery='' }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('relevance')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    setLoading(true)
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (externalQuery) setQuery(externalQuery)
  }, [externalQuery])

  const filtered = useMemo(() => {
    let list = products
    const q = query.toLowerCase()
    if (q) list = list.filter(p => p.title.toLowerCase().includes(q))
    if (category !== 'all') list = list.filter(p => p.category === category)
    if (sort === 'priceLow') list = [...list].sort((a,b)=>a.price-b.price)
    if (sort === 'priceHigh') list = [...list].sort((a,b)=>b.price-a.price)
    return list
  }, [products, query, category, sort])

  return (
    <div style={{ maxWidth:1200, margin:'24px auto', padding:'0 16px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
        <input
          placeholder="Search"
          value={query}
          onChange={e=>setQuery(e.target.value)}
          style={{ height:36, border:'1px solid #ddd', borderRadius:6, padding:'0 12px', width:280 }}
        />
        <select value={category} onChange={e=>setCategory(e.target.value)} style={{ height:36, border:'1px solid #ddd', borderRadius:6, padding:'0 8px' }}>
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{ height:36, border:'1px solid #ddd', borderRadius:6, padding:'0 8px' }}>
          <option value="relevance">Sort: Relevance</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
        {loading && <span style={{ marginLeft:'auto' }}>Loading…</span>}
        {error && <span style={{ marginLeft:'auto', color:'crimson' }}>{error}</span>}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16 }}>
        {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </div>
  )
}
