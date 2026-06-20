export function Logo({ size = 20 }) {
  return (
    <div style={{ width:size, height:size, background:'#000', borderRadius:size*0.2, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <span style={{ color:'#fff', fontSize:size*0.42, fontWeight:900 }}>1N</span>
    </div>
  )
}
