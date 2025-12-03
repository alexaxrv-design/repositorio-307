function Resultado({ litrosActuales, precioLitro, total, metaLitros, corriendo }) {
    return (
      <div style={{ marginTop: "20px" }}>
        <h3>Resultado</h3>
  
        <p>Litros actuales: {litrosActuales.toFixed(1)}</p>
        <p>Precio por litro: ${precioLitro}</p>
        <p>Total: ${total}</p>
        <p>Meta de litros: {metaLitros}</p>
  
        {corriendo && (
          <p style={{ color: "green" }}>⛽ Cargando...</p>
        )}
      </div>
    );
  }
  
  export default Resultado;