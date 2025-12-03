import React from 'react'

const PanelInteractivo = () => {
  
  const manejarClick=()=>{
    console.log("hiciste click")
  }
  const manejarMouse=()=>{
    console.log("estas pasando el mouse por la zona")
  }
  const manejarEntrada=(e)=>{
    console.log("escribiendo",e.target.value)
  }
    return (
    <div>
      <h1>panel de control interactivo</h1>
      <p>interactua con los elementos para ver que pasa en la consola</p>
      <button onClick={manejarClick}>
        boton de accion
      </button>
      <hr />
      <div className='zona-sensible'
      onMouseMove={manejarMouse}>
        pasa el raton por aqui
      </div>
      <hr />
      <div className='campo-texto'>
        <label>tu nombre:</label>
        <input type="text" placeholder="escribe tu nombre..." onChange={manejarEntrada}/>
      </div>
    </div>
  )
}

export default PanelInteractivo
