import React from 'react'
//desestructuracion consiste en descomponer el parametro 
//props en las propiedades que lo componen
//{nombre,apellido,ficha} se remplaza por "props"

const ExplicacionProps = (props) => {
  return (
    <div className= 'primer-componente'>
      <h2>propiedades react</h2>
      <h3>informacion del paciente </h3>
      <ul>
        <li><strong>nombre:</strong>{props.nombre}</li>
        <li>
            <h4>ficha medica</h4>
            <ul>
                <li><strong>altura:</strong>{props.ficha.altura}</li>
                <li><strong>grupo:</strong>{props.ficha.grupo}</li>
                <li><strong>estado:</strong>{props.ficha.estado}</li>
            </ul>
        </li>
      </ul>
    </div>
  )
  
}


export default ExplicacionProps
