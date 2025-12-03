import React, { useEffect, useState } from 'react'
import SaludoComponent from './SaludoComponent'

const PruebasComponent = () => {
    const [nombre, setNom] = useState("tabatha alexandra")
    const [numero, setNumero] = useState(0)
    const [hover, setHover] = useState(false)

    const [contador, setContador] = useState(0)
    let [noLetras, setNoLetras] = useState(0)

    const modificarNombre = (e) => {
        setNom(e.target.value)
        setNoLetras = (e.target.value.length)
        console.log("no letras: " + noLetras)
    }
    const contar = (e) => {
        setNumero(numero + 1)
    }
    useEffect(() => {
        console.log("el nombre a sido modificado" + contador + "veces")
        setContador(contador + 1)
    }, [nombre, noLetras])
    useEffect(() => {
        console.log("el numero a aumentado" + contador + " veces")
        setContador(contador + 1)
    }, [numero, hover])



    return (
        <div>
            <h1>efecto hook use-effect</h1>
            <p className='lol'>nombre <strong>{nombre}</strong>
            </p>
            <p>
                contador:<strong>{numero}</strong>
            </p>
            <p className={contador > 8 ? 'letra-verde' : 'letra-roja'}
            >
                {contador > 8 ? 'contraseña segura' : 'contraseña no segura'}
            </p>
            <p>

                <input type='text' placeholder='cambia el nombre'
                    onChange={modificarNombre} />&nbsp;
                <button onClick={contar}>aumentar</button>
            </p>
            <div className='area-sensible'
                style={{
                    background: hover == true ? 'orange' : 'blue'
                }}
                onMouseEnter={e => setHover(true)}
                onMouseLeave={e => setHover(false)}>

                Pasa por encima
            </div>
            {nombre === 'tabatha'?<SaludoComponent/>:''}
        </div>
    )
}

export default PruebasComponent
