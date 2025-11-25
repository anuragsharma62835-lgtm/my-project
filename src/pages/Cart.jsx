export default function Cart({ items, onRemove, onClear }) {
  const total = items.reduce((sum, it) => sum + it.price, 0)
  const totalINR = Math.round(total * 83)

  return (
    <div style={{ maxWidth:1000, margin:'24px auto', padding:'0 16px' }}>
      <h2 style={{ marginBottom:12 }}>My Cart ({items.length})</h2>

      {items.length === 0 ? (
        <div style={{ padding:24, border:'1px dashed #ccc', borderRadius:8 }}>
          Your cart is empty.
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16 }}>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {items.map((p, idx) => (
              <div key={idx} style={{ display:'flex', gap:12, border:'1px solid #eee', borderRadius:8, padding:12, alignItems:'center' }}>
                <img src={p.image} style={{ width:80, height:80, objectFit:'contain', borderRadius:8 }} />
                <div style={{ flex:1 }}>
                  <div style={{ color:'#535766', fontSize:14 }}>{p.category.toUpperCase()}</div>
                  <div style={{ fontWeight:700 }}>{p.title}</div>
                  <div style={{ fontWeight:700 }}>₹{Math.round(p.price*83)}</div>
                </div>
                <button onClick={()=>onRemove(idx)} style={{ background:'transparent', border:'1px solid #ddd', padding:'6px 10px', borderRadius:6, cursor:'pointer' }}>Remove</button>
              </div>
            ))}
          </div>

          <div style={{ border:'1px solid #eee', borderRadius:8, padding:12, height:'fit-content' }}>
            <h3>Price Details</h3>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
              <span>Total MRP</span><b>₹{totalINR}</b>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
              <span>Discount</span><b style={{ color:'#03a685' }}>-₹100</b>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
              <span>Convenience Fee</span><b>₹0</b>
            </div>
            <hr />
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <span><b>Total Amount</b></span><b>₹{Math.max(totalINR-100, 0)}</b>
            </div>
            <button style={{ marginTop:12, width:'100%', background:'#ff3f6c', color:'#fff', border:'none', borderRadius:6, padding:'10px 12px', fontWeight:700, cursor:'pointer' }}>
              PLACE ORDER
            </button>
            <button onClick={onClear} style={{ marginTop:8, width:'100%', background:'transparent', border:'1px solid #ddd', borderRadius:6, padding:'10px 12px', cursor:'pointer' }}>
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
