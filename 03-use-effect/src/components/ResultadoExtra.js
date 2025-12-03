import React from 'react'

const ResultadoExtra = ({categoria}) => {
  return (
    <div className="extra-box">
        <h3>informacion adicional</h3>
        <p>tu clasificacion actusl es:<strong>{categoria}</strong></p>
        <p>recuerda mantener una alimentacion sana y nutritiva, haciendo ejercicio</p>
      
    </div>
  )
}

export default ResultadoExtra
