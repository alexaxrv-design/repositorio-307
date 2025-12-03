import React from 'react'

const EventosComponente = () => {
    const hacerClick = (nombre) => {
        alert("haz hecho click" + nombre)
    }
    const hacerDobleClick = () => {
        alert("haz echo doble click")
    }
    const hazEntrado = (e, accion) => {
        alert("hola haz" + accion + "en la caja")
    }
    const hazSalido = (e, accion) => {
        alert("hola haz entrado" + accion + "en la caja")
    }
    const dentroInput=() =>{
        console.log("haz entrado en el input")
    }
    const fueraInput=() =>{
        console.log("haz salido en el input")
    }
    return (
        <div>
            <h2>eventos componentes</h2>
            <div>
                <button
                    onClick={() => hacerClick("tabatha alexandra"

                    )} >
                    haz click aqui

                </button>
            </div>
            <div>
                <button onDoubleClick={hacerDobleClick}>
                    haz doble click
                </button>
                <div className="caja"
                    onMouseEnter={e => hazEntrado(e, "haz entrado")}
                    onMouseLeave={e => hazSalido(e, "hazSalido")}>

                </div>
            </div>
            <div>
                <input
                    type='text'
                    onFocus={dentroInput}
                    onBlur={fueraInput} />
            </div>
        </div>
    )
}

export default EventosComponente
