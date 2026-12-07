import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
const [reparations, setReparations] = useState(() => {
  const saved = localStorage.getItem('reparations')
  return saved ? JSON.parse(saved) : [
    { client: 'Ahmed', tel: '0600000000', appareil: 'iPhone 12', prix: '300', statut: 'En cours' },
    { client: 'Salma', tel: '0611111111', appareil: 'Samsung A52', prix: '200', statut: 'Terminé' },
  ]
})

useEffect(() => {
  localStorage.setItem('reparations', JSON.stringify(reparations))
}, [reparations])
  const [client, setClient] = useState('')
  const [tel, setTel] = useState('')
  const [appareil, setAppareil] = useState('')
  const [prix, setPrix] = useState('')
  const [search, setSearch] = useState('')
  const [facture, setFacture] = useState(null)

  const ajouter = (e) => {
    e.preventDefault()
    if(!client || !appareil) return
    setReparations([...reparations, { client, tel, appareil, prix, statut: 'En cours' }])
    setClient(''); setTel(''); setAppareil(''); setPrix('')
    alert('تمت الإضافة!')
  }

  const changerStatut = (index) => {
    const copy = [...reparations]
    copy[index].statut = copy[index].statut === 'En cours' ? 'Terminé' : 'En cours'
    setReparations(copy)
  }

  const supprimer = (index) => {
    if(confirm('متأكد بغيتي تمسح؟')) {
      setReparations(reparations.filter((_, i) => i !== index))
    }
  }

  const filtrees = reparations.filter(r => r.client.toLowerCase().includes(search.toLowerCase()) || r.appareil.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
    <style>{`@media print { .no-print { display: none !important } }`}</style>
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Atelier Réparation</Link>
          <div>
            <Link className="btn btn-outline-light me-2" to="/">Dashboard</Link>
            <Link className="btn btn-outline-light me-2" to="/reparations">Réparations</Link>
            <Link className="btn btn-light" to="/ajouter">+ Ajouter</Link>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={
            <div>
              <h2>Dashboard</h2>
              <div className="row mt-3">
                <div className="col-md-4"><div className="card p-3"><h3>{reparations.length}</h3><p>Total</p></div></div>
                <div className="col-md-4"><div className="card p-3"><h3>{reparations.filter(r=>r.statut==='En cours').length}</h3><p>En cours</p></div></div>
                <div className="col-md-4"><div className="card p-3"><h3>{reparations.reduce((s,r)=>s+Number(r.prix||0),0)} DH</h3><p>Total Prix</p></div></div>
              </div>
            </div>
            }/>
          <Route path="/reparations" element={
            <div>
              <h2>Liste des Réparations</h2>
              <input className="form-control mt-3" placeholder="Recherche par nom ou appareil..." value={search} onChange={e=>setSearch(e.target.value)} />
              <table className="table mt-3">
                <thead><tr><th>Client</th><th>Tél</th><th>Appareil</th><th>Prix</th><th>Statut</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtrees.map((r,i)=>(
                    <tr key={i}>
                      <td>{r.client}</td><td>{r.tel}</td><td>{r.appareil}</td><td>{r.prix} DH</td>
                      <td><span className={r.statut==='Terminé' ? 'badge bg-success' : 'badge bg-warning'}>{r.statut}</span></td>
                      <td>
                        <button className="btn btn-sm btn-success me-1" onClick={()=>changerStatut(reparations.indexOf(r))}>✓ Terminer</button>
                        <button className="btn btn-sm btn-danger me-1" onClick={()=>supprimer(reparations.indexOf(r))}>X</button>
                        <button className="btn btn-sm btn-primary" onClick={()=>setFacture(r)}>🖨️ Facture</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          } />
          <Route path="/ajouter" element={
            <form onSubmit={ajouter} className="card p-4" style={{maxWidth:'500px'}}>
              <h2 className="mb-3">Ajouter Réparation</h2>
              <input className="form-control mb-2" placeholder="Nom Client" value={client} onChange={e=>setClient(e.target.value)} />
              <input className="form-control mb-2" placeholder="Téléphone" value={tel} onChange={e=>setTel(e.target.value)} />
              <input className="form-control mb-2" placeholder="Appareil" value={appareil} onChange={e=>setAppareil(e.target.value)} />
              <input className="form-control mb-3" placeholder="Prix DH" type="number" value={prix} onChange={e=>setPrix(e.target.value)} />
              <button className="btn btn-primary w-100">Ajouter</button>
            </form>
          } />
        </Routes>
      </div>
      {facture && (
  <div style={{position:'fixed', inset:0, background:'white', zIndex:9999, padding:'40px'}}>
    <div style={{maxWidth:'600px', margin:'auto', border:'2px solid black', padding:'30px'}}>
      <h2 style={{textAlign:'center'}}>Atelier Réparation</h2>
      <p style={{textAlign:'center'}}>Salé - Tél: 0600000000</p>
      <hr/>
      <p><b>Client:</b> {facture.client}</p>
      <p><b>Téléphone:</b> {facture.tel}</p>
      <p><b>Appareil:</b> {facture.appareil}</p>
      <p><b>Statut:</b> {facture.statut}</p>
      <h3 style={{textAlign:'right'}}>Total: {facture.prix} DH</h3>
      <hr/>
      <p style={{textAlign:'center'}}>Merci pour votre confiance!</p>
      <div className="no-print" style={{textAlign:'center', marginTop:'20px'}}>
        <button className="btn btn-primary me-2" onClick={()=>window.print()}>Imprimer</button>
        <button className="btn btn-secondary" onClick={()=>setFacture(null)}>Fermer</button>
      </div>
    </div>
  </div>
)}
    </BrowserRouter>
    </>
  )
}
export default App 