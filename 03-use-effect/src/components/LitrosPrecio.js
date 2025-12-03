import React, { useState, useEffect } from "react";
import Mensaje from "./Mensaje";
import Resultado from "./Resultado";
import "../App.css"; // tus estilos cool

function LitrosPrecio() {
  const [litrosActuales, setLitrosActuales] = useState(0);
  const [precioLitro, setPrecioLitro] = useState(22);
  const [metaLitros, setMetaLitros] = useState(10);
  const [total, setTotal] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // ⛽ Cronómetro 0.1 - 0.2 - 0.3...
  useEffect(() => {
    let intervalo = null;

    if (corriendo) {
      intervalo = setInterval(() => {
        setLitrosActuales((prev) => {
          const nuevoValor = parseFloat((prev + 0.1).toFixed(1));
          if (nuevoValor >= metaLitros) {
            setCorriendo(false);
            setMensaje("Carga completada");
            clearInterval(intervalo);
            return metaLitros;
          }
          return nuevoValor;
        });
      }, 150);
    }

    return () => clearInterval(intervalo);
  }, [corriendo, metaLitros]);

  useEffect(() => {
    setTotal((litrosActuales * precioLitro).toFixed(2));
  }, [litrosActuales, precioLitro]);

  const resetear = () => {
    setCorriendo(false);
    setLitrosActuales(0);
    setTotal(0);
    setMensaje("");
  };

  // 🔥 NUEVA FUNCIÓN PARA DETENER
  const detener = () => {
    setCorriendo(false);
    setMensaje("Carga pausada");
  };

  return (
    <div className="gasolina-container">
      <h2 className="gasolina-title">⛽ Simulador de Gasolinera</h2>

      <label>Precio por litro:</label>
      <input
        className="gasolina-input"
        type="number"
        value={precioLitro}
        onChange={(e) => setPrecioLitro(Number(e.target.value))}
      />

      <label>Litros a surtir:</label>
      <input
        className="gasolina-input"
        type="number"
        value={metaLitros}
        onChange={(e) => setMetaLitros(Number(e.target.value))}
      />

      {/* 🔵 BOTÓN INICIAR */}
      {!corriendo && (
        <button
          className="btn btn-start"
          onClick={() => {
            setCorriendo(true);
            setMensaje("Cargando…");
          }}
        >
          Iniciar carga
        </button>
      )}

      {/* 🔴 BOTÓN DETENER (solo aparece si está corriendo) */}
      {corriendo && (
        <button
          className="btn btn-reset"
          style={{ background: "#ff9c00", boxShadow: "0 4px 10px rgba(255,156,0,0.4)" }}
          onClick={detener}
        >
          Detener
        </button>
      )}

      {/* 🧹 BOTÓN RESET */}
      <button className="btn btn-reset" onClick={resetear}>
        Reset
      </button>

      <Mensaje mensaje={mensaje} corriendo={corriendo} />

      <Resultado
        litrosActuales={litrosActuales}
        precioLitro={precioLitro}
        total={total}
        metaLitros={metaLitros}
        corriendo={corriendo}
      />
    </div>
  );
}

export default LitrosPrecio;