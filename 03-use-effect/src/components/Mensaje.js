function Mensaje({ mensaje, corriendo }) {
    return (
      <div>
        {!corriendo && mensaje !== "" && <p>{mensaje}</p>}
      </div>
    );
  }
  
  export default Mensaje;