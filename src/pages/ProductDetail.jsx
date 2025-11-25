import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetail({ onAdd }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div style={{ padding: 24 }}>Loading…</div>
  if (!product) return <div style={{ padding: 24 }}>Not found</div>

  return (
    <div style={{ maxWidth: 1100, margin: '24px auto', padding: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <img src={product.image} alt={product.title} style={{ width: '100%', objectFit: 'contain', borderRadius: 12 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ color: '#535766', fontWeight: 700 }}>{product.category.toUpperCase()}</div>
        <h1 style={{ margin: 0, fontSize: 28 }}>{product.title}</h1>
        <div style={{ fontSize: 22, fontWeight: 800 }}>₹{Math.round(product.price * 83)}</div>
        <button onClick={() => onAdd(product)} style={{ background: '#ff3f6c', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 14px', fontWeight: 700, cursor: 'pointer', marginTop: 16 }}>
          Add to Cart
        </button>
        <p style={{ color: '#7e818c', lineHeight: 1.6 }}>{product.description}</p>
      </div>
    </div>
  )
}
