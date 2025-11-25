import { Link } from 'react-router-dom'

export default function ProductCard({ product, onAdd }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 10, padding: 12, display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: '#282c3f' }}>
        <img src={product.image} alt={product.title} style={{ width: '100%', height: 220, objectFit: 'contain', borderRadius: 8 }} />
        <div style={{ fontWeight: 700, marginTop: 6 }}>{product.category?.toUpperCase?.() || 'PRODUCT'}</div>
        <div style={{ fontSize: 14, minHeight: 38, color: '#535766' }}>{product.title}</div>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
        <div style={{ fontWeight: 800 }}>₹{Math.round(product.price * 83)}</div>
        <button onClick={() => onAdd(product)} style={{ background: '#ff3f6c', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 10px', cursor: 'pointer' }}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
