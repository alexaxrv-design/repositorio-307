import React, {useState} from 'react'

const MiPrimerEstado = () => {
  const[nombre, setNombre]=useState("tabatha alexandra ortega valenzuela")
  const cambiaNombre=e=>{
    setNombre(nom=>nom =="isis"?"isis":"tabatha alexandra ortega valenzuela")
  }
    return (
    <div>
      <h2>mi primer estado</h2>
      <p>nombre:<strong>{nombre}</strong></p>
      <button onClick={cambiaNombre}>
        cambiar nombre

      </button>
    </div>
  )
}

export default MiPrimerEstado
