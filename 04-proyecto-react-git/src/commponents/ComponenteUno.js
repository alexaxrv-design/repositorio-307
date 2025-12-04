import React from 'react'

const ComponenteUno = (props) => {
    
  return (
    <div>
      <h1>componente uno</h1>
      <p>este es el contenido del componente uno</p>
      <ul>
        <li> nombre: <strong>{props.nombre}</strong></li>
        <li>apellido <strong>{props.apellido}</strong></li>
        <li>elemento 3</li>
      </ul>
    </div>
  )
}

export default ComponenteUno
