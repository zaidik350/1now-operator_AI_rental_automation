export function Input({ label, required, ...props }) {
  return (
    <div style={{ marginBottom:14 }}>
      <label style={{ display:'block', fontSize:12, fontWeight:500, color:'#374151', marginBottom:5 }}>
        {label}{required && <span style={{ color:'#ef4444', marginLeft:2 }}>*</span>}
      </label>
      <input {...props} style={{ width:'100%', padding:'9px 12px', borderRadius:8, border:'1px solid #d1d5db', fontSize:13, outline:'none', boxSizing:'border-box', fontFamily:'system-ui,sans-serif', background:'#fff', ...(props.style||{}) }} />
    </div>
  )
}
