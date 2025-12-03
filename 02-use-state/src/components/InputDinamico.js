import React,{useState} from 'react'

const InputDinamico = () => {
    const [nombre, setNombre]=useState("tabatha alexandra")
    const cambiarNombre=(e, nombreFijo) =>{
        setNombre(nombreFijo)
    }
  return (
    <div>
      <h2>input dinamico</h2>
      <p>nombre:<strong>{nombre}</strong></p>
      <p>
        <input 
        type='text' 
        placeholder='ingresa tu nombre'
        onChange={e => cambiarNombre(e, e.target.value)}/>
        

      </p>
      <p>
        <button onClick={e=>setNombre("")}>borrar</button>
      </p>
    </div>
  )
}

export default InputDinamico
